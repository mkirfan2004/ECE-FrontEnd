const User = require("../models/User");
const Booking = require("../models/Booking");
const Service = require("../models/Service");
const Review = require("../models/Review");
const bcrypt = require("bcryptjs");

// ADMIN DASHBOARD STATS
const getAdminDashboardStats = async (req, res) => {
  try {
    const totalCustomers = await User.countDocuments({ role: "customer" });
    const totalVendors = await User.countDocuments({ role: "vendor" });
    const totalServices = await Service.countDocuments();
    const totalBookings = await Booking.countDocuments();

    const pendingBookings = await Booking.countDocuments({ status: "pending" });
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

    const revenueBookings = await Booking.find({
      status: { $in: ["confirmed", "completed", "payment_done"] },
      paymentStatus: "verified",
    }).populate("serviceId", "price");

    const totalRevenue = revenueBookings.reduce((sum, booking) => {
      return sum + (Number(booking.serviceId?.price) || 0);
    }, 0);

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
    res.status(500).json({ message: error.message });
  }
};

// GET VENDORS
const getVendors = async (req, res) => {
  try {
    const vendors = await User.find({ role: "vendor" })
      .select("-password")
      .sort({ createdAt: -1 });

    res.json(vendors);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch vendors" });
  }
};

// GET CUSTOMERS
const getCustomers = async (req, res) => {
  try {
    const customers = await User.find({ role: "customer" })
      .select("-password")
      .sort({ createdAt: -1 });

    res.json(customers);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch customers" });
  }
};

// DELETE USER
const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) return res.status(404).json({ message: "User not found" });

    if (user.role === "admin") {
      return res.status(403).json({ message: "Cannot delete admin user" });
    }

    await User.findByIdAndDelete(req.params.id);

    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete user" });
  }
};

// UPDATE VENDOR STATUS
const updateVendorStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["approved", "rejected", "pending"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const vendor = await User.findById(req.params.id);

    if (!vendor) return res.status(404).json({ message: "Vendor not found" });

    if (vendor.role !== "vendor") {
      return res.status(400).json({ message: "User is not a vendor" });
    }

    vendor.status = status;
    await vendor.save();

    res.json({
      message: `Vendor ${status} successfully`,
      vendor,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to update vendor status" });
  }
};

// GET ALL SERVICES FOR ADMIN
const getAllServicesForAdmin = async (req, res) => {
  try {
    const services = await Service.find()
      .populate("vendorId", "name email status")
      .sort({ createdAt: -1 });

    res.json(services);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch services" });
  }
};

// UPDATE SERVICE BY ADMIN
const updateServiceByAdmin = async (req, res) => {
  try {
    const { title, description, category, price, image } = req.body;

    const service = await Service.findById(req.params.id);

    if (!service) return res.status(404).json({ message: "Service not found" });

    service.title = title || service.title;
    service.description = description || service.description;
    service.category = category || service.category;
    service.price = price || service.price;
    service.image = image || service.image;

    await service.save();

    res.json({
      message: "Service updated successfully",
      service,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to update service" });
  }
};

// DELETE SERVICE BY ADMIN
const deleteServiceByAdmin = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);

    if (!service) return res.status(404).json({ message: "Service not found" });

    await Service.findByIdAndDelete(req.params.id);

    res.json({ message: "Service deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete service" });
  }
};

// ADMIN PAYMENTS
const getAdminPayments = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("customerId", "name email")
      .populate({
        path: "serviceId",
        select: "title price vendorId",
        populate: {
          path: "vendorId",
          select: "name email",
        },
      })
      .sort({ createdAt: -1 });

    const payments = bookings.map((booking) => {
      let paymentStatus = "Pending";

      if (booking.paymentStatus === "verified") {
        paymentStatus = "Paid";
      }

      if (
        booking.status === "cancelled" ||
        booking.status === "admin_rejected" ||
        booking.status === "vendor_rejected"
      ) {
        paymentStatus = "Cancelled";
      }

      return {
        _id: booking._id,
        bookingStatus: booking.status,
        customerName: booking.customerId?.name || "Unknown",
        customerEmail: booking.customerId?.email || "",
        serviceTitle: booking.serviceId?.title || "Unknown",
        vendorName: booking.serviceId?.vendorId?.name || "Unknown",
        amount: Number(booking.serviceId?.price) || 0,
        paymentStatus,
        transactionId: booking.transactionId || "",
        createdAt: booking.createdAt,
      };
    });

    res.status(200).json(payments);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch admin payments",
      error: error.message,
    });
  }
};

