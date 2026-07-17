const User = require("../models/User");
const Booking = require("../models/Booking");
const Service = require("../models/Service");
const Review = require("../models/Review");
const bcrypt = require("bcryptjs");

// =====================================================
// ADMIN DASHBOARD STATS
// =====================================================

const getAdminDashboardStats = async (req, res) => {
  try {
    const totalCustomers = await User.countDocuments({
      role: "customer",
    });

    const totalVendors = await User.countDocuments({
      role: "vendor",
    });

    const totalAdmins = await User.countDocuments({
      role: "admin",
    });

    const totalSuperAdmins = await User.countDocuments({
      role: "super_admin",
    });

    const totalServices = await Service.countDocuments();
    const totalBookings = await Booking.countDocuments();
    const totalReviews = await Review.countDocuments();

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

    const revenueBookings = await Booking.find({
      status: {
        $in: ["confirmed", "completed", "payment_done"],
      },
      paymentStatus: "verified",
    }).populate("serviceId", "price");

    const totalRevenue = revenueBookings.reduce((sum, booking) => {
      return sum + (Number(booking.serviceId?.price) || 0);
    }, 0);

    const recentBookings = await Booking.find()
      .populate("customerId", "name email phone")
      .populate({
        path: "serviceId",
        select: "title price category vendorId",
        populate: {
          path: "vendorId",
          select: "name email phone",
        },
      })
      .sort({ createdAt: -1 })
      .limit(5);

    return res.status(200).json({
      totalCustomers,
      totalVendors,
      totalAdmins,
      totalSuperAdmins,
      totalServices,
      totalBookings,
      totalReviews,

      pendingBookings,
      vendorApprovedBookings,
      paymentPendingBookings,
      paymentDoneBookings,
      confirmedBookings,
      completedBookings,

      totalRevenue,
      recentBookings,
    });
  } catch (error) {
    console.error("Admin dashboard error:", error);

    return res.status(500).json({
      message: "Failed to fetch admin dashboard",
      error: error.message,
    });
  }
};

// =====================================================
// GET VENDORS
// =====================================================

const getVendors = async (req, res) => {
  try {
    const vendors = await User.find({
      role: "vendor",
    })
      .select("-password")
      .sort({ createdAt: -1 });

    return res.status(200).json(vendors);
  } catch (error) {
    console.error("Get vendors error:", error);

    return res.status(500).json({
      message: "Failed to fetch vendors",
    });
  }
};

// =====================================================
// GET CUSTOMERS
// =====================================================

const getCustomers = async (req, res) => {
  try {
    const customers = await User.find({
      role: "customer",
    })
      .select("-password")
      .sort({ createdAt: -1 });

    return res.status(200).json(customers);
  } catch (error) {
    console.error("Get customers error:", error);

    return res.status(500).json({
      message: "Failed to fetch customers",
    });
  }
};

// =====================================================
// DELETE USER - SUPER ADMIN ONLY
// =====================================================

const deleteUser = async (req, res) => {
  try {
    const loggedInUser = await User.findById(req.user.id);

    if (!loggedInUser) {
      return res.status(404).json({
        message: "Logged-in user not found",
      });
    }

    if (loggedInUser.role !== "super_admin") {
      return res.status(403).json({
        message: "Only Super Admin can delete users",
      });
    }

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    if (user.role === "super_admin") {
      return res.status(403).json({
        message: "Super Admin cannot be deleted",
      });
    }

    if (user._id.toString() === req.user.id.toString()) {
      return res.status(400).json({
        message: "You cannot delete your own account",
      });
    }

    await User.findByIdAndDelete(user._id);

    return res.status(200).json({
      message: "User deleted successfully",
    });
  } catch (error) {
    console.error("Delete user error:", error);

    return res.status(500).json({
      message: "Failed to delete user",
      error: error.message,
    });
  }
};

// =====================================================
// UPDATE VENDOR STATUS
// =====================================================

const updateVendorStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "approved",
      "rejected",
      "pending",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid vendor status",
      });
    }

    const vendor = await User.findById(req.params.id);

    if (!vendor) {
      return res.status(404).json({
        message: "Vendor not found",
      });
    }

    if (vendor.role !== "vendor") {
      return res.status(400).json({
        message: "Selected user is not a vendor",
      });
    }

    vendor.status = status;
    await vendor.save();

    const safeVendor = await User.findById(vendor._id).select(
      "-password"
    );

    return res.status(200).json({
      message: `Vendor ${status} successfully`,
      vendor: safeVendor,
    });
  } catch (error) {
    console.error("Update vendor status error:", error);

    return res.status(500).json({
      message: "Failed to update vendor status",
      error: error.message,
    });
  }
};

