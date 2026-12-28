const { google } = require("googleapis");
const config = require("../../env");

const headerAliases = {
  timestamp: [
    "timestamp",
    "datetime",
    "date",
    "leaddatetime",
    "submissiondate",
    "createdat",
  ],
  leadId: ["leadid", "id", "submissionid"],
  leadCategory: ["leadcategory", "category", "leadtype"],
  sheetTab: ["sheettab", "tab"],
  formName: ["formname", "form"],
  ctaAction: ["ctaaction", "action"],
  ctaLabel: ["ctalabel", "label"],
  sourcePage: ["sourcepage", "pageurl", "sourceurl"],
  pageTitle: ["pagetitle", "sourcetitle"],
  name: ["name", "fullname", "applicantname", "customername"],
  mobileNumber: [
    "mobile",
    "mobilenumber",
    "mobileno",
    "mobilephone",
    "phonenumber",
    "phone",
    "contactnumber",
  ],
  interestedProgram: [
    "interestedprogram",
    "intrestedprogram",
    "interestedprogramme",
    "program",
    "programinterested",
    "programinterest",
    "programofinterest",
    "programname",
    "course",
    "courseinterestedin",
    "courseinterest",
  ],
  email: ["email", "emailaddress"],
  preferredCallTime: [
    "preferredcalltime",
    "preferredtime",
    "calltime",
    "besttimetocall",
  ],
  city: ["city"],
  state: ["state"],
  highestQualification: ["highestqualification", "qualification"],
  preferredUniversity: ["preferreduniversity", "university"],
  budget: ["budget"],
  message: ["message", "comments", "remarks"],
  utmSource: ["utmsource", "source"],
  utmMedium: ["utmmedium", "medium"],
  utmCampaign: ["utmcampaign", "campaign"],
  utmTerm: ["utmterm", "term", "adset"],
  utmContent: ["utmcontent", "content", "adcreative"],
  utmId: ["utmid", "campaignid"],
  utmSourcePlatform: ["utmsourceplatform", "sourceplatform"],
  utmCreativeFormat: ["utmcreativeformat", "creativeformat"],
  utmMarketingTactic: ["utmmarketingtactic", "marketingtactic"],
  gclid: ["gclid", "googleclickid"],
  gbraid: ["gbraid", "googleclickidgbraid"],
  wbraid: ["wbraid", "googleclickidwbraid"],
  fbclid: ["fbclid", "metaclickid"],
  fbp: ["fbp", "metabrowserid"],
  fbc: ["fbc", "metaclickcookieid"],
  clientId: ["clientid", "ga4clientid"],
  eventId: ["eventid", "conversioneventid"],
  referrer: ["referrer", "referringurl"],
};

const defaultLeadHeaders = [
  "Timestamp",
  "Lead ID",
  "Lead Category",
  "Sheet Tab",
  "Form Name",
  "CTA Action",
  "CTA Label",
  "Source Page",
  "Page Title",
  "Name",
  "Mobile number",
  "Interested program",
  "Email",
  "Preferred call time",
  "City",
  "State",
  "Highest Qualification",
  "Preferred University",
  "Budget",
  "Message",
  "UTM Source",
  "UTM Medium",
  "UTM Campaign",
  "UTM Term",
  "UTM Content",
  "UTM ID",
  "UTM Source Platform",
  "UTM Creative Format",
  "UTM Marketing Tactic",
  "Google Click ID",
  "Google Click ID (GBRAID)",
  "Google Click ID (WBRAID)",
  "Meta Click ID",
  "Meta Browser ID",
  "Meta click cookie ID",
  "GA4 Client ID",
  "Conversion event ID",
  "Referrer",
];

const auth = new google.auth.GoogleAuth({
  credentials: {
    client_email: config.google.serviceAccountEmail,
    private_key: config.google.privateKey,
  },
  scopes: ["https://www.googleapis.com/auth/spreadsheets"],
});

const sheets = google.sheets({ version: "v4", auth });

function normalizeHeader(header) {
  return String(header || "")
    .toLowerCase()
    .replace(/optional|required/g, "")
    .replace(/[^a-z0-9]/g, "");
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

function mapLeadToHeaders(headers, lead) {
  return headers.map((header) => {
    const normalized = normalizeHeader(header);
    const field = Object.entries(headerAliases).find(([, aliases]) =>
      aliases.includes(normalized),
    )?.[0];

    return field ? lead[field] ?? "" : "";
  });
}

async function appendLeadToSheet({
  tab,
  lead,
  initialHeaders,
  requiredFields = ["name", "mobileNumber", "interestedProgram"],
}) {
  const escapedTab = escapeSheetTab(tab);
  const headerRange = `'${escapedTab}'!1:1`;
  const headerResponse = await sheets.spreadsheets.values.get({
    spreadsheetId: config.google.sheetId,
    range: headerRange,
  });
  let headers = headerResponse.data.values?.[0] || [];

  if (headers.every((header) => !String(header || "").trim())) {
    headers = initialHeaders;
    await sheets.spreadsheets.values.update({
      spreadsheetId: config.google.sheetId,
      range: `'${escapedTab}'!A1:${toColumnLabel(headers.length)}1`,
      valueInputOption: "RAW",
      requestBody: { values: [headers] },
    });
  }

  const availableFields = new Set(
    headers
      .map((header) => normalizeHeader(header))
      .flatMap((normalized) =>
        Object.entries(headerAliases)
          .filter(([, aliases]) => aliases.includes(normalized))
          .map(([field]) => field),
      ),
  );
  const missingFields = requiredFields.filter(
    (field) => !availableFields.has(field),
  );

  if (missingFields.length > 0) {
    throw new Error(
      `The ${tab} tab is missing a header for: ${missingFields.join(", ")}`,
    );
  }

  const values = mapLeadToHeaders(headers, lead);

  const response = await sheets.spreadsheets.values.append({
    spreadsheetId: config.google.sheetId,
    range: `'${escapedTab}'!A:${toColumnLabel(headers.length)}`,
    valueInputOption: "RAW",
    insertDataOption: "INSERT_ROWS",
    requestBody: { values: [values] },
  });

  return response.data;
}

module.exports = {
  appendLeadToSheet,
  defaultLeadHeaders,
  mapLeadToHeaders,
  toColumnLabel,
};
