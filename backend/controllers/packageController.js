const mongoose = require("mongoose");
const TourPackage = require("../models/TourPackage");
const defaultPackages = require("../data/defaultPackages");
const PackageSeed = require("../models/PackageSeed");

const seedPackagesIfEmpty = async () => {
  const seedMarker = await PackageSeed.findOne({ key: "default-tour-packages-v1" });
  if (!seedMarker) {
    if (await TourPackage.countDocuments() === 0) await TourPackage.insertMany(defaultPackages);
    await PackageSeed.create({ key: "default-tour-packages-v1" });
  }
};

const getPublicPackages = async (req, res) => {
  try {
    await seedPackagesIfEmpty();
    const items = await TourPackage.find({ isActive: true }).sort({ createdAt: 1 }).lean();
    res.json(items);
  } catch (error) {
    console.error("Load packages:", error.message);
    res.status(500).json({ message: "Unable to load tour packages." });
  }
};

const getAdminPackages = async (req, res) => {
  try {
    await seedPackagesIfEmpty();
    res.json(await TourPackage.find().sort({ createdAt: 1 }).lean());
  } catch (error) {
    res.status(500).json({ message: "Unable to load package management." });
  }
};

const validatePayload = (body) => {
  const name = String(body.name || "").trim();
  const category = String(body.category || "").trim();
  const days = String(body.days || "").trim();
  const image = String(body.image || "").trim();
  const price = Number(body.price);
  if (!name || !category || !days || !image || !Number.isFinite(price) || price < 0) {
    return { error: "Please enter package name, category, duration, image URL and a valid price." };
  }
  return { value: { name, category, days, image, price, tag: String(body.tag || "Popular").trim(), isActive: body.isActive !== false } };
};

const createPackage = async (req, res) => {
  try {
    const parsed = validatePayload(req.body);
    if (parsed.error) return res.status(400).json({ message: parsed.error });
    const item = await TourPackage.create(parsed.value);
    res.status(201).json({ message: "Package added successfully.", package: item });
  } catch (error) {
    res.status(error.code === 11000 ? 409 : 500).json({ message: error.code === 11000 ? "A package with this name already exists." : "Unable to add package." });
  }
};

const updatePackage = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid package ID." });
    const parsed = validatePayload(req.body);
    if (parsed.error) return res.status(400).json({ message: parsed.error });
    const item = await TourPackage.findByIdAndUpdate(req.params.id, parsed.value, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ message: "Package not found." });
    res.json({ message: "Package updated successfully.", package: item });
  } catch (error) {
    res.status(error.code === 11000 ? 409 : 500).json({ message: error.code === 11000 ? "A package with this name already exists." : "Unable to update package." });
  }
};

const deletePackage = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid package ID." });
    const item = await TourPackage.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: "Package not found." });
    res.json({ message: "Package deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: "Unable to delete package." });
  }
};

module.exports = { getPublicPackages, getAdminPackages, createPackage, updatePackage, deletePackage };
