const express = require("express");

const {
  createService,
  getServices,
  getServiceById,
} = require("../controllers/serviceController");

const router = express.Router();

router.post("/", createService);

router.get("/", getServices);

router.get("/:id", getServiceById);

module.exports = router;