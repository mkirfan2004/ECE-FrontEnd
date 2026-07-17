const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    serviceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Service",
      required: true,
    },

    eventDate: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: [
        "pending",
        "vendor_approved",
        "vendor_rejected",
        "payment_pending",
        "payment_done",
        "confirmed",
        "admin_rejected",
        "completed",
        "cancelled",
      ],
      default: "pending",
    },

    vendorDecisionAt: {
      type: Date,
      default: null,
    },

    adminDecisionAt: {
      type: Date,
      default: null,
    },

    paymentStatus: {
      type: String,
      enum: ["not_required", "pending", "paid", "verified", "failed"],
      default: "not_required",
    },

    paymentMethod: {
      type: String,
      default: "GPay / UPI",
    },

   
   paymentAmount: {
  type: Number,
  default: 0,
},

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

transactionId: {
  type: String,
  default: "",
},
  

 
    paymentScreenshot: {
      type: String,
      default: "",
    },

    paymentRequestedAt: {
      type: Date,
      default: null,
    },

    paymentVerifiedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Booking", bookingSchema);