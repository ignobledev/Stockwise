const Product = require("../models/Product");
const StockMovement = require("../models/StockMovement");
const asyncHandler = require("../middleware/asyncHandler");

// Only these fields can be set from the request; "" for supplier means none
const pick = (b) => ({
  name: b.name,
  sku: b.sku,
  category: b.category,
  price: b.price,
  quantity: b.quantity,
  reorderLevel: b.reorderLevel,
  supplier: b.supplier || null,
});

exports.list = asyncHandler(async (req, res) => {
  res.json(await Product.find().populate("supplier", "name").sort({ name: 1 }));
});

exports.create = asyncHandler(async (req, res) => {
  const product = await Product.create(pick(req.body));
  res.status(201).json(await product.populate("supplier", "name"));
});

exports.update = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, pick(req.body), { new: true, runValidators: true }).populate("supplier", "name");
  if (!product) return res.status(404).json({ message: "Product not found." });
  res.json(product);
});

exports.remove = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found." });
  await StockMovement.deleteMany({ product: product._id });
  res.json({ message: "Product deleted." });
});
