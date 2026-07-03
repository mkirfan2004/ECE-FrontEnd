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
getAdminPayments, getAdminReviews,  getAdminReports,
 getAdminProfile,
  updateAdminProfile,  changePassword,


} = require("../controllers/adminController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/dashboard", protect, getAdminDashboardStats);

router.get("/vendors", protect, getVendors);

router.get("/customers", protect, getCustomers);

router.delete("/users/:id", protect, deleteUser);

router.put("/vendors/:id/status", protect, updateVendorStatus);
router.get("/services", protect, getAllServicesForAdmin);
router.put("/services/:id", protect, updateServiceByAdmin);
router.delete("/services/:id", protect, deleteServiceByAdmin);
router.get("/payments", protect, getAdminPayments);
router.get("/reviews", protect, getAdminReviews);
router.get("/reports", protect, getAdminReports);


router.get("/profile", protect, getAdminProfile);
router.put("/profile", protect, updateAdminProfile);
router.put("/change-password", protect, changePassword);



module.exports = router;