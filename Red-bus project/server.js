const express = require("express");
const app = express();
const path = require("path");

app.use(express.json());
app.use(express.static("public"));

// Dummy bus data
const buses = [
  { id: 1, from: "Indore", to: "Bhopal", price: 500 },
  { id: 2, from: "Indore", to: "Delhi", price: 1200 },
  { id: 3, from: "Bhopal", to: "Delhi", price: 900 },
];

// API
app.get("/search", (req, res) => {
  const { source, destination } = req.query;

  const result = buses.filter(
    bus =>
      bus.from.toLowerCase() === source.toLowerCase() &&
      bus.to.toLowerCase() === destination.toLowerCase()
  );

  res.json(result);
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});






