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

const getVendors = async (req, res) => {
  try {
    const vendors = await User.find({ role: "vendor" }).select("-password");
    res.json(vendors);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch vendors" });
  }
};

const getCustomers = async (req, res) => {
  try {
    const customers = await User.find({ role: "customer" }).select("-password");
    res.json(customers);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch customers" });
  }
};

const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.role === "admin") {
      return res.status(403).json({ message: "Cannot delete admin user" });
    }

    await User.findByIdAndDelete(req.params.id);

    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete user" });
  }
};

const updateVendorStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["approved", "rejected", "pending"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const vendor = await User.findById(req.params.id);

    if (!vendor) {
      return res.status(404).json({ message: "Vendor not found" });
    }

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

const updateServiceByAdmin = async (req, res) => {
  try {
    const { title, description, category, price, image } = req.body;

    const service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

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

const deleteServiceByAdmin = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    await Service.findByIdAndDelete(req.params.id);

    res.json({ message: "Service deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete service" });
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
};