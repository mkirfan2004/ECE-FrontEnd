const express = require("express");
const { getAdminDashboardStats } = require("../controllers/adminController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/dashboard", protect, getAdminDashboardStats);

module.exports = router;