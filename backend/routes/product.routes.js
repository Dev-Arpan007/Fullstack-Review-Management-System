import express from "express";
import Product from "../models/product.model.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const products = await Product.find().select("_id name");
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;