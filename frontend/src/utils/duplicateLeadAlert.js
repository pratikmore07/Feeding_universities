const defaultDuplicateMessage =
  "This mobile number or email address has already been used. Please use different contact details.";

export function showDuplicateLeadAlert(data) {
  if (data?.code !== "DUPLICATE_LEAD") {
    return;
  }

  if (typeof window !== "undefined" && typeof window.alert === "function") {
    window.alert(data.message || defaultDuplicateMessage);
  }
}
