const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const Notification = require("../models/Notification");

// GET USER NOTIFICATIONS
router.get("/", protect, async (req, res) => {
  const notifications = await Notification.find({
    userId: req.user.id,
  }).sort({ createdAt: -1 });

  res.json(notifications);
});

// MARK AS READ
router.put("/:id", protect, async (req, res) => {
  const notif = await Notification.findByIdAndUpdate(
    req.params.id,
    { isRead: true },
    { returnDocument: "after" }
  );

  res.json(notif);
});
router.put("/mark-all-read", protect, async (req, res) => {
  try {
    await Notification.updateMany(
      { userId: req.user.id },
      { $set: { isRead: true } }
    );

    res.json({ message: "All notifications marked as read" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
module.exports = router;