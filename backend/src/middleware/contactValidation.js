const indianMobilePattern = /^(?:\+91|0091|91|0)?[6-9]\d{9}$/;
const emailPattern = /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?)+$/i;

function normalizeIndianMobile(value) {
  const mobile = String(value || "").replace(/[\s()-]/g, "");

  if (!indianMobilePattern.test(mobile)) {
    return "";
  }

  if (mobile.startsWith("+91")) return mobile.slice(3);
  if (mobile.startsWith("0091")) return mobile.slice(4);
  if (mobile.startsWith("91") && mobile.length === 12) return mobile.slice(2);
  if (mobile.startsWith("0")) return mobile.slice(1);
  return mobile;
}

function validateContactFields(lead, errors, { emailRequired = false } = {}) {
  const normalizedMobile = normalizeIndianMobile(lead.mobileNumber);

  if (!normalizedMobile) {
    errors.mobileNumber = "Enter a valid 10-digit Indian mobile number";
  } else {
    lead.mobileNumber = normalizedMobile;
  }

  if (!lead.email && emailRequired) {
    errors.email = "Email address is required";
  } else if (lead.email && !emailPattern.test(lead.email)) {
    errors.email = "Enter a valid email address";
  }
}

module.exports = {
  validateContactFields,
};
