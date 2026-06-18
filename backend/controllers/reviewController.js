const Review = require("../models/Review");
const Booking = require("../models/Booking");
const Service = require("../models/Service");

const createReview = async (req, res) => {
  try {
    const { bookingId, rating, comment } = req.body;

    if (!bookingId) {
      return res.status(400).json({ message: "bookingId is required" });
    }

    const booking = await Booking.findById(bookingId);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    const service = await Service.findById(booking.serviceId);

    if (!service) {
      return res.status(404).json({ message: "Service not found in database" });
    }

    const alreadyReviewed = await Review.findOne({
  bookingId: booking._id,
  customerId: req.user.id,
});

if (alreadyReviewed) {
  return res.status(400).json({
    message: "You already reviewed this booking",
  });
}

    const review = await Review.create({
      customerId: req.user.id,
      vendorId: service.vendorId,
      serviceId: service._id,
      bookingId: booking._id,
      rating: Number(rating),
      comment,
    });

    res.status(201).json(review);
  } catch (error) {
    console.log("CREATE REVIEW ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

const getVendorReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ vendorId: req.user.id })
      .populate("customerId", "name email")
      .populate("serviceId", "title category")
      .sort({ createdAt: -1 });

    res.status(200).json(reviews);
  } catch (error) {
    console.log("GET VENDOR REVIEWS ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};



module.exports = {
  createReview,
  getVendorReviews,
};