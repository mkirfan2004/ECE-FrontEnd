const Booking = require("../models/Booking");
const Service = require("../models/Service");
const Notification = require("../models/Notification");
const Review = require("../models/Review");
const User = require("../models/User");
const Settings = require("../models/Settings");

// ADMIN NOTIFICATION
const notifyAdmin = async (message) => {
  try {
   const admins = await User.find({
  role: {
    $in: ["admin", "super_admin"],
  },
});

    for (const admin of admins) {
      await Notification.create({
        userId: admin._id,
        message,
      });
    }
  } catch (error) {
    console.log("ADMIN NOTIFICATION ERROR:", error.message);
  }
};

// CREATE BOOKING
const createBooking = async (req, res) => {
  try {
    const { serviceId, eventDate } = req.body;
    const customerId = req.user.id;

    const service = await Service.findById(serviceId);

    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const selectedDate = new Date(eventDate);
    selectedDate.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      return res.status(400).json({ message: "Past dates are not allowed" });
    }

    const blockedCategories = ["wedding hall", "mandapam", "mandabam"];
    const serviceCategory = service.category?.toLowerCase().trim();

    if (blockedCategories.includes(serviceCategory)) {
      const alreadyBooked = await Booking.findOne({
        serviceId,
        eventDate,
        status: "confirmed",
      });

      if (alreadyBooked) {
        return res.status(400).json({
          message:
            "This Wedding Hall date is already booked. Please select another date.",
        });
      }
    }

    const settings = await Settings.findOne();

    const booking = await Booking.create({
      customerId,
      serviceId,
      eventDate,
      status: "pending",
      paymentStatus: "not_required",
      paymentMethod: "GPay / UPI",
      paymentAmount: service.price || 0,
      upiId: settings?.payment?.upiId || "eventece@okaxis",
      commission: settings?.payment?.commission || 10,
      currency: settings?.payment?.currency || "INR ₹",
    });

    await Notification.create({
      userId: service.vendorId,
      message: `New booking request received for ${service.title}.`,
    });

    await notifyAdmin(
      `New booking request received for ${service.title}. Customer is waiting for vendor approval.`
    );

    return res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL BOOKINGS - SUPER ADMIN
const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("customerId", "name email phone")
      .populate({
        path: "serviceId",
        select: "title price category vendorId",
        populate: {
          path: "vendorId",
          select: "name email phone",
        },
      })
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET CUSTOMER BOOKINGS
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ customerId: req.user.id })
      .populate({
        path: "serviceId",
        select: "title price category vendorId",
        populate: {
          path: "vendorId",
          select: "name email phone",
        },
      })
      .sort({ createdAt: -1 });

    const bookingsWithReview = await Promise.all(
      bookings.map(async (booking) => {
        const review = await Review.findOne({ bookingId: booking._id });
        const bookingObj = booking.toObject();

        if (bookingObj.status !== "confirmed") {
          if (bookingObj.serviceId?.vendorId) {
            bookingObj.serviceId.vendorId.email = undefined;
            bookingObj.serviceId.vendorId.phone = undefined;
          }
        }

        return {
          ...bookingObj,
          isReviewed: !!review,
        };
      })
    );

    res.status(200).json(bookingsWithReview);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch bookings" });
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
      .populate("customerId", "name email phone")
      .populate("serviceId", "title price category")
      .sort({ createdAt: -1 });

    const protectedBookings = bookings.map((booking) => {
      const bookingObj = booking.toObject();

      if (bookingObj.status !== "confirmed") {
        if (bookingObj.customerId) {
          bookingObj.customerId.email = undefined;
          bookingObj.customerId.phone = undefined;
        }
      }

      return bookingObj;
    });

    res.json(protectedBookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// VENDOR DECISION
const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["vendor_approved", "vendor_rejected"].includes(status)) {
      return res.status(400).json({
        message: "Vendor can only approve or reject booking.",
      });
    }

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      {
        status,
        vendorDecisionAt: new Date(),
      },
      { returnDocument: "after" }
    )
      .populate("serviceId")
      .populate("customerId", "name");

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    await Notification.create({
      userId: booking.customerId._id,
      message:
        status === "vendor_approved"
          ? `Vendor approved your booking for ${booking.serviceId.title}. Waiting for Super Admin payment request.`
          : `Vendor rejected your booking for ${booking.serviceId.title}. Waiting for Super Admin review.`,
    });

    await notifyAdmin(
      status === "vendor_approved"
        ? `Vendor approved booking for ${booking.serviceId.title}. Please send payment request.`
        : `Vendor rejected booking for ${booking.serviceId.title}.`
    );

    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// SUPER ADMIN SEND PAYMENT REQUEST / REJECT
const adminUpdateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["payment_pending", "admin_rejected"].includes(status)) {
      return res.status(400).json({
        message: "Admin can only send payment request or reject booking.",
      });
    }

    const bookingData = await Booking.findById(req.params.id).populate(
      "serviceId"
    );

    if (!bookingData) {
      return res.status(404).json({ message: "Booking not found" });
    }

    const updateData =
      status === "payment_pending"
        ? {
            status: "payment_pending",
            paymentStatus: "pending",
            paymentAmount: bookingData.serviceId?.price || 0,
            upiId: bookingData.upiId || "eventece@okaxis",
            commission: bookingData.commission || 10,
            currency: bookingData.currency || "INR ₹",
            paymentRequestedAt: new Date(),
            adminDecisionAt: new Date(),
          }
        : {
            status: "admin_rejected",
            paymentStatus: "failed",
            adminDecisionAt: new Date(),
          };

    const booking = await Booking.findByIdAndUpdate(req.params.id, updateData, {
      returnDocument: "after",
    }).populate("serviceId");

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    await Notification.create({
      userId: booking.customerId,
      message:
        status === "payment_pending"
          ? `Super Admin approved your booking for ${booking.serviceId.title}. Please pay ${booking.currency || "INR ₹"} ${booking.paymentAmount} using UPI ID: ${booking.upiId}.`
          : `Super Admin rejected your booking for ${booking.serviceId.title}.`,
    });

    await Notification.create({
      userId: booking.serviceId.vendorId,
      message:
        status === "payment_pending"
          ? `Super Admin approved booking for ${booking.serviceId.title}. Waiting for customer payment.`
          : `Super Admin rejected a booking for ${booking.serviceId.title}.`,
    });

    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CUSTOMER SUBMITS PAYMENT DETAILS
const submitPaymentDetails = async (req, res) => {
  try {
    const { transactionId, paymentScreenshot } = req.body;

    if (!transactionId) {
      return res.status(400).json({
        message: "Transaction ID is required",
      });
    }

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      {
        transactionId,
        paymentScreenshot: paymentScreenshot || "",
        paymentStatus: "paid",
        status: "payment_done",
      },
      { returnDocument: "after" }
    )
      .populate("serviceId")
      .populate("customerId", "name");

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    await Notification.create({
      userId: booking.serviceId.vendorId,
      message: `Customer submitted payment details for ${booking.serviceId.title}. Waiting for Super Admin verification.`,
    });

    await Notification.create({
      userId: booking.customerId._id,
      message: `Payment details submitted for ${booking.serviceId.title}. Waiting for Super Admin verification.`,
    });

    await notifyAdmin(
      `Payment details submitted by ${
        booking.customerId?.name || "Customer"
      } for ${booking.serviceId.title}. Please verify payment.`
    );

    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// SUPER ADMIN VERIFY PAYMENT AND CONFIRM BOOKING
const verifyPaymentAndConfirmBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      {
        status: "confirmed",
        paymentStatus: "verified",
        paymentVerifiedAt: new Date(),
      },
      { returnDocument: "after" }
    ).populate("serviceId");

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    await Notification.create({
      userId: booking.customerId,
      message: `Payment verified. Your booking for ${booking.serviceId.title} is confirmed. Contact details are now available.`,
    });

    await Notification.create({
      userId: booking.serviceId.vendorId,
      message: `Payment verified. Booking for ${booking.serviceId.title} is confirmed. Customer contact details are now available.`,
    });

    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createBooking,
  getBookings,
  getMyBookings,
  getVendorBookings,
  updateBookingStatus,
  adminUpdateBookingStatus,
  submitPaymentDetails,
  verifyPaymentAndConfirmBooking,
};