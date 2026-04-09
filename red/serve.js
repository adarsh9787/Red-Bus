const express = require("express");
const mongoose = require("mongoose");
const app = express();

app.use(express.json());
app.use(express.static("public"));

mongoose.connect("mongodb://127.0.0.1:27017/redbus");

app.use("/auth", require("./routes/auth"));
app.use("/bus", require("./routes/bus"));
app.use("/booking", require("./routes/booking"));

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});