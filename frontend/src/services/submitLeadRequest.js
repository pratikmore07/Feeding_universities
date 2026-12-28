import { API_BASE_URL } from "./apiBaseUrl";
import { showDuplicateLeadAlert } from "../utils/duplicateLeadAlert";

const unreachableMessage =
  "We couldn't connect to the lead server. Please check your connection or try again later.";

function createRequestError(message, data, status) {
  const error = new Error(message);
  error.response = { data, status };
  return error;
}

export async function submitLeadRequest(path, leadData, fallbackMessage) {
  let response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(leadData),
    });
  } catch (cause) {
    const error = createRequestError(unreachableMessage, {
      success: false,
      code: "API_UNREACHABLE",
      message: unreachableMessage,
    }, 0);
    error.cause = cause;
    throw error;
  }

  const contentType = response.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    throw createRequestError(
      "The lead server returned an invalid response. Please try again later.",
      {
        success: false,
        message:
          "The lead server returned an invalid response. Please try again later.",
      },
      response.status,
    );
  }

  const data = await response.json();

  if (!response.ok) {
    showDuplicateLeadAlert(data);
    throw createRequestError(
      data.message || fallbackMessage,
      data,
      response.status,
    );
  }

  return data;
}
