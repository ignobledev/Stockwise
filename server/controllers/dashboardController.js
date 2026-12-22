const Product = require("../models/Product");
const StockMovement = require("../models/StockMovement");
const asyncHandler = require("../middleware/asyncHandler");

exports.summary = asyncHandler(async (req, res) => {
  const [totalProducts, value, lowStock, recentMovements] = await Promise.all([
    Product.countDocuments(),
    Product.aggregate([{ $group: { _id: null, total: { $sum: { $multiply: ["$price", "$quantity"] } } } }]),
    Product.find({ $expr: { $lte: ["$quantity", "$reorderLevel"] } }).sort({ quantity: 1 }).limit(10),
    StockMovement.find().populate("product", "name").sort({ date: -1 }).limit(8),
  ]);

  res.json({
    totalProducts,
    totalStockValue: value[0]?.total || 0,
    lowStockCount: await Product.countDocuments({ $expr: { $lte: ["$quantity", "$reorderLevel"] } }),
    lowStock,
    recentMovements,
  });
});
