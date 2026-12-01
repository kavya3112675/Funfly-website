const express = require("express");
const router = express.Router();
const protectAdmin = require("../middleware/authMiddleware");
const { getPublicPackages, getAdminPackages, createPackage, updatePackage, deletePackage } = require("../controllers/packageController");

router.get("/", getPublicPackages);
router.get("/manage", protectAdmin, getAdminPackages);
router.post("/", protectAdmin, createPackage);
router.put("/:id", protectAdmin, updatePackage);
router.delete("/:id", protectAdmin, deletePackage);

module.exports = router;
