const mongoose = require("mongoose");

const seatSchema = new mongoose.Schema({
  seatNumber: { type: Number, required: true },
  price: { type: Number, required: true },
  isBooked: { type: Boolean, default: false },
  gender: { type: String, default: null }, // ✅ Added for adjacent gender check
});

const busSchema = new mongoose.Schema({
  busNumber: { type: String, required: true },
  from: { type: String, required: true },
  to: { type: String, required: true },
  date: { type: String, required: true },
  departureTime: { type: String, required: true },
  arrivalTime: { type: String, required: true },
  seats: [seatSchema],
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.models.Bus || mongoose.model("Bus", busSchema);
