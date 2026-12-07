/**
 * Shared CTA assurances, so every CTA template makes the same promise.
 * Both values are the wording already used most across the site's content
 * ("No cost, no obligation." and "fair, transparent pricing"). There is
 * deliberately no response-time promise: the site does not state one, and
 * one should only be added once the business confirms it.
 */
export const CTA_NO_OBLIGATION = "No cost, no obligation.";
export const CTA_PRICING = "Fair, transparent pricing.";
/** One-line version for small print under CTA buttons. */
export const CTA_ASSURANCE = `${CTA_NO_OBLIGATION} ${CTA_PRICING}`;
