// Routes/AdminRoutes.js
const express = require("express");
const {
  getBuses,
  addBus,
  updateBus,
  updateSeat,
  deleteBus,
  getAllBookings,
  deleteBooking,
  deleteAllBookings,
  deleteAllBuses
} = require("../Controllers/AdminController");

const router = express.Router(); 
router.get("/access", (req, res) => {
  const token = req.query.token; // URL में ?token=123456 पास करो
  if (token === "mySecret123") {
    res.send("Welcome Admin!");
  } else {
    res.status(401).send("Unauthorized! Access denied.");
  }
});
// Bus operations
router.get("/buses", getBuses);
router.post("/add-bus", addBus);
router.put("/update-bus/:busId", updateBus);
router.put("/update-seat/:busId", updateSeat);
router.delete("/delete-bus/:busId", deleteBus);
router.delete("/delete-all-buses", deleteAllBuses);

// Booking operations
router.get("/bookings", getAllBookings);
router.delete("/delete-booking/:bookingId", deleteBooking);
router.delete("/delete-all-bookings", deleteAllBookings);

module.exports = router;