// =====================================================
// GET ALL SERVICES FOR ADMIN
// =====================================================

const getAllServicesForAdmin = async (req, res) => {
  try {
    const services = await Service.find()
      .populate("vendorId", "name email phone status")
      .sort({ createdAt: -1 });

    return res.status(200).json(services);
  } catch (error) {
    console.error("Get admin services error:", error);

    return res.status(500).json({
      message: "Failed to fetch services",
    });
  }
};

// =====================================================
// UPDATE SERVICE BY ADMIN
// =====================================================

const updateServiceByAdmin = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      price,
      image,
    } = req.body;

    const service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({
        message: "Service not found",
      });
    }

    if (title !== undefined) {
      service.title = title;
    }

    if (description !== undefined) {
      service.description = description;
    }

    if (category !== undefined) {
      service.category = category;
    }

    if (price !== undefined) {
      const numericPrice = Number(price);

      if (Number.isNaN(numericPrice) || numericPrice < 0) {
        return res.status(400).json({
          message: "Price must be a valid positive number",
        });
      }

      service.price = numericPrice;
    }

    if (image !== undefined) {
      service.image = image;
    }

    await service.save();

    return res.status(200).json({
      message: "Service updated successfully",
      service,
    });
  } catch (error) {
    console.error("Update service error:", error);

    return res.status(500).json({
      message: "Failed to update service",
      error: error.message,
    });
  }
};

// =====================================================
// DELETE SERVICE - SUPER ADMIN ONLY
// =====================================================

const deleteServiceByAdmin = async (req, res) => {
  try {
    const loggedInUser = await User.findById(req.user.id);

    if (!loggedInUser) {
      return res.status(404).json({
        message: "Logged-in user not found",
      });
    }

    if (loggedInUser.role !== "super_admin") {
      return res.status(403).json({
        message: "Only Super Admin can delete services",
      });
    }

    const service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({
        message: "Service not found",
      });
    }

    await Service.findByIdAndDelete(service._id);

    return res.status(200).json({
      message: "Service deleted successfully",
    });
  } catch (error) {
    console.error("Delete service error:", error);

    return res.status(500).json({
      message: "Failed to delete service",
      error: error.message,
    });
  }
};

// =====================================================
// ADMIN PAYMENTS
// =====================================================

const getAdminPayments = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("customerId", "name email phone")
      .populate({
        path: "serviceId",
        select: "title price vendorId",
        populate: {
          path: "vendorId",
          select: "name email phone",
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

        customerName:
          booking.customerId?.name || "Unknown",

        customerEmail:
          booking.customerId?.email || "",

        customerPhone:
          booking.customerId?.phone || "",

        serviceTitle:
          booking.serviceId?.title || "Unknown",

        vendorName:
          booking.serviceId?.vendorId?.name || "Unknown",

        vendorEmail:
          booking.serviceId?.vendorId?.email || "",

        amount:
          Number(booking.paymentAmount) ||
          Number(booking.serviceId?.price) ||
          0,

        paymentStatus,
        transactionId: booking.transactionId || "",
        paymentMethod: booking.paymentMethod || "",
        createdAt: booking.createdAt,
      };
    });

    return res.status(200).json(payments);
  } catch (error) {
    console.error("Admin payments error:", error);

    return res.status(500).json({
      message: "Failed to fetch admin payments",
      error: error.message,
    });
  }
};

// =====================================================
// ADMIN REVIEWS
// =====================================================

const getAdminReviews = async (req, res) => {
  try {
    const reviews = await Review.find()
      .populate("customerId", "name email")
      .populate("serviceId", "title category")
      .populate("vendorId", "name email")
      .sort({ createdAt: -1 });

    const formattedReviews = reviews.map((review) => ({
      _id: review._id,

      customerName:
        review.customerId?.name || "Unknown",

      customerEmail:
        review.customerId?.email || "",

      serviceTitle:
        review.serviceId?.title || "Unknown",

      serviceCategory:
        review.serviceId?.category || "",

      vendorName:
        review.vendorId?.name || "Unknown",

      vendorEmail:
        review.vendorId?.email || "",

      rating: review.rating,
      comment: review.comment,
      createdAt: review.createdAt,
    }));

    return res.status(200).json(formattedReviews);
  } catch (error) {
    console.error("Admin reviews error:", error);

    return res.status(500).json({
      message: "Failed to fetch admin reviews",
      error: error.message,
    });
  }
};

