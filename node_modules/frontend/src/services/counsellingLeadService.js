import { submitLeadRequest } from "./submitLeadRequest";

export async function submitCounsellingLead(leadData) {
  return submitLeadRequest(
    "/api/counselling-leads",
    leadData,
    "Unable to submit counselling request",
  );
}
