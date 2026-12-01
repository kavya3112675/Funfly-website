const mongoose = require("mongoose");

const galleryPhotoSchema = new mongoose.Schema(
  {
    title: { type: String, trim: true, maxlength: 80, default: "FunFly Holidays" },
    category: { type: String, trim: true, default: "South India Tours" },
    imageUrl: { type: String, required: true },
    publicId: { type: String, required: true, unique: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("GalleryPhoto", galleryPhotoSchema);
