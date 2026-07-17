const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const sendEmail = require("../utils/sendEmail");


const otpStore = {};

// SEND REGISTER OTP
const sendRegisterOtp = async (req, res) => {
  try {
    const { name, email, phone, password, role } = req.body;

    if (!name || !email || !phone || !password) {
      return res.status(400).json({
        message: "Name, email, phone and password are required",
      });
    }

    const existingEmail = await User.findOne({ email });

    if (existingEmail) {
      return res.status(400).json({
        message: "Email already registered",
      });
    }

    const existingPhone = await User.findOne({ phone });

    if (existingPhone) {
      return res.status(400).json({
        message: "Phone number already registered",
      });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    otpStore[phone] = {
      otp,
      name,
      email,
      phone,
      password,
      role: role || "customer",
      expiresAt: Date.now() + 5 * 60 * 1000,
      verified: false,
    };

  await sendEmail(
  email,
  "Event Ease",
  `Dear user OTP is ${otp}. It is valid for 5 minutes.`
);

res.json({
  message: "OTP sent to your email successfully",
}); 
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// VERIFY REGISTER OTP + CREATE USER
const verifyRegisterOtp = async (req, res) => {
  try {
    const { phone, otp } = req.body;

    const savedOtp = otpStore[phone];

    if (!savedOtp) {
      return res.status(400).json({
        message: "OTP not found. Please request again.",
      });
    }

    if (Date.now() > savedOtp.expiresAt) {
      delete otpStore[phone];

      return res.status(400).json({
        message: "OTP expired. Please request again.",
      });
    }

    if (savedOtp.otp !== otp) {
      return res.status(400).json({
        message: "Invalid OTP",
      });
    }

    const existingEmail = await User.findOne({
      email: savedOtp.email,
    });

    if (existingEmail) {
      delete otpStore[phone];

      return res.status(400).json({
        message: "Email already registered",
      });
    }

    const existingPhone = await User.findOne({
      phone: savedOtp.phone,
    });

    if (existingPhone) {
      delete otpStore[phone];

      return res.status(400).json({
        message: "Phone number already registered",
      });
    }

    const hashedPassword = await bcrypt.hash(savedOtp.password, 10);

    const user = await User.create({
      name: savedOtp.name,
      email: savedOtp.email,
      phone: savedOtp.phone,
      password: hashedPassword,
      role: savedOtp.role,
      isPhoneVerified: true,
    });

    delete otpStore[phone];

  res.status(201).json({
  message: "Account created successfully",
  user: {
    _id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role,
    status: user.status,
    isPhoneVerified: user.isPhoneVerified,
  },
});
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// OLD REGISTER - optional backup
const register = async (req, res) => {
  return res.status(400).json({
    message: "Please verify phone OTP before registration",
  });
};

// LOGIN
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }
if (user.role === "vendor" && user.status !== "approved") {
  return res.status(403).json({
    message: "Your vendor account is waiting for admin approval",
  });
}
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

   res.status(200).json({
  message: "Login successful",
  token,
  user: {
    _id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role,
    status: user.status,
    isPhoneVerified: user.isPhoneVerified,
  },
});
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// SEND FORGOT PASSWORD OTP
const sendForgotPasswordOtp = async (req, res) => {
  try {
    const { phone } = req.body;

    if (!phone) {
      return res.status(400).json({
        message: "Phone number is required",
      });
    }

    const user = await User.findOne({ phone });

    if (!user) {
      return res.status(404).json({
        message: "Phone number not registered",
      });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    otpStore[phone] = {
      otp,
      expiresAt: Date.now() + 5 * 60 * 1000,
      verified: false,
      type: "forgot-password",
    };

 await sendEmail(
  user.email,
  "Event ECE Password Reset OTP",
  `Your Event ECE password reset OTP is ${otp}. It is valid for 5 minutes.`
);

res.json({
  message: "OTP sent to your registered email successfully",
});


  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// VERIFY FORGOT PASSWORD OTP
const verifyForgotPasswordOtp = async (req, res) => {
  try {
    const { phone, otp } = req.body;

    const savedOtp = otpStore[phone];

    if (!savedOtp) {
      return res.status(400).json({
        message: "OTP not found. Please request again.",
      });
    }

    if (Date.now() > savedOtp.expiresAt) {
      delete otpStore[phone];

      return res.status(400).json({
        message: "OTP expired. Please request again.",
      });
    }

    if (savedOtp.otp !== otp) {
      return res.status(400).json({
        message: "Invalid OTP",
      });
    }

    otpStore[phone].verified = true;

    res.json({
      message: "OTP verified successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// RESET PASSWORD
const resetPassword = async (req, res) => {
  try {
    const { phone, newPassword } = req.body;

    const savedOtp = otpStore[phone];

    if (!savedOtp || !savedOtp.verified) {
      return res.status(400).json({
        message: "OTP verification required",
      });
    }

    const user = await User.findOne({ phone });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

  const hashedPassword = await bcrypt.hash(newPassword, 10);

await User.findByIdAndUpdate(
  user._id,
  { password: hashedPassword },
  { runValidators: false }
);

    delete otpStore[phone];

    res.json({
      message: "Password reset successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  register,
  login,
  sendRegisterOtp,
  verifyRegisterOtp,
  sendForgotPasswordOtp,
  verifyForgotPasswordOtp,
  resetPassword,
};