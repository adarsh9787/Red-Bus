const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());
app.use(express.static("public"));

mongoose.connect("mongodb://127.0.0.1:27017/ecommerce");

const Product = require("./models/Product");

app.get("/products", async (req, res) => {
    const products = await Product.find();
    res.json(products);
});

app.post("/add-product", async (req, res) => {
    const product = new Product(req.body);
    await product.save();
    res.json(product);
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});