// =====================================================
// ADMIN REPORTS
// =====================================================

const getAdminReports = async (req, res) => {
  try {
    const {
      filter = "year",
      startDate,
      endDate,
    } = req.query;

    const totalCustomers = await User.countDocuments({
      role: "customer",
    });

    const totalVendors = await User.countDocuments({
      role: "vendor",
    });

    const totalAdmins = await User.countDocuments({
      role: "admin",
    });

    const totalServices = await Service.countDocuments();
    const totalBookings = await Booking.countDocuments();
    const totalReviews = await Review.countDocuments();

    const pendingBookings = await Booking.countDocuments({
      status: "pending",
    });

    const confirmedBookings = await Booking.countDocuments({
      status: "confirmed",
    });

    const completedBookings = await Booking.countDocuments({
      status: "completed",
    });

    const cancelledBookings = await Booking.countDocuments({
      status: {
        $in: [
          "cancelled",
          "admin_rejected",
          "vendor_rejected",
        ],
      },
    });

    const now = new Date();

    const todayStart = new Date(now);
    todayStart.setHours(0, 0, 0, 0);

    const todayEnd = new Date(now);
    todayEnd.setHours(23, 59, 59, 999);

    const monthStart = new Date(
      now.getFullYear(),
      now.getMonth(),
      1
    );

    const monthEnd = new Date(
      now.getFullYear(),
      now.getMonth() + 1,
      0,
      23,
      59,
      59,
      999
    );

    const yearStart = new Date(
      now.getFullYear(),
      0,
      1
    );

    const yearEnd = new Date(
      now.getFullYear(),
      11,
      31,
      23,
      59,
      59,
      999
    );

    const revenueFilter = {
      status: {
        $in: ["confirmed", "completed", "payment_done"],
      },
      paymentStatus: "verified",
    };

    const calculateRevenue = async (extraFilter = {}) => {
      const bookings = await Booking.find({
        ...revenueFilter,
        ...extraFilter,
      }).populate("serviceId", "price");

      return bookings.reduce((sum, booking) => {
        return (
          sum +
          (Number(booking.paymentAmount) ||
            Number(booking.serviceId?.price) ||
            0)
        );
      }, 0);
    };

    const todayRevenue = await calculateRevenue({
      createdAt: {
        $gte: todayStart,
        $lte: todayEnd,
      },
    });

    const monthlyRevenue = await calculateRevenue({
      createdAt: {
        $gte: monthStart,
        $lte: monthEnd,
      },
    });

    const yearlyRevenue = await calculateRevenue({
      createdAt: {
        $gte: yearStart,
        $lte: yearEnd,
      },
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

        if (
          Number.isNaN(customStart.getTime()) ||
          Number.isNaN(customEnd.getTime())
        ) {
          return null;
        }

        if (customStart > customEnd) {
          return null;
        }

        const diffDays = Math.ceil(
          (customEnd - customStart) /
            (1000 * 60 * 60 * 24)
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

    if (!graphRange) {
      return res.status(400).json({
        message: "Invalid custom date range",
      });
    }

    const graphData = [];

    if (graphRange.type === "hour") {
      for (let hour = 0; hour < 24; hour += 1) {
        const start = new Date(graphRange.start);
        start.setHours(hour, 0, 0, 0);

        const end = new Date(graphRange.start);
        end.setHours(hour, 59, 59, 999);

        const revenue = await calculateRevenue({
          createdAt: {
            $gte: start,
            $lte: end,
          },
        });

        graphData.push({
          label: `${hour}:00`,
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
          createdAt: {
            $gte: start,
            $lte: end,
          },
        });

        graphData.push({
          label: `${start.getDate()}/${
            start.getMonth() + 1
          }`,
          revenue,
        });

        current.setDate(current.getDate() + 1);
      }
    }

    if (graphRange.type === "month") {
      for (let month = 0; month < 12; month += 1) {
        const start = new Date(
          now.getFullYear(),
          month,
          1
        );

        const end = new Date(
          now.getFullYear(),
          month + 1,
          0,
          23,
          59,
          59,
          999
        );

        const revenue = await calculateRevenue({
          createdAt: {
            $gte: start,
            $lte: end,
          },
        });

        graphData.push({
          label: start.toLocaleString("default", {
            month: "short",
          }),
          revenue,
        });
      }
    }

    return res.status(200).json({
      totalCustomers,
      totalVendors,
      totalAdmins,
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
    console.error("Admin reports error:", error);

    return res.status(500).json({
      message: "Failed to fetch admin reports",
      error: error.message,
    });
  }
};

// =====================================================
// GET ADMIN OR SUPER ADMIN PROFILE
// =====================================================

const getAdminProfile = async (req, res) => {
  try {
    const admin = await User.findById(req.user.id).select(
      "-password"
    );

    if (!admin) {
      return res.status(404).json({
        message: "Admin not found",
      });
    }

    if (
      admin.role !== "admin" &&
      admin.role !== "super_admin"
    ) {
      return res.status(403).json({
        message: "Admin access only",
      });
    }

    return res.status(200).json(admin);
  } catch (error) {
    console.error("Get admin profile error:", error);

    return res.status(500).json({
      message: "Failed to fetch admin profile",
      error: error.message,
    });
  }
};

// =====================================================
// UPDATE ADMIN PROFILE
// =====================================================

const updateAdminProfile = async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    const admin = await User.findById(req.user.id);

    if (!admin) {
      return res.status(404).json({
        message: "Admin not found",
      });
    }

    if (
      admin.role !== "admin" &&
      admin.role !== "super_admin"
    ) {
      return res.status(403).json({
        message: "Admin access only",
      });
    }

    if (email) {
      const emailExists = await User.findOne({
        email: email.trim().toLowerCase(),
        _id: {
          $ne: admin._id,
        },
      });

      if (emailExists) {
        return res.status(400).json({
          message: "Email already registered",
        });
      }

      admin.email = email.trim().toLowerCase();
    }

    if (phone) {
      const phoneExists = await User.findOne({
        phone: phone.trim(),
        _id: {
          $ne: admin._id,
        },
      });

      if (phoneExists) {
        return res.status(400).json({
          message: "Phone number already registered",
        });
      }

      admin.phone = phone.trim();
    }

    if (name) {
      admin.name = name.trim();
    }

    await admin.save();

    const updatedAdmin = await User.findById(
      admin._id
    ).select("-password");

    return res.status(200).json({
      message: "Profile updated successfully",
      admin: updatedAdmin,
    });
  } catch (error) {
    console.error("Update admin profile error:", error);

    return res.status(500).json({
      message: "Failed to update admin profile",
      error: error.message,
    });
  }
};

// =====================================================
// CHANGE ADMIN PASSWORD
// =====================================================

const changePassword = async (req, res) => {
  try {
    const {
      currentPassword,
      newPassword,
      confirmPassword,
    } = req.body;

    if (
      !currentPassword ||
      !newPassword ||
      !confirmPassword
    ) {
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

    if (
      admin.role !== "admin" &&
      admin.role !== "super_admin"
    ) {
      return res.status(403).json({
        message: "Admin access only",
      });
    }

    const isMatch = await bcrypt.compare(
      currentPassword,
      admin.password
    );

    if (!isMatch) {
      return res.status(400).json({
        message: "Current password is incorrect",
      });
    }

    admin.password = await bcrypt.hash(newPassword, 10);
    await admin.save();

    return res.status(200).json({
      message: "Password changed successfully",
    });
  } catch (error) {
    console.error("Change password error:", error);

    return res.status(500).json({
      message: "Failed to change password",
      error: error.message,
    });
  }
};

// =====================================================
// GET NORMAL ADMINS - SUPER ADMIN ONLY
// =====================================================

const getAdmins = async (req, res) => {
  try {
    const admins = await User.find({
      role: "admin",
    })
      .select("-password")
      .sort({ createdAt: -1 });

    return res.status(200).json(admins);
  } catch (error) {
    console.error("Get admins error:", error);

    return res.status(500).json({
      message: "Failed to fetch admins",
      error: error.message,
    });
  }
};

// =====================================================
// CREATE NORMAL ADMIN - SUPER ADMIN ONLY
// =====================================================

const createAdmin = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      password,
    } = req.body;

    if (!name || !email || !phone || !password) {
      return res.status(400).json({
        message:
          "Name, email, phone and password are required",
      });
    }

    const normalizedEmail = email
      .trim()
      .toLowerCase();

    const normalizedPhone = phone.trim();

    if (!/^[0-9]{10}$/.test(normalizedPhone)) {
      return res.status(400).json({
        message:
          "Phone number must be exactly 10 digits",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message:
          "Password must contain at least 6 characters",
      });
    }

    const emailExists = await User.findOne({
      email: normalizedEmail,
    });

    if (emailExists) {
      return res.status(400).json({
        message: "Email already registered",
      });
    }

    const phoneExists = await User.findOne({
      phone: normalizedPhone,
    });

    if (phoneExists) {
      return res.status(400).json({
        message: "Phone number already registered",
      });
    }

    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    const admin = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      phone: normalizedPhone,
      password: hashedPassword,
      role: "admin",
      status: "approved",
      isPhoneVerified: true,
    });

    const safeAdmin = await User.findById(
      admin._id
    ).select("-password");

    return res.status(201).json({
      message: "Admin created successfully",
      admin: safeAdmin,
    });
  } catch (error) {
    console.error("Create admin error:", error);

    return res.status(500).json({
      message: "Failed to create admin",
      error: error.message,
    });
  }
};

