/**
 * CRM form-tracking helper — sends form submissions to this sub-account's
 * CRM so every submission creates or updates a contact with the source
 * "morocco flawless travel website", keeps the opportunity in the
 * "Morocco Trip Inquiries" pipeline at "New Inquiry", and saves trip
 * details + SMS consent.
 *
 * Standard CRM field keys go in `formData`/`formLabels`.
 * Non-standard/custom fields go through `customFields` using the
 * registered custom-field id returned by register_custom_field.
 */

type StandardTrackingFieldKey = string;
type RegisteredCustomFieldId = string;
type TrackingCustomField = { value?: unknown; label: string };
type TrackingFileField = { file?: File; label: string };
type TrackingImageDataField = { dataUrl?: string; label: string };

const TRACKING_ID = "tk_a8978d1d33704e77a202891475817ea5";
const LOCATION_ID = "feeqpteKthYSDKQJVGId";
const PROJECT_ID = "1789009789805819909";

// Registered custom field id for "SMS Consent"
export const SMS_CONSENT_FIELD_ID = "SgXT8t9fwTAaqfHwxNwC";

// Registered custom field id for "Trip Details" (LARGE_TEXT) — holds the
// free-form trip details / message. We use this instead of calendar_notes
// because the external-tracking endpoint reports calendar_notes as
// "could not be mapped" for this sub-account, so the message was being
// dropped silently.
export const TRIP_DETAILS_FIELD_ID = "tuhR2AFRZ9Y0BuXGF1cK";

// Exact consent text shown on the forms (kept in sync with SmsConsent.tsx)
export const SMS_CONSENT_TEXT =
  "I agree to receive text messages from Morocco Flawless Travel about my trip inquiry, itinerary and booking. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help. Consent is not a condition of purchase. See our Privacy Policy and Terms & Conditions.";

export const SMS_OPT_IN_TAG = "sms-opt-in";

const postTrackingEvent = (
  trackingPayload: Record<string, unknown> & {
    formData: Record<StandardTrackingFieldKey, unknown>;
    formLabels: Record<StandardTrackingFieldKey, string>;
  },
  options: {
    customFields?: Record<RegisteredCustomFieldId, TrackingCustomField>;
    fileFields?: Record<RegisteredCustomFieldId, TrackingFileField>;
    imageDataFields?: Record<RegisteredCustomFieldId, TrackingImageDataField>;
  } = {},
) => {
  const { customFields = {}, fileFields = {}, imageDataFields = {} } = options;
  const eventPayload = {
    ...trackingPayload,
    formData: { ...trackingPayload.formData },
    formLabels: { ...trackingPayload.formLabels },
  };
  const body = new FormData();

  for (const [key, field] of Object.entries(customFields)) {
    if (field.value === undefined) continue;
    eventPayload.formData[key] = field.value;
    eventPayload.formLabels[key] = field.label;
  }

  for (const [key, field] of Object.entries(imageDataFields)) {
    const dataUrl = field.dataUrl;
    if (!dataUrl) continue;
    if (!dataUrl.startsWith("data:image/")) {
      throw new Error("Image data field must be a data:image/* base64 string");
    }
    eventPayload.formData[key] = dataUrl;
    eventPayload.formLabels[key] = field.label;
  }

  for (const [key, field] of Object.entries(fileFields)) {
    const file = field.file;
    if (!file) continue;
    if (file.size > 50 * 1024 * 1024) {
      throw new Error("File must be 50 MB or smaller");
    }
    eventPayload.formData[key] = {
      filename: file.name,
      size: file.size,
      type: file.type || "application/octet-stream",
    };
    eventPayload.formLabels[key] = field.label;
    body.append(key, file, file.name);
  }

  for (const key of Object.keys(eventPayload.formData)) {
    eventPayload.formLabels[key] ||= key;
  }

  body.append("event", JSON.stringify(eventPayload));

  return fetch("https://backend.leadconnectorhq.com/external-tracking/events", {
    method: "POST",
    headers: {
      version: "2021-07-28",
    },
    body,
  });
};

// Reuse the published site's analytics session (set by /__vibe/analytics.js)
// so the submission joins the visit's page views; fall back to a fresh id
// when it is absent or unreadable (document.cookie throws in a sandboxed iframe).
const getTrackingSessionId = () => {
  try {
    const sid = document.cookie.match(/(?:^|;\s*)__vibe_sid=([0-9a-f-]{36})(?:;|$)/)?.[1];
    if (sid) return sid;
  } catch {}
  return crypto.randomUUID();
};

export interface TrackingContactFields {
  firstName: string;
  lastName?: string;
  email: string;
  phone?: string;
}

export interface TrackingOptions {
  formId: string;
  formName: string;
  contact: TrackingContactFields;
  /** Free-form trip details / message saved into calendar_notes */
  tripDetails: string;
  /** SMS consent state */
  smsConsent: boolean;
}

/**
 * Build + send a CRM tracking event for a form submission.
 * Returns the fetch Response promise so callers can check `response.ok`.
 */
export function sendCrmTrackingEvent(opts: TrackingOptions): Promise<Response> {
  const { formId, formName, contact, tripDetails, smsConsent } = opts;

  const trackingPayload = {
    type: "external_form_submission",
    timestamp: Date.now(),
    formId,
    formData: {
      first_name: contact.firstName,
      ...(contact.lastName ? { last_name: contact.lastName } : {}),
      email: contact.email,
      ...(contact.phone ? { phone: contact.phone } : {}),
    },
    formLabels: {
      first_name: "First Name",
      ...(contact.lastName ? { last_name: "Last Name" } : {}),
      email: "Email Address",
      ...(contact.phone ? { phone: "Phone Number" } : {}),
    },
    url: window.location.href,
    title: document.title,
    path: window.location.pathname,
    userAgent: navigator.userAgent,
    trackingId: TRACKING_ID,
    locationId: LOCATION_ID,
    projectId: PROJECT_ID,
    sessionId: getTrackingSessionId(),
    properties: {
      deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent) ? "mobile" : "desktop",
      source: "morocco flawless travel website",
      projectId: PROJECT_ID,
      formName,
    },
    // Apply the sms-opt-in tag to the contact when SMS consent is given.
    ...(smsConsent ? { tags: [SMS_OPT_IN_TAG] } : {}),
  };

  // SMS consent as a custom field + tag when checked.
  // The external-tracking endpoint maps custom fields by their fieldKey
  // ("sms_consent" / "contact.sms_consent"), not by the raw field id, so we
  // send the value under both key formats so it reliably saves to the
  // contact's "SMS Consent" custom field.
  const consentValue = smsConsent ? "Yes" : "No";
  const consentTimestamp = new Date().toISOString();
  const consentText = smsConsent
    ? `${consentValue} — ${consentTimestamp}\n\n${SMS_CONSENT_TEXT}`
    : consentValue;

  return postTrackingEvent(trackingPayload, {
    customFields: {
      [TRIP_DETAILS_FIELD_ID]: { value: tripDetails, label: "Trip Details" },
      [SMS_CONSENT_FIELD_ID]: { value: consentText, label: "SMS Consent" },
      sms_consent: { value: consentText, label: "SMS Consent" },
      "contact.sms_consent": { value: consentText, label: "SMS Consent" },
    },
  });
}
