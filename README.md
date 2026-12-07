# ClickMasters website

Next.js (App Router) site for clickmasterswebdevelopmentcompany.com.

```bash
npm ci
npm run dev        # local development
npx next build     # production build (npm run build also regenerates the sitemaps)
npm start
```

## Analytics

### Google Tag Manager

GTM is loaded by `components/analytics/GoogleTagManager.tsx` from the root
layout, using `next/script` (`afterInteractive`).

| Variable | Example | Notes |
|---|---|---|
| `NEXT_PUBLIC_GTM_ID` | `GTM-XXXXXXX` | Container ID. When unset or malformed, no GTM code is rendered. |

`NEXT_PUBLIC_*` values are inlined at **build time**, so the variable must be
present in the environment where `npm run build` runs, not only at runtime.

The Content-Security-Policy in `next.config.ts` allows
`www.googletagmanager.com`, Google Analytics collection endpoints and
Microsoft Clarity. If you add other tags inside GTM, add their domains there
too, or the browser will block them.

### dataLayer events

`lib/analytics.ts` pushes these events to `window.dataLayer`. Create a GTM
trigger of type "Custom Event" for each name you want to forward to GA4 or ads
platforms.

| Event | When it fires | Extra fields |
|---|---|---|
| `generate_lead` | Contact form (`/contact`) submitted successfully | `form_id` |
| `click_to_call` | Click on any `tel:` link | `link_url`, `link_text` |
| `click_to_email` | Click on any `mailto:` link | `link_url`, `link_text` |
| `whatsapp_click` | Click on a `wa.me` / `api.whatsapp.com` / `whatsapp:` link | `link_url`, `link_text` |
| `chat_start` | Click on any element with `data-track="chat_start"` | `link_text` |
| `calendar_booking` | Click on a Calendly or cal.com link, or `data-track="calendar_booking"` | `link_url`, `link_text` |

Every event also carries `page_path`. Click events are collected by one
delegated listener (`components/analytics/AnalyticsClickTracker.tsx`), so new
links are tracked automatically. To track a custom element, add the
`data-track` attribute. In code, call `track("event_name", { ... })` from
`@/lib/analytics`.

The site currently has no chat widget or booking link, so `chat_start` and
`calendar_booking` fire only once such elements are added.

### Microsoft Clarity

Clarity is loaded from `app/layout.tsx`. Update the privacy policy
(`app/privacy/page.tsx`) if analytics tools change.