// =====================================================
// UPDATE NORMAL ADMIN - SUPER ADMIN ONLY
// =====================================================

const updateAdmin = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    const admin = await User.findById(req.params.id);

    if (!admin) {
      return res.status(404).json({
        message: "Admin not found",
      });
    }

    if (admin.role !== "admin") {
      return res.status(400).json({
        message: "Only normal admins can be updated",
      });
    }

    if (name !== undefined) {
      admin.name = name.trim();
    }

    if (email !== undefined) {
      const normalizedEmail = email
        .trim()
        .toLowerCase();

      const emailExists = await User.findOne({
        email: normalizedEmail,
        _id: {
          $ne: admin._id,
        },
      });

      if (emailExists) {
        return res.status(400).json({
          message: "Email already registered",
        });
      }

      admin.email = normalizedEmail;
    }

    if (phone !== undefined) {
      const normalizedPhone = phone.trim();

      if (!/^[0-9]{10}$/.test(normalizedPhone)) {
        return res.status(400).json({
          message:
            "Phone number must be exactly 10 digits",
        });
      }

      const phoneExists = await User.findOne({
        phone: normalizedPhone,
        _id: {
          $ne: admin._id,
        },
      });

      if (phoneExists) {
        return res.status(400).json({
          message:
            "Phone number already registered",
        });
      }

      admin.phone = normalizedPhone;
    }

    if (password) {
      if (password.length < 6) {
        return res.status(400).json({
          message:
            "Password must contain at least 6 characters",
        });
      }

      admin.password = await bcrypt.hash(
        password,
        10
      );
    }

    await admin.save();

    const updatedAdmin = await User.findById(
      admin._id
    ).select("-password");

    return res.status(200).json({
      message: "Admin updated successfully",
      admin: updatedAdmin,
    });
  } catch (error) {
    console.error("Update admin error:", error);

    return res.status(500).json({
      message: "Failed to update admin",
      error: error.message,
    });
  }
};

// =====================================================
// DELETE NORMAL ADMIN - SUPER ADMIN ONLY
// =====================================================

const deleteAdmin = async (req, res) => {
  try {
    const admin = await User.findById(req.params.id);

    if (!admin) {
      return res.status(404).json({
        message: "Admin not found",
      });
    }

    if (admin.role !== "admin") {
      return res.status(400).json({
        message: "Only normal admins can be deleted",
      });
    }

    await User.findByIdAndDelete(admin._id);

    return res.status(200).json({
      message: "Admin deleted successfully",
    });
  } catch (error) {
    console.error("Delete admin error:", error);

    return res.status(500).json({
      message: "Failed to delete admin",
      error: error.message,
    });
  }
};

// =====================================================
// EXPORTS
// =====================================================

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

  getAdmins,
  createAdmin,
  updateAdmin,
  deleteAdmin,
};