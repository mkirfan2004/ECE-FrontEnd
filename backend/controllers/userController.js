const User = require("../models/User");
const bcrypt = require("bcryptjs");

let phoneOtpStore = {};

const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.json(user);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const sendPhoneOtp = async (req, res) => {
  try {
    const { phone } = req.body;

    if (!phone || phone.length !== 10) {
      return res.status(400).json({
        message: "Phone number must be 10 digits",
      });
    }

    const existingPhone = await User.findOne({
      phone,
      _id: { $ne: req.user.id },
    });

    if (existingPhone) {
      return res.status(400).json({
        message: "Phone number already exists",
      });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    phoneOtpStore[req.user.id] = {
      phone,
      otp,
      expiresAt: Date.now() + 5 * 60 * 1000,
      verified: false,
    };

    console.log("Phone Update OTP:", otp);

    res.json({
      message: "OTP sent successfully",
      otp, // remove later when using real SMS
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to send OTP",
    });
  }
};

const verifyPhoneOtp = async (req, res) => {
  try {
    const { otp } = req.body;

    const record = phoneOtpStore[req.user.id];

    if (!record) {
      return res.status(400).json({
        message: "OTP not found",
      });
    }

    if (record.expiresAt < Date.now()) {
      delete phoneOtpStore[req.user.id];

      return res.status(400).json({
        message: "OTP expired",
      });
    }

    if (record.otp !== otp) {
      return res.status(400).json({
        message: "Invalid OTP",
      });
    }

    phoneOtpStore[req.user.id].verified = true;

    res.json({
      message: "Phone verified successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "OTP verification failed",
    });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    const currentUser = await User.findById(req.user.id);

    const existingEmail = await User.findOne({
      email,
      _id: { $ne: req.user.id },
    });

    if (existingEmail) {
      return res.status(400).json({
        message: "Email already exists",
      });
    }

    if (phone) {
      const existingPhone = await User.findOne({
        phone,
        _id: { $ne: req.user.id },
      });

      if (existingPhone) {
        return res.status(400).json({
          message: "Phone number already exists",
        });
      }
    }

    if (phone && phone !== currentUser.phone) {
      const record = phoneOtpStore[req.user.id];

      if (!record || record.phone !== phone || !record.verified) {
        return res.status(400).json({
          message: "Please verify phone number with OTP",
        });
      }
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name, email, phone },
      { returnDocument: "after" }
    ).select("-password");

    delete phoneOtpStore[req.user.id];

    res.json(user);
  } catch (error) {
    res.status(500).json({
      message: "Profile update failed",
    });
  }
};



const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword, confirmPassword } = req.body;

    if (!currentPassword || !newPassword || !confirmPassword) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters",
      });
    }

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Current password is incorrect" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await User.findByIdAndUpdate(
      req.user.id,
      { password: hashedPassword },
      { runValidators: false }
    );

    res.json({ message: "Password changed successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


module.exports = {
  getProfile,
  updateProfile,
  sendPhoneOtp,
  verifyPhoneOtp,
  getProfile,
  changePassword,
};