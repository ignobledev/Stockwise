const Product = require("../models/Product");
const StockMovement = require("../models/StockMovement");
const asyncHandler = require("../middleware/asyncHandler");

const move = (type) =>
  asyncHandler(async (req, res) => {
    const { product, note } = req.body;
    const quantity = Number(req.body.quantity);
    if (!Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({ message: "Quantity must be a whole number of at least 1." });
    }

    // One atomic update: for stock out, the filter stops the quantity going below zero
    const filter = { _id: product };
    if (type === "OUT") filter.quantity = { $gte: quantity };
    const updated = await Product.findOneAndUpdate(filter, { $inc: { quantity: type === "IN" ? quantity : -quantity } }, { new: true });

    if (!updated) {
      const exists = await Product.exists({ _id: product });
      return res.status(exists ? 400 : 404).json({ message: exists ? "Not enough stock for this sale." : "Product not found." });
    }

    const movement = await StockMovement.create({ product, type, quantity, note, createdBy: req.user._id });
    res.status(201).json({ movement, quantity: updated.quantity });
  });

exports.stockIn = move("IN");
exports.stockOut = move("OUT");

exports.history = asyncHandler(async (req, res) => {
  res.json(await StockMovement.find().populate("product", "name sku").sort({ date: -1 }).limit(200));
});
