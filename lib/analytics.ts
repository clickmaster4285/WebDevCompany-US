/**
 * Google Tag Manager dataLayer events (audit PF-04).
 *
 * Events pushed by the site:
 *   generate_lead    – contact form submitted successfully
 *   click_to_call    – click on a tel: link
 *   click_to_email   – click on a mailto: link
 *   whatsapp_click   – click on a wa.me / WhatsApp link
 *   chat_start       – click on any element with data-track="chat_start"
 *   calendar_booking – click on a Calendly / cal.com link, or data-track="calendar_booking"
 *
 * Pushing is harmless when GTM is not configured: the array just collects.
 */
export type AnalyticsEvent =
  | "generate_lead"
  | "click_to_call"
  | "click_to_email"
  | "whatsapp_click"
  | "chat_start"
  | "calendar_booking";

type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

export function track(event: AnalyticsEvent, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const w = window as DataLayerWindow;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, page_path: window.location.pathname, ...params });
}

/** Which event (if any) a click on this link or button should send. */
export function eventForElement(el: Element): AnalyticsEvent | null {
  const explicit = el.getAttribute("data-track");
  if (explicit === "chat_start" || explicit === "calendar_booking" || explicit === "whatsapp_click") {
    return explicit;
  }
  const href = (el.getAttribute("href") || "").trim().toLowerCase();
  if (!href) return null;
  if (href.startsWith("tel:")) return "click_to_call";
  if (href.startsWith("mailto:")) return "click_to_email";
  if (/^(https?:)?\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\b/.test(href) || href.startsWith("whatsapp:")) {
    return "whatsapp_click";
  }
  if (/^(https?:)?\/\/([a-z0-9-]+\.)*(calendly\.com|cal\.com)\b/.test(href)) return "calendar_booking";
  return null;
}
