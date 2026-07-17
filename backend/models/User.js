const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
      lowercase: true,
    },

    phone: {
      type: String,
      required: [true, "Phone number is required"],
      unique: true,
      trim: true,
      match: [
        /^[0-9]{10}$/,
        "Phone number must be exactly 10 digits",
      ],
    },

    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
    },

    role: {
      type: String,
      enum: [
        "super_admin",
        "admin",
        "vendor",
        "customer",
      ],
      default: "customer",
    },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: function () {
        return this.role === "vendor"
          ? "pending"
          : "approved";
      },
    },

    isPhoneVerified: {
      type: Boolean,
      default: false,
    },

    notificationSettings: {
      bookingUpdates: {
        type: Boolean,
        default: true,
      },

      vendorApproval: {
        type: Boolean,
        default: true,
      },

      paymentUpdates: {
        type: Boolean,
        default: true,
      },

      bookingConfirmation: {
        type: Boolean,
        default: true,
      },

      reviewReminder: {
        type: Boolean,
        default: true,
      },
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);