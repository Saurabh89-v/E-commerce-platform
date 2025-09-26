// backend/routes/productRoutes.js
const express = require('express');
const router = express.Router();

const products = [
  { id: 1, name: "T-shirt", price: 299 },
  { id: 2, name: "Shoes", price: 999 },
  { id: 3, name: "Cap", price: 149 },
];

// GET all products
router.get("/", (req, res) => {
  res.json(products);
});

module.exports = router;
