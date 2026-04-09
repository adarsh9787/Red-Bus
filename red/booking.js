const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  userId: String,
  busId: String,
  seats: Number
});

module.exports = mongoose.model("Booking", bookingSchema);





const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");

// Book ticket
router.post("/book", async (req, res) => {
  const booking = new Booking(req.body);
  await booking.save();
  res.json({ message: "Booking Successful" });
});

module.exports = router;