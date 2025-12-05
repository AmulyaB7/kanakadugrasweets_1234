const router = require("express").Router();
const Product = require("../models/Product");

// Get all sweets
router.get("/", async (req, res) => {
  const items = await Product.find();
  res.json(items);
});

// Add a sweet
router.post("/", async (req, res) => {
  try {
    const sweet = new Product(req.body);
    await sweet.save();
    res.json(sweet);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
