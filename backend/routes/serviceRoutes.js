const express = require("express");

const {
  createService,
  getServices,
  getServiceById,
  getMyServices,
    deleteService,
    updateService,
} = require("../controllers/serviceController");

const router = express.Router();

router.post("/", createService);

router.get("/", getServices);

router.get("/my-services/:vendorId", getMyServices);

router.get("/:id", getServiceById);
router.delete("/:id", deleteService);
router.put("/:id", updateService);

module.exports = router;