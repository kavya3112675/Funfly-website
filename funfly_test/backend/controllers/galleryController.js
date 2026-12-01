const { Readable } = require("stream");
const mongoose = require("mongoose");
const cloudinary = require("cloudinary").v2;
const GalleryPhoto = require("../models/GalleryPhoto");

const cloudinaryReady = () => Boolean(
  process.env.CLOUDINARY_CLOUD_NAME &&
  process.env.CLOUDINARY_API_KEY &&
  process.env.CLOUDINARY_API_SECRET
);

const uploadToCloudinary = (buffer) => new Promise((resolve, reject) => {
  const uploadStream = cloudinary.uploader.upload_stream(
    { folder: "funfly-holidays/gallery", resource_type: "image" },
    (error, result) => error ? reject(error) : resolve(result)
  );
  Readable.from([buffer]).pipe(uploadStream);
});

const getGalleryPhotos = async (req, res) => {
  try {
    const photos = await GalleryPhoto.find().sort({ createdAt: -1 }).lean();
    res.status(200).json(photos);
  } catch (error) {
    res.status(500).json({ message: "Unable to load gallery photos." });
  }
};

const createGalleryPhoto = async (req, res) => {
  try {
    if (!cloudinaryReady()) {
      return res.status(503).json({ message: "Photo storage is not configured yet. Add Cloudinary credentials to the Render backend environment variables." });
    }
    if (!req.file) {
      return res.status(400).json({ message: "Please choose an image file." });
    }

    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
      secure: true,
    });

    const uploaded = await uploadToCloudinary(req.file.buffer);
    try {
      const photo = await GalleryPhoto.create({
        title: (req.body.title || "FunFly Holidays").trim().slice(0, 80),
        category: (req.body.category || "South India Tours").trim().slice(0, 60),
        imageUrl: uploaded.secure_url,
        publicId: uploaded.public_id,
      });
      return res.status(201).json({ message: "Photo uploaded successfully.", photo });
    } catch (dbError) {
      await cloudinary.uploader.destroy(uploaded.public_id).catch(() => {});
      throw dbError;
    }
  } catch (error) {
    console.error("Gallery upload error:", error.message);
    res.status(500).json({ message: "Photo upload failed. Please try again." });
  }
};

const deleteGalleryPhoto = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid photo ID." });
    }
    const photo = await GalleryPhoto.findById(req.params.id);
    if (!photo) return res.status(404).json({ message: "Photo not found." });

    if (cloudinaryReady()) {
      cloudinary.config({
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET,
        secure: true,
      });
      await cloudinary.uploader.destroy(photo.publicId);
    }
    await photo.deleteOne();
    res.status(200).json({ message: "Photo deleted successfully." });
  } catch (error) {
    console.error("Gallery delete error:", error.message);
    res.status(500).json({ message: "Unable to delete this photo." });
  }
};

module.exports = { getGalleryPhotos, createGalleryPhoto, deleteGalleryPhoto };
