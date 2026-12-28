const express = require("express");
const {
  createBrochureLead,
} = require("../controllers/brochureController");
const {
  validateBrochureLead,
} = require("../middleware/brochureValidation");
const {
  preventDuplicateLead,
} = require("../middleware/preventDuplicateLead");

const router = express.Router();

router.post("/", validateBrochureLead, preventDuplicateLead, createBrochureLead);

module.exports = router;