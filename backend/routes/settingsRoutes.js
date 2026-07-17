const express = require("express");
const router = express.Router();

const {
  getSettings,
  updatePaymentSettings,
  updatePlatformSettings,
  updateNotificationSettings,
} = require("../controllers/settingsController");

const { protect } = require("../middleware/authMiddleware");

// GET SETTINGS
router.get("/", getSettings);
// UPDATE PAYMENT SETTINGS
router.put("/payment", protect, updatePaymentSettings);

// UPDATE PLATFORM SETTINGS
router.put("/platform", protect, updatePlatformSettings);

// UPDATE NOTIFICATION SETTINGS
router.put("/notifications", protect, updateNotificationSettings);

module.exports = router;