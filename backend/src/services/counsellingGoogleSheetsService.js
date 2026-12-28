const {
  appendLeadToSheet,
  defaultLeadHeaders,
} = require("./sheetLeadAppend");

const sheetTab = "COUNSELLING LEADS";

async function appendCounsellingLeadToGoogleSheet(lead) {
  return appendLeadToSheet({
    tab: sheetTab,
    lead,
    initialHeaders: defaultLeadHeaders,
  });
}

module.exports = { appendCounsellingLeadToGoogleSheet };
