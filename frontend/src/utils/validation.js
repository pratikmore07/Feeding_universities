const indianMobilePattern = /^(?:\+91|0091|91|0)?[6-9]\d{9}$/;
const emailPattern = /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?)+$/i;

export function normalizeIndianMobile(value) {
  const digits = String(value || "").replace(/[\s()-]/g, "");

  if (!indianMobilePattern.test(digits)) {
    return "";
  }

  if (digits.startsWith("+91")) return digits.slice(3);
  if (digits.startsWith("0091")) return digits.slice(4);
  if (digits.startsWith("91") && digits.length === 12) return digits.slice(2);
  if (digits.startsWith("0")) return digits.slice(1);
  return digits;
}

export function validateContactFields({
  mobileNumber,
  email,
  emailRequired = false,
}) {
  const errors = {};
  const normalizedMobile = normalizeIndianMobile(mobileNumber);
  const trimmedEmail = String(email || "").trim();

  if (!normalizedMobile) {
    errors.mobileNumber = "Enter a valid 10-digit Indian mobile number";
  }

  if (!trimmedEmail && emailRequired) {
    errors.email = "Email address is required";
  } else if (trimmedEmail && !emailPattern.test(trimmedEmail)) {
    errors.email = "Enter a valid email address";
  }

  return { errors, normalizedMobile };
}
