
const express = require("express");
const router = express.Router();

const {
  createReview,
  getReviews,
  getApprovedReviews,
  updateReviewStatus,
  deleteReview,
} = require("../controllers/reviewController");

const protectAdmin = require("../middleware/authMiddleware");

// Public - Customer submit review
router.post("/", createReview);

// Public - Display approved reviews
router.get("/approved", getApprovedReviews);

// Admin protected routes
router.get("/", protectAdmin, getReviews);
router.put("/:id/status", protectAdmin, updateReviewStatus);
router.delete("/:id", protectAdmin, deleteReview);

module.exports = router;
