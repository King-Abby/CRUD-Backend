const express = require("express");
// const Product = require('../models/product');
const router = express.Router();
const {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productcon");


router.get("/", getProducts);
router.get("/:id", getProduct);
router.post("/", createProduct);
router.post("/:id", updateProduct);
router.delete("/:id", deleteProduct);

module.exports = router;