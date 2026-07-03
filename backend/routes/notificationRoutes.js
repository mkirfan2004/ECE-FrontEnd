const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  getNotifications,
  getAllNotifications,
  markAllAsRead,
  clearAllNotifications,
  deleteNotification,
} = require("../controllers/notificationController");

// Bell notifications only
router.get("/", protect, getNotifications);

// Manage page - all messages
router.get("/all", protect, getAllNotifications);

// Mark all as read
router.put("/mark-all-read", protect, markAllAsRead);

// Clear bell only, not delete
router.put("/clear-all", protect, clearAllNotifications);

// Permanent delete one notification
router.delete("/:id", protect, deleteNotification);

module.exports = router;