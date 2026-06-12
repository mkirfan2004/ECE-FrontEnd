const Service = require("../models/Service");

// Add Service
const createService = async (req, res) => {
  try {
    const service = await Service.create(req.body);

    res.status(201).json(service);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get All Services
const getServices = async (req, res) => {
  try {
    const services = await Service.find()
      .populate("vendorId", "name email");

    res.json(services);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Single Service
const getServiceById = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);

    res.json(service);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createService,
  getServices,
  getServiceById,
};