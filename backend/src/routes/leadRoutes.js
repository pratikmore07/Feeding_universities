const express = require("express");
const { createLead } = require("../controllers/leadController");
const { preventDuplicateLead } = require("../middleware/preventDuplicateLead");
const { validateLead } = require("../middleware/validation");

const router = express.Router();

router.post("/", validateLead, preventDuplicateLead, createLead);

module.exports = router;