const express = require("express");

const {
  register,
  login,

  // Register OTP
  sendRegisterOtp,
  verifyRegisterOtp,

  // Forgot Password
  sendForgotPasswordOtp,
  verifyForgotPasswordOtp,
  resetPassword,
} = require("../controllers/authController");

const router = express.Router();

// LOGIN
router.post("/login", login);

// REGISTER OTP FLOW
router.post("/register/send-otp", sendRegisterOtp);

router.post(
  "/register/verify-otp",
  verifyRegisterOtp
);

// Optional backup route
router.post("/register", register);

// FORGOT PASSWORD
router.post(
  "/forgot-password/send-otp",
  sendForgotPasswordOtp
);

router.post(
  "/forgot-password/verify-otp",
  verifyForgotPasswordOtp
);

router.post(
  "/forgot-password/reset",
  resetPassword
);

module.exports = router;