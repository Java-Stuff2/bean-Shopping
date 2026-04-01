const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

let products = [
  { id: 1, name: "Laptop", price: 1000 },
  { id: 2, name: "Phone", price: 500 }
];

let cart = [];

// Get all products
app.get("/api/products", (req, res) => {
  res.json(products);
});

// Add to cart
app.post("/api/cart", (req, res) => {
  const product = products.find(p => p.id === req.body.id);
  if (product) {
    cart.push(product);
    res.json({ message: "Added to cart", cart });
  } else {
    res.status(404).json({ error: "Product not found" });
  }
});

// Get cart
app.get("/api/cart", (req, res) => {
  res.json(cart);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});