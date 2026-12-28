const { google } = require("googleapis");
const config = require("../../env");

const leadTabs = [
  { name: "CONTACT LEADS", mobileColumn: 11, emailColumn: 13 },
  { name: "COUNSELLING LEADS", mobileColumn: 11, emailColumn: 13 },
  { name: "META", mobileColumn: 11, emailColumn: 12 },
  { name: "BROCHURE LEADS", mobileColumn: 7, emailColumn: 8 },
];

const mobileAliases = new Set([
  "mobile",
  "mobilenumber",
  "mobileno",
  "mobilephone",
  "phonenumber",
  "phone",
  "contactnumber",
]);
const emailAliases = new Set(["email", "emailaddress"]);
const lockTails = new Map();

const auth = new google.auth.GoogleAuth({
  credentials: {
    client_email: config.google.serviceAccountEmail,
    private_key: config.google.privateKey,
  },
  scopes: ["https://www.googleapis.com/auth/spreadsheets"],
});
const sheets = google.sheets({ version: "v4", auth });

function normalizeHeader(value) {
  return String(value || "").toLowerCase().replace(/[^a-z0-9]/g, "");
}

function normalizeMobile(value) {
  let digits = String(value || "").replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith("0")) {
    digits = digits.slice(1);
  }
  return digits;
}

function normalizeEmail(value) {
  return String(value || "").trim().toLowerCase();
}

function escapeSheetTab(tab) {
  return tab.replace(/'/g, "''");
}

function toColumnLabel(columnNumber) {
  let label = "";
  let number = columnNumber;

  while (number > 0) {
    const remainder = (number - 1) % 26;
    label = String.fromCharCode(65 + remainder) + label;
    number = Math.floor((number - 1) / 26);
  }

  return label;
}

function findContactColumn(headers, aliases, fallbackColumn) {
  const index = headers.findIndex((header) => aliases.has(normalizeHeader(header)));
  return index >= 0 ? index + 1 : fallbackColumn;
}

function findContactDuplicates(mobileValues, emailValues, mobile, email) {
  return {
    mobile:
      Boolean(mobile) &&
      mobileValues.some((value) => normalizeMobile(value) === mobile),
    email:
      Boolean(email) &&
      emailValues.some((value) => normalizeEmail(value) === email),
  };
}

function getLeadFromRequest(req) {
  return req.lead || req.metaLead || req.brochureLead || req.counsellingLead;
}

async function findDuplicateLead(lead) {
  const mobile = normalizeMobile(lead.mobileNumber);
  const email = normalizeEmail(lead.email);
  const headerRanges = leadTabs.map(
    ({ name }) => `'${escapeSheetTab(name)}'!1:1`,
  );
  const headersResponse = await sheets.spreadsheets.values.batchGet({
    spreadsheetId: config.google.sheetId,
    ranges: headerRanges,
    majorDimension: "ROWS",
  });

  const contactRanges = [];
  for (const [index, tab] of leadTabs.entries()) {
    const headers = headersResponse.data.valueRanges?.[index]?.values?.[0] || [];
    const mobileColumn = findContactColumn(
      headers,
      mobileAliases,
      tab.mobileColumn,
    );
    const emailColumn = findContactColumn(headers, emailAliases, tab.emailColumn);
    const escapedTab = escapeSheetTab(tab.name);
    contactRanges.push(
      `'${escapedTab}'!${toColumnLabel(mobileColumn)}2:${toColumnLabel(mobileColumn)}`,
      `'${escapedTab}'!${toColumnLabel(emailColumn)}2:${toColumnLabel(emailColumn)}`,
    );
  }

  const contactsResponse = await sheets.spreadsheets.values.batchGet({
    spreadsheetId: config.google.sheetId,
    ranges: contactRanges,
    majorDimension: "COLUMNS",
    valueRenderOption: "UNFORMATTED_VALUE",
  });

  let duplicateMobile = false;
  let duplicateEmail = false;
  for (let index = 0; index < contactsResponse.data.valueRanges.length; index += 2) {
    const mobileValues =
      contactsResponse.data.valueRanges[index]?.values?.[0] || [];
    const emailValues =
      contactsResponse.data.valueRanges[index + 1]?.values?.[0] || [];
    const duplicates = findContactDuplicates(
      mobileValues,
      emailValues,
      mobile,
      email,
    );
    duplicateMobile ||= duplicates.mobile;
    duplicateEmail ||= duplicates.email;
  }

  if (!duplicateMobile && !duplicateEmail) {
    return null;
  }

  if (duplicateMobile && duplicateEmail) {
    return "You have already used this mobile number and email address. Please use different contact details.";
  }
  if (duplicateMobile) {
    return "You have already used this mobile number. Please use another number.";
  }
  return "You have already used this email address. Please use another email address.";
}

async function acquireLock(key) {
  const previous = lockTails.get(key) || Promise.resolve();
  let unlock;
  const current = new Promise((resolve) => {
    unlock = resolve;
  });
  const tail = previous.then(() => current);
  lockTails.set(key, tail);
  await previous;

  let released = false;
  return () => {
    if (released) return;
    released = true;
    unlock();
    if (lockTails.get(key) === tail) {
      lockTails.delete(key);
    }
  };
}

async function acquireContactLocks(lead) {
  const keys = [];
  const mobile = normalizeMobile(lead.mobileNumber);
  const email = normalizeEmail(lead.email);
  if (mobile) keys.push(`mobile:${mobile}`);
  if (email) keys.push(`email:${email}`);
  keys.sort();
  const releases = [];

  for (const key of keys) {
    releases.push(await acquireLock(key));
  }

  return () => releases.reverse().forEach((release) => release());
}

async function preventDuplicateLead(req, res, next) {
  const lead = getLeadFromRequest(req);
  if (!lead) {
    return next();
  }

  let releaseLocks;
  try {
    releaseLocks = await acquireContactLocks(lead);
    const duplicateMessage = await findDuplicateLead(lead);

    if (duplicateMessage) {
      releaseLocks();
      return res.status(409).json({
        success: false,
        code: "DUPLICATE_LEAD",
        message: duplicateMessage,
      });
    }
  } catch (error) {
    if (releaseLocks) releaseLocks();
    return next(error);
  }

  let released = false;
  const releaseOnce = () => {
    if (released) return;
    released = true;
    releaseLocks();
  };
  res.once("finish", releaseOnce);
  res.once("close", releaseOnce);
  return next();
}

module.exports = {
  findDuplicateLead,
  findContactDuplicates,
  normalizeEmail,
  normalizeMobile,
  preventDuplicateLead,
};
