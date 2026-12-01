const express = require("express");
const multer = require("multer");
const router = express.Router();
const protectAdmin = require("../middleware/authMiddleware");
const {
  getGalleryPhotos,
  createGalleryPhoto,
  deleteGalleryPhoto,
} = require("../controllers/galleryController");

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, callback) => {
    const allowed = ["image/jpeg", "image/png", "image/webp"];
    if (!allowed.includes(file.mimetype)) {
      return callback(new Error("Only JPG, PNG and WEBP images are allowed."));
    }
    callback(null, true);
  },
});

const uploadSingleImage = (req, res, next) => {
  upload.single("image")(req, res, (error) => {
    if (error) return res.status(400).json({ message: error.message });
    next();
  });
};

// Public gallery read; admin-only upload and delete.
router.get("/", getGalleryPhotos);
router.post("/", protectAdmin, uploadSingleImage, createGalleryPhoto);
router.delete("/:id", protectAdmin, deleteGalleryPhoto);

module.exports = router;
