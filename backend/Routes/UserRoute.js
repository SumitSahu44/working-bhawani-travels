// Routes/UserRoutes.js
const express = require("express");
const { getBuses, getBus, bookSeat, getUserBookings } = require("../Controllers/UserController");

const router = express.Router();

// Bus operations
router.get("/buses", getBuses);
router.get("/bus/:busId", getBus);

// Booking operations
router.post("/book", bookSeat);
router.get("/bookings", getUserBookings);

module.exports = router;