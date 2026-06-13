const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  bus: { type: mongoose.Schema.Types.ObjectId, ref: "Bus", required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  seatNumber: { type: Number, required: true },
  price: { type: Number, required: true },
  bookedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.models.Booking || mongoose.model("Booking", bookingSchema);
