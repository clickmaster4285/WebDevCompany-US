// Shared CRM lead submission, used by the /contact form and the homepage hero form.
// Both post to the same endpoint, so every enquiry lands in the CRM.

export const LEAD_ENDPOINT = "https://crm.clickmasters.pk/api/leads";
export const LEAD_WEBSITE = "clickmasterswebdevelopmentcompany.com";
export const LEAD_SERVICE = "Software Development";

export function getUtmParams(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get("utm_source") || "",
    utm_medium: params.get("utm_medium") || "",
    utm_campaign: params.get("utm_campaign") || "",
    utm_term: params.get("utm_term") || "",
    utm_content: params.get("utm_content") || "",
  };
}

export type LeadInput = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

export type LeadResult = { ok: true } | { ok: false; error: string };

export async function submitLead(lead: LeadInput): Promise<LeadResult> {
  const payload = {
    ...lead,
    website: LEAD_WEBSITE,
    service: LEAD_SERVICE,
    landingPage: window.location.href,
    referrer: document.referrer,
    ...getUtmParams(),
  };

  try {
    const res = await fetch(LEAD_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) return { ok: true };
    const err = await res.json().catch(() => ({}));
    return { ok: false, error: err.error || "Submission failed. Please try again." };
  } catch {
    return {
      ok: false,
      error: "Network error. Please check your connection and try again.",
    };
  }
}