// ADMIN REVIEWS
const getAdminReviews = async (req, res) => {
  try {
    const reviews = await Review.find()
      .populate("customerId", "name email")
      .populate("serviceId", "title category")
      .populate("vendorId", "name email")
      .sort({ createdAt: -1 });

    const formattedReviews = reviews.map((review) => ({
      _id: review._id,
      customerName: review.customerId?.name || "Unknown",
      customerEmail: review.customerId?.email || "",
      serviceTitle: review.serviceId?.title || "Unknown",
      serviceCategory: review.serviceId?.category || "",
      vendorName: review.vendorId?.name || "Unknown",
      vendorEmail: review.vendorId?.email || "",
      rating: review.rating,
      comment: review.comment,
      createdAt: review.createdAt,
    }));

    res.status(200).json(formattedReviews);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch admin reviews",
      error: error.message,
    });
  }
};

// ADMIN REPORTS WITH FILTER + CUSTOM DATE RANGE
const getAdminReports = async (req, res) => {
  try {
    const { filter = "year", startDate, endDate } = req.query;

    const totalCustomers = await User.countDocuments({ role: "customer" });
    const totalVendors = await User.countDocuments({ role: "vendor" });
    const totalServices = await Service.countDocuments();
    const totalBookings = await Booking.countDocuments();
    const totalReviews = await Review.countDocuments();

    const pendingBookings = await Booking.countDocuments({ status: "pending" });
    const confirmedBookings = await Booking.countDocuments({
      status: "confirmed",
    });
    const completedBookings = await Booking.countDocuments({
      status: "completed",
    });
    const cancelledBookings = await Booking.countDocuments({
      status: "cancelled",
    });

    const now = new Date();

    const todayStart = new Date(now);
    todayStart.setHours(0, 0, 0, 0);

    const todayEnd = new Date(now);
    todayEnd.setHours(23, 59, 59, 999);

    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const monthEnd = new Date(
      now.getFullYear(),
      now.getMonth() + 1,
      0,
      23,
      59,
      59,
      999
    );

    const yearStart = new Date(now.getFullYear(), 0, 1);
    const yearEnd = new Date(now.getFullYear(), 11, 31, 23, 59, 59, 999);

    const revenueFilter = {
      status: { $in: ["confirmed", "completed", "payment_done"] },
      paymentStatus: "verified",
    };

    const calculateRevenue = async (extraFilter = {}) => {
      const bookings = await Booking.find({
        ...revenueFilter,
        ...extraFilter,
      }).populate("serviceId", "price");

      return bookings.reduce((sum, booking) => {
        return sum + (Number(booking.serviceId?.price) || 0);
      }, 0);
    };

    const todayRevenue = await calculateRevenue({
      createdAt: { $gte: todayStart, $lte: todayEnd },
    });

    const monthlyRevenue = await calculateRevenue({
      createdAt: { $gte: monthStart, $lte: monthEnd },
    });

    const yearlyRevenue = await calculateRevenue({
      createdAt: { $gte: yearStart, $lte: yearEnd },
    });

    const totalRevenue = await calculateRevenue();

    const getGraphRange = () => {
      if (filter === "today") {
        return {
          start: todayStart,
          end: todayEnd,
          type: "hour",
        };
      }

      if (filter === "week") {
        const weekStart = new Date(now);
        weekStart.setDate(now.getDate() - 6);
        weekStart.setHours(0, 0, 0, 0);

        return {
          start: weekStart,
          end: todayEnd,
          type: "day",
        };
      }

      if (filter === "month") {
        return {
          start: monthStart,
          end: monthEnd,
          type: "day",
        };
      }

      if (filter === "custom" && startDate && endDate) {
        const customStart = new Date(startDate);
        customStart.setHours(0, 0, 0, 0);

        const customEnd = new Date(endDate);
        customEnd.setHours(23, 59, 59, 999);

        const diffDays = Math.ceil(
          (customEnd - customStart) / (1000 * 60 * 60 * 24)
        );

        return {
          start: customStart,
          end: customEnd,
          type: diffDays <= 1 ? "hour" : "day",
        };
      }

      return {
        start: yearStart,
        end: yearEnd,
        type: "month",
      };
    };

    const graphRange = getGraphRange();

    const graphData = [];

    if (graphRange.type === "hour") {
      for (let i = 0; i < 24; i++) {
        const start = new Date(graphRange.start);
        start.setHours(i, 0, 0, 0);

        const end = new Date(graphRange.start);
        end.setHours(i, 59, 59, 999);

        const revenue = await calculateRevenue({
          createdAt: { $gte: start, $lte: end },
        });

        graphData.push({
          label: `${i}:00`,
          revenue,
        });
      }
    }

    if (graphRange.type === "day") {
      const current = new Date(graphRange.start);

      while (current <= graphRange.end) {
        const start = new Date(current);
        start.setHours(0, 0, 0, 0);

        const end = new Date(current);
        end.setHours(23, 59, 59, 999);

        const revenue = await calculateRevenue({
          createdAt: { $gte: start, $lte: end },
        });

        graphData.push({
          label: `${start.getDate()}/${start.getMonth() + 1}`,
          revenue,
        });

        current.setDate(current.getDate() + 1);
      }
    }

    if (graphRange.type === "month") {
      for (let i = 0; i < 12; i++) {
        const start = new Date(now.getFullYear(), i, 1);
        const end = new Date(now.getFullYear(), i + 1, 0, 23, 59, 59, 999);

        const revenue = await calculateRevenue({
          createdAt: { $gte: start, $lte: end },
        });

        graphData.push({
          label: start.toLocaleString("default", { month: "short" }),
          revenue,
        });
      }
    }

    res.status(200).json({
      totalCustomers,
      totalVendors,
      totalServices,
      totalBookings,
      totalReviews,

      pendingBookings,
      confirmedBookings,
      completedBookings,
      cancelledBookings,

      todayRevenue,
      monthlyRevenue,
      yearlyRevenue,
      totalRevenue,

      graphData,
      selectedFilter: filter,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch admin reports",
      error: error.message,
    });
  }
};

