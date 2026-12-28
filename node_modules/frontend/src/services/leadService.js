import { submitLeadRequest } from "./submitLeadRequest";

export async function submitLead(leadData) {
  return submitLeadRequest("/api/leads", leadData, "Unable to submit lead");
}

export async function submitBrochureLead(leadData) {
  return submitLeadRequest(
    "/api/brochure-leads",
    leadData,
    "Unable to submit brochure lead",
  );
}

export async function submitMetaLead(leadData) {
  return submitLeadRequest(
    "/api/meta-leads",
    leadData,
    "Unable to submit Meta lead",
  );
}