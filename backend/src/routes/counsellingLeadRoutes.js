const express = require("express");
const {
  createCounsellingLead,
} = require("../controllers/counsellingLeadController");
const {
  validateCounsellingLead,
} = require("../middleware/counsellingLeadValidation");
const {
  preventDuplicateLead,
} = require("../middleware/preventDuplicateLead");

const router = express.Router();

router.post(
  "/",
  validateCounsellingLead,
  preventDuplicateLead,
  createCounsellingLead,
);

module.exports = router;
