const express = require("express");

const {
  createBooking,
  getBookings,
  getMyBookings,
} = require("../controllers/bookingController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Create Booking
router.post("/", protect, createBooking);

// Get All Bookings (Admin)
router.get("/", protect, getBookings);

// Get Logged-in User Bookings
router.get("/my-bookings", protect, getMyBookings);

module.exports = router;