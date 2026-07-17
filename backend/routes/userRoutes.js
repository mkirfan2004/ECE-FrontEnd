const express = require("express");
const { protect } = require("../middleware/authMiddleware");

const {
  getProfile,
  updateProfile,
  sendPhoneOtp,
  verifyPhoneOtp,
    changePassword,

} = require("../controllers/userController");

const router = express.Router();

router.get("/profile", protect, getProfile);

router.put("/profile", protect, updateProfile);

// Phone Update OTP
router.post("/send-phone-otp", protect, sendPhoneOtp);
router.post("/verify-phone-otp", protect, verifyPhoneOtp);



router.put("/change-password", protect, changePassword);

module.exports = router;