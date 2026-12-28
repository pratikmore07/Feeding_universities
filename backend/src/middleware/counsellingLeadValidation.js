const {
  getTrackingFields,
  validateTrackingFields,
} = require("./tracking");
const { validateContactFields } = require("./contactValidation");

function clean(value) {
  if (value === undefined || value === null) {
    return "";
  }

  return String(value).trim();
}

function validateCounsellingLead(req, res, next) {
  const body = req.body || {};
  const lead = {
    ...getTrackingFields(body),
    name: clean(body.name),
    mobileNumber: clean(body.mobileNumber || body.mobile),
    email: clean(body.email).toLowerCase(),
    city: clean(body.city),
    state: clean(body.state),
    highestQualification: clean(body.highestQualification),
    interestedProgram: clean(body.interestedProgram),
    preferredUniversity: clean(body.preferredUniversity),
    budget: clean(body.budget),
    preferredCallTime: clean(body.preferredCallTime),
    message: clean(body.message),
  };
  const errors = {};

  if (!lead.name) errors.name = "Full name is required";
  validateContactFields(lead, errors, { emailRequired: true });
  if (!lead.interestedProgram) {
    errors.interestedProgram = "Interested program is required";
  }

  const maxLengths = {
    name: 200,
    mobileNumber: 20,
    email: 254,
    interestedProgram: 200,
    preferredUniversity: 200,
    highestQualification: 200,
    city: 100,
    state: 100,
    budget: 100,
    preferredCallTime: 100,
    message: 3000,
  };

  for (const [field, maxLength] of Object.entries(maxLengths)) {
    if (lead[field].length > maxLength) {
      errors[field] = `${field} must be ${maxLength} characters or fewer`;
    }
  }

  validateTrackingFields(lead, errors);

  if (Object.keys(errors).length > 0) {
    return res.status(422).json({
      success: false,
      message: "Please correct the counselling form fields",
      errors,
    });
  }

  req.counsellingLead = lead;
  next();
}

module.exports = { validateCounsellingLead };
