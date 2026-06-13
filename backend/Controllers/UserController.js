const Bus = require("../Models/BusModel");
const Booking = require("../Models/BusBooking");
const nodemailer = require("nodemailer");
const PDFDocument = require("pdfkit");
const mongoose = require("mongoose");
const path = require("path");
const { fileURLToPath } = require("url");

// For __dirname in ES modules (optional; if you're using CommonJS, you can skip this)


// ------------------- Get All Buses -------------------
const getBuses = async (req, res) => {
  try {
    const { from, to, date } = req.query;
    let filter = {};

    if (from) filter.from = { $regex: from, $options: "i" };
    if (to) filter.to = { $regex: to, $options: "i" };
    if (date) filter.date = date;

    const buses = await Bus.find(filter).sort({ date: 1, departureTime: 1 });
    res.json({ success: true, buses });
  } catch (error) {
    console.error("Get buses error:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// ------------------- Get Single Bus -------------------
const getBus = async (req, res) => {
  try {
    const { busId } = req.params;
    const bus = await Bus.findById(busId);
    if (!bus) {
      return res.status(404).json({ success: false, message: "Bus not found" });
    }
    res.json({ success: true, bus });
  } catch (error) {
    console.error("Get bus error:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// ------------------- Generate Invoice PDF -------------------
const generateInvoicePDF = (booking) => {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ margin: 50 });
    const buffers = [];

    doc.on("data", buffers.push.bind(buffers));
    doc.on("end", () => {
      const pdfBuffer = Buffer.concat(buffers);
      resolve(pdfBuffer);
    });
    doc.on("error", reject);

    const currentDate = new Date().toLocaleDateString("en-IN");

    // ---------------- Header ----------------
    doc.rect(0, 0, doc.page.width, 90).fill("#1e3a8a"); // Blue header

    // ✅ Logo image (instead of text)
    const logoPath = path.join(__dirname, "../public/logo.jpg");
    try {
      doc.image(logoPath, 50, 20, { width: 60 });
    } catch (err) {
      console.error("❌ Logo not found:", err.message);
    }

    // Company tagline & contact
    doc.fillColor("white")
      .fontSize(12)
      .text("Your Trusted Bus Booking Partner", 120, 35);
    doc.fontSize(10)
      .text(
        "Email: info@bhawanitravels.com | Phone: +91-1234567890",
        doc.page.width - 250,
        55,
        { align: "right" }
      );

    let y = 100;

    // ---------------- Invoice Title ----------------
    doc.fillColor("#1e3a8a")
      .fontSize(18)
      .text("BUS BOOKING INVOICE", doc.page.width / 2, y, { align: "center" });
    y += 40;

    // ---------------- Invoice Details ----------------
    doc.fillColor("#f3f4f6").rect(50, y, doc.page.width - 100, 80).fill();
    doc.fillColor("black")
      .fontSize(12)
      .text(`Invoice #: ${booking._id}`, 60, y + 10)
      .text(`Booking Date: ${currentDate}`, 60, y + 30)
      .text(`Customer Name: ${booking.name}`, 300, y + 10)
      .text(`Email: ${booking.email}`, 300, y + 30);
    y += 100;

    // ---------------- Journey Details Table ----------------
    doc.fillColor("#1e40af").fontSize(14).text("Bus Journey Details", 50, y);
    y += 25;

    const tableCols = [
      { label: "Description", width: 150 },
      { label: "Details", width: 350 },
    ];

    // Table Header
    doc.fillColor("#93c5fd")
      .rect(50, y, tableCols[0].width + tableCols[1].width, 20)
      .fill();
    doc.fillColor("#1e3a8a")
      .fontSize(11)
      .text("Description", 55, y + 5)
      .text("Details", 205, y + 5);
    y += 25;

    // Table Rows
    const rows = [
      { desc: "Bus Name", detail: booking.bus.busNumber },
      { desc: "From - To", detail: `${booking.bus.from} - ${booking.bus.to}` },
      { desc: "Journey Date", detail: booking.bus.date },
      { desc: "Departure Time", detail: booking.bus.departureTime },
      { desc: "Arrival Time", detail: booking.bus.arrivalTime },
    ];

    rows.forEach((row, idx) => {
      if (idx % 2 === 0) {
        doc.rect(50, y, tableCols[0].width + tableCols[1].width, 20).fill("#e0f2fe");
      }
      doc.fillColor("black")
        .fontSize(10)
        .text(row.desc, 55, y + 5)
        .text(row.detail, 205, y + 5);
      y += 20;
    });
    y += 20;

    // ---------------- Booking Summary ----------------
    doc.fillColor("#059669").fontSize(14).text("Booking Summary", 50, y);
    y += 25;

    doc.fillColor("#d1fae5").rect(50, y, doc.page.width - 100, 60).fill();
    doc.fillColor("black")
      .fontSize(12)
      .text(`Seat Number: ${booking.seatNumber}`, 60, y + 10)
      .fontSize(14)
      .fillColor("#065f46")
      .text(`Total Amount: Rs. ${booking.price}`, 60, y + 30, { underline: true });
    y += 90;

    // ---------------- Footer ----------------
    doc.fontSize(9)
      .fillColor("#6b7280")
      .text(
        "Terms: Payment is non-refundable. Contact us for queries.",
        doc.page.width / 2,
        y,
        { align: "center", width: doc.page.width - 100 }
      );
    y += 15;
    doc.text("Thank you for choosing Bhawani Travels!", doc.page.width / 2, y, {
      align: "center",
      width: doc.page.width - 100,
    });

    doc.end();
  });
};

// ------------------- Send Invoice Email -------------------
const sendInvoiceEmail = async (toEmail, booking) => {
  try {
    // 1️⃣ Generate invoice PDF
    const pdfBuffer = await generateInvoicePDF(booking);

    // 2️⃣ Configure transporter
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // ✅ Add verify block here (just below transporter)
    transporter.verify((error, success) => {
      if (error) console.error("❌ Mail config error:", error);
      else console.log("✅ Mail server ready!");
    });

    // 3️⃣ Email content
    const mailOptions = {
      from: `"Bhawani Travels" <${process.env.EMAIL_USER}>`,
      to: toEmail,
      subject: "Your Bus Booking Invoice - Bhawani Travels",
      text: `Dear ${booking.name},\n\nThank you for booking with Bhawani Travels! Please find your invoice attached.\n\nHappy Journey!\nBhawani Travels`,
      attachments: [
        {
          filename: `Invoice_${booking._id}.pdf`,
          content: pdfBuffer,
          contentType: "application/pdf",
        },
      ],
    };

    // 4️⃣ Send mail
    await transporter.sendMail(mailOptions);
    console.log("✅ Invoice email sent to:", toEmail);
  } catch (error) {
    console.error("❌ Email sending failed:", error);
  }
};



// ------------------- Book Seat -------------------
const bookSeat = async (req, res)=> {
  try {
    const { busId, seatNumber, name, email, userGender } = req.body;

    if (!busId || !seatNumber || !name || !email || !userGender) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (!mongoose.Types.ObjectId.isValid(busId)) {
      return res.status(400).json({ message: "Invalid Bus ID" });
    }

    const bus = await Bus.findById(busId);
    if (!bus) return res.status(404).json({ message: "Bus not found" });

    const seat = bus.seats.find((s) => s.seatNumber === Number(seatNumber));
    if (!seat) return res.status(404).json({ message: "Seat not found" });

    // Check gender rules
    const groupNumber = Math.ceil(seatNumber / 2);
    const groupSeats = bus.seats.filter((s) => Math.ceil(s.seatNumber / 2) === groupNumber);
    const hasOppositeGender = groupSeats.some((s) => s.isBooked && s.gender !== userGender);
    if (hasOppositeGender) {
      return res.status(403).json({ message: "Cannot book beside opposite gender in this seat group" });
    }

    // Book seat
    seat.isBooked = true;
    seat.gender = userGender;
    await bus.save();

    const booking = new Booking({
      bus: busId,
      name,
      email,
      seatNumber: seat.seatNumber,
      price: seat.price,
    });
    await booking.save();

    const populatedBooking = await Booking.findById(booking._id).populate("bus");

    await sendInvoiceEmail(email, populatedBooking);

    res.status(201).json({ success: true, message: "Seat booked successfully", booking: populatedBooking });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ------------------- Get User Bookings -------------------
const getUserBookings = async (req, res) => {
  try {
    const { email } = req.query;
    if (!email) {
      return res.status(400).json({ success: false, message: "Email is required" });
    }
    const bookings = await Booking.find({ email }).populate("bus").sort({ bookedAt: -1 });
    res.json({ success: true, bookings });
  } catch (error) {
    console.error("Get user bookings error:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

module.exports = { getBuses, getBus, bookSeat, getUserBookings };