// GET ADMIN PROFILE
const getAdminProfile = async (req, res) => {
  try {
    const admin = await User.findById(req.user.id).select("-password");

    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    res.json(admin);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE ADMIN PROFILE
const updateAdminProfile = async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    const admin = await User.findByIdAndUpdate(
      req.user.id,
      { name, email, phone },
      { new: true, runValidators: false }
    ).select("-password");

    res.json(admin);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CHANGE PASSWORD
const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword, confirmPassword } = req.body;

    if (!currentPassword || !newPassword || !confirmPassword) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        message: "Passwords do not match",
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters",
      });
    }

    const admin = await User.findById(req.user.id);

    if (!admin) {
      return res.status(404).json({
        message: "Admin not found",
      });
    }

    const isMatch = await bcrypt.compare(currentPassword, admin.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Current password is incorrect",
      });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await User.findByIdAndUpdate(
      req.user.id,
      { password: hashedPassword },
      {
        new: true,
        runValidators: false,
      }
    );

    res.json({
      message: "Password changed successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getAdminDashboardStats,
  getVendors,
  getCustomers,
  deleteUser,
  updateVendorStatus,
  getAllServicesForAdmin,
  updateServiceByAdmin,
  deleteServiceByAdmin,
  getAdminPayments,
  getAdminReviews,
  getAdminReports,
  getAdminProfile,
  updateAdminProfile,
  changePassword,
};