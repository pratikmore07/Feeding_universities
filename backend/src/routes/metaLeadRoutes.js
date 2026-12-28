const express = require("express");
const {
  createMetaLead,
} = require("../controllers/metaLeadController");
const {
  validateMetaLead,
} = require("../middleware/metaLeadValidation");
const {
  preventDuplicateLead,
} = require("../middleware/preventDuplicateLead");

const router = express.Router();

router.post("/", validateMetaLead, preventDuplicateLead, createMetaLead);

module.exports = router;