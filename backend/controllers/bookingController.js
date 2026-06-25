const Booking = require("../models/Booking");
const Service = require("../models/Service");
const Notification = require("../models/Notification");
const Review = require("../models/Review");

// CREATE BOOKING
const createBooking = async (req, res) => {
  try {
    const { serviceId, eventDate } = req.body;
    const customerId = req.user.id;

    const service = await Service.findById(serviceId);

    if (!service) {
      return res.status(404).json({
        message: "Service not found",
      });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const selectedDate = new Date(eventDate);
    selectedDate.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      return res.status(400).json({
        message: "Past dates are not allowed",
      });
    }

    const blockedCategories = ["wedding hall", "mandapam", "mandabam"];
    const serviceCategory = service.category?.toLowerCase().trim();

    if (blockedCategories.includes(serviceCategory)) {
      const alreadyBooked = await Booking.findOne({
        serviceId,
        eventDate,
        status: "Confirmed",
      });

      if (alreadyBooked) {
        return res.status(400).json({
          message:
            "This Wedding Hall date is already booked. Please select another date.",
        });
      }
    }

    const booking = await Booking.create({
      customerId,
      serviceId,
      eventDate,
      status: "pending",
    });

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET ALL BOOKINGS
const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("customerId", "name email")
      .populate("serviceId", "title price")
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET CUSTOMER BOOKINGS WITH REVIEW STATUS
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ customerId: req.user.id })
      .populate("serviceId", "title price category vendorId")
      .sort({ createdAt: -1 });

    const bookingsWithReview = await Promise.all(
      bookings.map(async (booking) => {
        const review = await Review.findOne({
          bookingId: booking._id,
        });

        return {
          ...booking.toObject(),
          isReviewed: !!review,
        };
      })
    );

    res.status(200).json(bookingsWithReview);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Failed to fetch bookings",
    });
  }
};

// GET VENDOR BOOKINGS
const getVendorBookings = async (req, res) => {
  try {
    const vendorId = req.user.id;

    const services = await Service.find({ vendorId });

    const serviceIds = services.map((s) => s._id);

    const bookings = await Booking.find({
      serviceId: { $in: serviceIds },
    })
      .populate("customerId", "name email")
      .populate("serviceId", "title price category")
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE BOOKING STATUS + NOTIFICATION
// UPDATE BOOKING STATUS + NOTIFICATION
const updateBookingStatus = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { returnDocument: "after" } // Updated for Mongoose 8+
    ).populate("serviceId");

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    if (req.body.status === "Confirmed") {
      await Notification.create({
        userId: booking.customerId,
        message: `Congratulations! Your booking for ${booking.serviceId.title} has been confirmed.`,
      });
    }

    if (req.body.status === "Rejected") {
      await Notification.create({
        userId: booking.customerId,
        message: `Sorry, your booking for ${booking.serviceId.title} was rejected.`,
      });
    }

    res.json(booking);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createBooking,
  getBookings,
  getMyBookings,
  getVendorBookings,
  updateBookingStatus,
};