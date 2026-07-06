const mongoose = require("mongoose");

const settingsSchema = new mongoose.Schema(
  {
    payment: {
      upiId: {
        type: String,
        default: "eventece@okaxis",
      },
      commission: {
        type: Number,
        default: 10,
      },
      currency: {
        type: String,
        default: "INR ₹",
      },
    },

    notifications: {
      bookingRequests: {
        type: Boolean,
        default: true,
      },
      vendorApproval: {
        type: Boolean,
        default: true,
      },
      customerPayment: {
        type: Boolean,
        default: true,
      },
      paymentVerification: {
        type: Boolean,
        default: true,
      },
      reviews: {
        type: Boolean,
        default: true,
      },
    },

    platform: {
      websiteName: {
        type: String,
        default: "Event ECE",
      },
      supportEmail: {
        type: String,
        default: "",
      },
      supportPhone: {
        type: String,
        default: "",
      },
      companyAddress: {
        type: String,
        default: "",
      },
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Settings", settingsSchema);