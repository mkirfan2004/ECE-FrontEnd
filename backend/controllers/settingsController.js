const Settings = require("../models/Settings");

// GET SETTINGS
const getSettings = async (req, res) => {
  try {
    let settings = await Settings.findOne();

    if (!settings) {
      settings = await Settings.create({});
    }

    res.status(200).json(settings);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch settings",
      error: error.message,
    });
  }
};

// UPDATE PAYMENT SETTINGS
const updatePaymentSettings = async (req, res) => {
  try {
    const { upiId, commission, currency } = req.body;

    let settings = await Settings.findOne();

    if (!settings) {
      settings = await Settings.create({});
    }

    settings.payment.upiId = upiId;
    settings.payment.commission = commission;
    settings.payment.currency = currency;

    await settings.save();

    res.status(200).json({
      message: "Payment settings updated successfully",
      payment: settings.payment,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update payment settings",
      error: error.message,
    });
  }
};

// UPDATE PLATFORM SETTINGS
const updatePlatformSettings = async (req, res) => {
  try {
    const {
      websiteName,
      supportEmail,
      supportPhone,
      companyAddress,
    } = req.body;

    let settings = await Settings.findOne();

    if (!settings) {
      settings = await Settings.create({});
    }

    settings.platform.websiteName = websiteName;
    settings.platform.supportEmail = supportEmail;
    settings.platform.supportPhone = supportPhone;
    settings.platform.companyAddress = companyAddress;

    await settings.save();

    res.status(200).json({
      message: "Platform settings updated successfully",
      platform: settings.platform,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update platform settings",
      error: error.message,
    });
  }
};


// UPDATE NOTIFICATION SETTINGS
const updateNotificationSettings = async (req, res) => {
  try {
    const {
      bookingRequests,
      vendorApproval,
      customerPayment,
      paymentVerification,
      reviews,
    } = req.body;

    let settings = await Settings.findOne();

    if (!settings) {
      settings = await Settings.create({});
    }

    settings.notifications.bookingRequests = bookingRequests;
    settings.notifications.vendorApproval = vendorApproval;
    settings.notifications.customerPayment = customerPayment;
    settings.notifications.paymentVerification = paymentVerification;
    settings.notifications.reviews = reviews;

    await settings.save();

    res.status(200).json({
      message: "Notification settings updated successfully",
      notifications: settings.notifications,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update notification settings",
      error: error.message,
    });
  }
};


module.exports = {
  getSettings,
  updatePaymentSettings,
  updatePlatformSettings,
  updateNotificationSettings,
};