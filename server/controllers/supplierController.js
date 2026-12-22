const Supplier = require("../models/Supplier");
const Product = require("../models/Product");
const asyncHandler = require("../middleware/asyncHandler");

const pick = (b) => ({ name: b.name, phone: b.phone, email: b.email, address: b.address });

exports.list = asyncHandler(async (req, res) => {
  res.json(await Supplier.find().sort({ name: 1 }));
});

exports.create = asyncHandler(async (req, res) => {
  res.status(201).json(await Supplier.create(pick(req.body)));
});

exports.update = asyncHandler(async (req, res) => {
  const supplier = await Supplier.findByIdAndUpdate(req.params.id, pick(req.body), { new: true, runValidators: true });
  if (!supplier) return res.status(404).json({ message: "Supplier not found." });
  res.json(supplier);
});

exports.remove = asyncHandler(async (req, res) => {
  const supplier = await Supplier.findByIdAndDelete(req.params.id);
  if (!supplier) return res.status(404).json({ message: "Supplier not found." });
  await Product.updateMany({ supplier: supplier._id }, { supplier: null });
  res.json({ message: "Supplier deleted." });
});
