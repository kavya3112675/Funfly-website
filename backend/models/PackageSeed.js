const mongoose = require("mongoose");
const packageSeedSchema = new mongoose.Schema({ key: { type: String, unique: true, required: true } }, { timestamps: true });
module.exports = mongoose.model("PackageSeed", packageSeedSchema);
