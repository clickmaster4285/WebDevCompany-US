"use client";

import { useEffect } from "react";
import { eventForElement, track } from "@/lib/analytics";

/**
 * One delegated listener for the whole site: tel:, mailto:, WhatsApp and
 * booking links, plus anything marked data-track="…". Renders no DOM.
 */
export function AnalyticsClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      const el = target?.closest("a[href], [data-track]");
      if (!el) return;
      const event = eventForElement(el);
      if (!event) return;
      track(event, {
        link_url: el.getAttribute("href") || undefined,
        link_text: (el.textContent || "").trim().slice(0, 100) || undefined,
      });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
