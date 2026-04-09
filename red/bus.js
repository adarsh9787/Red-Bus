const mongoose = require("mongoose");

const busSchema = new mongoose.Schema({
  from: String,
  to: String,
  price: Number
});

module.exports = mongoose.model("Bus", busSchema);





const express = require("express");
const router = express.Router();
const Bus = require("../models/Bus");

// Search buses
router.get("/search", async (req, res) => {
  const { source, destination } = req.query;

  const buses = await Bus.find({
    from: source,
    to: destination
  });

  res.json(buses);
});

module.exports = router;