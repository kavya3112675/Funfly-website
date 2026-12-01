const mongoose = require("mongoose");

const tourPackageSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, unique: true },
  category: { type: String, required: true, trim: true },
  days: { type: String, required: true, trim: true },
  tag: { type: String, default: "Popular", trim: true },
  image: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0 },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model("TourPackage", tourPackageSchema);
