
const Review = require("../models/Review");

// Customer - Submit Review
const createReview = async (req, res) => {
  try {
    const { customerName, rating, comment, packageName } = req.body;

    const review = await Review.create({
      customerName,
      rating,
      comment,
      packageName,
    });

    res.status(201).json({
      message: "Review submitted successfully! Waiting for admin approval.",
      review,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

// Admin - Get All Reviews
const getReviews = async (req, res) => {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 });

    res.status(200).json(reviews);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch reviews",
    });
  }
};

// Website - Get Approved Reviews
const getApprovedReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ status: "Approved" })
      .sort({ createdAt: -1 });

    res.status(200).json(reviews);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch approved reviews",
    });
  }
};

// Admin - Update Review Status
const updateReviewStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Pending", "Approved", "Rejected"].includes(status)) {
      return res.status(400).json({
        message: "Invalid review status",
      });
    }

    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!review) {
      return res.status(404).json({
        message: "Review not found",
      });
    }

    res.status(200).json({
      message: "Review status updated successfully!",
      review,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update review status",
    });
  }
};

// Admin - Delete Review
const deleteReview = async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);

    if (!review) {
      return res.status(404).json({
        message: "Review not found",
      });
    }

    res.status(200).json({
      message: "Review deleted successfully!",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete review",
    });
  }
};

module.exports = {
  createReview,
  getReviews,
  getApprovedReviews,
  updateReviewStatus,
  deleteReview,
};
