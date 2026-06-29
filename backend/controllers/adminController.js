const User = require("../models/User");
const Booking = require("../models/Booking");
const Service = require("../models/Service");
const Review = require("../models/Review");

// ADMIN DASHBOARD STATS
const getAdminDashboardStats = async (req, res) => {
  try {
    const totalCustomers = await User.countDocuments({ role: "customer" });
    const totalVendors = await User.countDocuments({ role: "vendor" });
    const totalServices = await Service.countDocuments();
    const totalBookings = await Booking.countDocuments();

    const pendingBookings = await Booking.countDocuments({
      status: "pending",
    });

    const vendorApprovedBookings = await Booking.countDocuments({
      status: "vendor_approved",
    });

    const paymentPendingBookings = await Booking.countDocuments({
      status: "payment_pending",
    });

    const paymentDoneBookings = await Booking.countDocuments({
      status: "payment_done",
    });

    const confirmedBookings = await Booking.countDocuments({
      status: "confirmed",
    });

    const completedBookings = await Booking.countDocuments({
      status: "completed",
    });

    const totalReviews = await Review.countDocuments();

    const revenueData = await Booking.aggregate([
      {
        $match: {
          paymentStatus: "verified",
        },
      },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$paymentAmount" },
        },
      },
    ]);

    const totalRevenue = revenueData[0]?.totalRevenue || 0;

    const recentBookings = await Booking.find()
      .populate("customerId", "name email")
      .populate({
        path: "serviceId",
        select: "title price category vendorId",
        populate: {
          path: "vendorId",
          select: "name email",
        },
      })
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      totalCustomers,
      totalVendors,
      totalServices,
      totalBookings,
      pendingBookings,
      vendorApprovedBookings,
      paymentPendingBookings,
      paymentDoneBookings,
      confirmedBookings,
      completedBookings,
      totalReviews,
      totalRevenue,
      recentBookings,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getAdminDashboardStats,
};