const express = require("express");

const {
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
} = require("../controllers/adminController");

const {
  protect,
  adminOnly,
  superAdminOnly,
} = require("../middleware/authMiddleware");

const router = express.Router();

// ===============================
// DASHBOARD
// ===============================

router.get(
  "/dashboard",
  protect,
  adminOnly,
  getAdminDashboardStats
);

// ===============================
// MANAGE ADMINS - SUPER ADMIN ONLY
// ===============================

router.get(
  "/admins",
  protect,
  superAdminOnly,
  getAdmins
);

router.post(
  "/admins",
  protect,
  superAdminOnly,
  createAdmin
);

router.put(
  "/admins/:id",
  protect,
  superAdminOnly,
  updateAdmin
);

router.delete(
  "/admins/:id",
  protect,
  superAdminOnly,
  deleteAdmin
);

// ===============================
// VENDORS
// ===============================

router.get(
  "/vendors",
  protect,
  adminOnly,
  getVendors
);

router.put(
  "/vendors/:id/status",
  protect,
  adminOnly,
  updateVendorStatus
);

// ===============================
// CUSTOMERS
// ===============================

router.get(
  "/customers",
  protect,
  adminOnly,
  getCustomers
);

// Only super admin can delete users
router.delete(
  "/users/:id",
  protect,
  superAdminOnly,
  deleteUser
);

// ===============================
// SERVICES
// ===============================

router.get(
  "/services",
  protect,
  adminOnly,
  getAllServicesForAdmin
);

router.put(
  "/services/:id",
  protect,
  adminOnly,
  updateServiceByAdmin
);

// Only super admin can delete services
router.delete(
  "/services/:id",
  protect,
  superAdminOnly,
  deleteServiceByAdmin
);

// ===============================
// PAYMENTS
// ===============================

router.get(
  "/payments",
  protect,
  adminOnly,
  getAdminPayments
);

// ===============================
// REVIEWS
// ===============================

router.get(
  "/reviews",
  protect,
  adminOnly,
  getAdminReviews
);

// ===============================
// REPORTS
// ===============================

router.get(
  "/reports",
  protect,
  adminOnly,
  getAdminReports
);

// ===============================
// PROFILE
// ===============================

router.get(
  "/profile",
  protect,
  adminOnly,
  getAdminProfile
);

router.put(
  "/profile",
  protect,
  adminOnly,
  updateAdminProfile
);

router.put(
  "/change-password",
  protect,
  adminOnly,
  changePassword
);

module.exports = router;