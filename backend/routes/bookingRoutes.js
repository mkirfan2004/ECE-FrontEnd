const express = require("express");

const {
  createBooking,
  getBookings,
  getMyBookings,
  getVendorBookings,
  updateBookingStatus,
  adminUpdateBookingStatus,
  submitPaymentDetails,
  verifyPaymentAndConfirmBooking,
} = require("../controllers/bookingController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// CUSTOMER
router.post("/", protect, createBooking);
router.get("/my-bookings", protect, getMyBookings);
router.put("/:id/payment-submit", protect, submitPaymentDetails);

// VENDOR
router.get("/vendor", protect, getVendorBookings);
router.put("/:id/vendor-status", protect, updateBookingStatus);

// SUPER ADMIN
router.get("/", protect, getBookings);
router.put("/:id/admin-status", protect, adminUpdateBookingStatus);
router.put("/:id/verify-payment", protect, verifyPaymentAndConfirmBooking);

module.exports = router;