const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Product name is required"], trim: true },
    sku: { type: String, required: [true, "SKU is required"], unique: true, trim: true, uppercase: true },
    category: { type: String, trim: true, default: "General" },
    price: { type: Number, required: [true, "Price is required"], min: [0, "Price cannot be negative"] },
    quantity: { type: Number, default: 0, min: [0, "Quantity cannot be negative"] },
    reorderLevel: { type: Number, default: 10, min: [0, "Reorder level cannot be negative"] },
    supplier: { type: mongoose.Schema.Types.ObjectId, ref: "Supplier", default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
