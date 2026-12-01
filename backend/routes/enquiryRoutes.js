
const express = require("express");
const router = express.Router();

const {
  createEnquiry,
  getEnquiries,
  updateEnquiryStatus,
  deleteEnquiry,
} = require("../controllers/enquiryController");

const protectAdmin = require("../middleware/authMiddleware");

// Public route - Customer enquiry submit
router.post("/", createEnquiry);

// Admin protected routes
router.get("/", protectAdmin, getEnquiries);
router.put("/:id/status", protectAdmin, updateEnquiryStatus);

// Delete enquiry - Admin only
router.delete("/:id", protectAdmin, deleteEnquiry);

module.exports = router;
