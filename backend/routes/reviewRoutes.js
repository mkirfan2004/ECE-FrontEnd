const express = require("express");

const {
  createReview,
  getVendorReviews,
} = require("../controllers/reviewController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createReview);
router.get("/vendor", protect, getVendorReviews);

module.exports = router;