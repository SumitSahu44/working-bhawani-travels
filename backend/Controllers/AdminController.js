// Controllers/AdminController.js
const Bus = require("../Models/BusModel");
const Booking = require("../Models/BusBooking");

// 🚌 Get all buses
const getBuses = async (req, res) => {
  try {
    const buses = await Bus.find().sort({ createdAt: -1 });
    res.json({ success: true, buses });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//  Add a new bus
const addBus = async (req, res) => {
  try {
    const { busNumber, from, to, date, departureTime, arrivalTime, seats } = req.body;
// console.log(req.body);
    if (!busNumber || !from || !to || !date || !departureTime || !arrivalTime || !seats || seats.length === 0) {
      return res.status(400).json({ success: false, message: "All fields and at least one seat are required" });
    }
    // Validate seats 
    const invalidSeat = seats.find(s => 
      !s.seatNumber || 
      !s.price || 
      typeof s.price !== 'number' || 
      s.price <= 0 ||
      (s.isBooked !== undefined && typeof s.isBooked !== 'boolean')
    );
    if (invalidSeat) {
      return res.status(400).json({ success: false, message: "Invalid seat data: seatNumber and positive price required. If isBooked is provided, it must be a boolean." });
    }

    // Check for duplicate seat numbers
    const seatNumbers = seats.map(s => s.seatNumber);
    const uniqueSeatNumbers = [...new Set(seatNumbers)];
    if (uniqueSeatNumbers.length !== seatNumbers.length) {
      return res.status(400).json({ success: false, message: "Duplicate seat numbers not allowed" });
    }

    const bus = new Bus({ busNumber, from, to, date, departureTime, arrivalTime, seats });
    await bus.save();

    res.status(201).json({ success: true, message: "Bus added successfully with reserved seats", bus });
  } catch (error) {
    console.error("Add bus error:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// 🚌 Update bus (full details and seats)
const updateBus = async (req, res) => {
  try {
    const { busId } = req.params;
    const { busNumber, from, to, date, departureTime, arrivalTime, seats } = req.body;

    if (!busNumber || !from || !to || !date || !departureTime || !arrivalTime) {
      return res.status(400).json({ success: false, message: "All bus fields are required" });
    }

    const bus = await Bus.findById(busId);
    if (!bus) {
      return res.status(404).json({ success: false, message: "Bus not found" });
    }

    // Update fields
    bus.busNumber = busNumber;
    bus.from = from;
    bus.to = to;
    bus.date = date;
    bus.departureTime = departureTime;
    bus.arrivalTime = arrivalTime;

    // Update seats if provided
    if (seats && seats.length > 0) {
      // Validate updated seats
      const invalidSeat = seats.find(s => 
        !s.seatNumber || 
        !s.price || 
        typeof s.price !== 'number' || 
        s.price <= 0 ||
        (s.isBooked !== undefined && typeof s.isBooked !== 'boolean')
      );
      if (invalidSeat) {
        return res.status(400).json({ success: false, message: "Invalid seat data in update: seatNumber and positive price required. If isBooked is provided, it must be a boolean." });
      }

      // Check for duplicate seat numbers in update
      const seatNumbers = seats.map(s => s.seatNumber);
      const uniqueSeatNumbers = [...new Set(seatNumbers)];
      if (uniqueSeatNumbers.length !== seatNumbers.length) {
        return res.status(400).json({ success: false, message: "Duplicate seat numbers not allowed" });
      }

      bus.seats = seats;
    }

    await bus.save();
    res.json({ success: true, message: "Bus updated successfully with reserved seats", bus });
  } catch (error) {
    console.error("Update bus error:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// 🪑 Update single seat
const updateSeat = async (req, res) => {
  try {
    const { busId } = req.params;
    // console.log(req.body);
    const { seatNumber, isBooked, price } = req.body;

    if (!seatNumber) {
      return res.status(400).json({ success: false, message: "Seat number is required" });
    }

    const bus = await Bus.findById(busId);
    if (!bus) {
      return res.status(404).json({ success: false, message: "Bus not found" });
    }

    const seat = bus.seats.find(s => s.seatNumber === seatNumber);
    if (!seat) {
      return res.status(404).json({ success: false, message: "Seat not found" });
    }

    if (isBooked !== undefined) seat.isBooked = isBooked;
    if (price !== undefined && typeof price === 'number' && price > 0) seat.price = price;

    await bus.save();
    res.json({ success: true, message: "Seat updated successfully", seat });
  } catch (error) {
    console.error("Update seat error:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// 🗑 Delete Bus
const deleteBus = async (req, res) => {
  try {
    const { busId } = req.params;

    const bus = await Bus.findByIdAndDelete(busId);
    if (!bus) {
      return res.status(404).json({ success: false, message: "Bus not found" });
    }

    // Also delete related bookings
    await Booking.deleteMany({ bus: busId });

    res.json({ success: true, message: "Bus deleted successfully" });
  } catch (error) {
    console.error("Delete bus error:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// 📋 Get All Bookings
const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().populate("bus").sort({ bookedAt: -1 });
    res.json({
      success: true,
      total: bookings.length,
      bookings
    });
  } catch (error) {
    console.error("Get bookings error:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};
// 🗑 Cancel Booking
const deleteBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const booking = await Booking.findById(bookingId).populate("bus");
    if (!booking) {
      return res.status(404).json({ success: false, message: "Booking not found" });
    }
   // Free the seat
    if (booking.bus) {
      const bus = await Bus.findById(booking.bus._id);
      if (bus) {
        const seat = bus.seats.find(s => s.seatNumber === booking.seatNumber);
        if (seat) {
          seat.isBooked = false;
          seat.gender = undefined; // Clear gender as well
          await bus.save();
        }
      }
    }
    await Booking.findByIdAndDelete(bookingId);

    res.json({ success: true, message: "Booking cancelled and seat freed" });
  } catch (error) {
    console.error("Delete booking error:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// 🗑 Delete All Bookings
const deleteAllBookings = async (req, res) => {
  try {
    // Free all booked seats across all buses
    await Bus.updateMany(
      {},
      { $set: { "seats.$[elem].isBooked": false, "seats.$[elem].gender": null } },
      { arrayFilters: [{ "elem.isBooked": true }] }
    );

    // Delete all bookings
    const deleted = await Booking.deleteMany({});

    res.json({
      success: true,
      message: `All ${deleted.deletedCount} bookings deleted and seats freed`
    });
  } catch (error) {
    console.error("Delete all bookings error:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// 🗑 Delete All Buses
const deleteAllBuses = async (req, res) => {
  try {
    // Delete all bookings first
    await Booking.deleteMany({});

    // Delete all buses
    const deleted = await Bus.deleteMany({});

    res.json({ 
      success: true,
      message: `All ${deleted.deletedCount} buses and related bookings deleted`
    });
  } catch (error) {
    console.error("Delete all buses error:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

module.exports = {
  getBuses,
  addBus,
  updateBus,
  updateSeat,
  deleteBus,
  getAllBookings,
  deleteBooking,
  deleteAllBookings,
  deleteAllBuses
};