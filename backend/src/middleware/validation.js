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

function validateLead(req, res, next) {
  const body = req.body || {};

  const lead = {
    ...getTrackingFields(body),
    name: clean(body.name),
    mobileNumber: clean(body.mobileNumber || body.mobile),
    email: clean(body.email).toLowerCase(),
    city: clean(body.city),
    state: clean(body.state),
    interestedProgram: clean(body.interestedProgram),
    highestQualification: clean(body.highestQualification),
    preferredUniversity: clean(body.preferredUniversity),
    budget: clean(body.budget),
    message: clean(body.message),
    formName: clean(body.formName) || "Admission Enquiry",
    ctaAction: clean(body.ctaAction) || "Form Submit",
    ctaLabel: clean(body.ctaLabel) || "Submit Enquiry",
  };

  const errors = {};

  if (!lead.name) {
    errors.name = "Name is required";
  }

  validateContactFields(lead, errors, { emailRequired: true });

  if (!lead.interestedProgram) {
    errors.interestedProgram = "Interested program is required";
  }


  const maxLengths = {
    name: 200,
    mobileNumber: 20,
    email: 254,
    interestedProgram: 200,
    highestQualification: 200,
    formName: 200,
    ctaAction: 200,
    ctaLabel: 200,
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
      message: "Please correct the form fields",
      errors,
    });
  }

  req.lead = lead;
  next();
}

module.exports = {
  validateLead,
};