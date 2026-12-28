const {
  appendLeadToSheet,
  defaultLeadHeaders,
} = require("./sheetLeadAppend");

function getGoogleSheetTab() {
  return "CONTACT LEADS";
}

async function appendLeadToGoogleSheet(lead) {
  return appendLeadToSheet({
    tab: getGoogleSheetTab(),
    lead,
    initialHeaders: defaultLeadHeaders,
  });
}

module.exports = { appendLeadToGoogleSheet, getGoogleSheetTab };
