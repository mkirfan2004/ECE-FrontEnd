const express = require("express");

const {
  createBooking,
  getBookings,
  getMyBookings,
  getVendorBookings,
    updateBookingStatus,

} = require("../controllers/bookingController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Create Booking
router.post("/", protect, createBooking);

// Get All Bookings (Admin)
router.get("/", protect, getBookings);

// Get Logged-in User Bookings
router.get("/my-bookings", protect, getMyBookings);

// Get Vendor Bookings
router.get("/vendor", protect, getVendorBookings);

router.put("/:id", protect, updateBookingStatus);

module.exports = router;