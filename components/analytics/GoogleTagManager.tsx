import Script from "next/script";
import { AnalyticsClickTracker } from "./AnalyticsClickTracker";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID?.trim();

/**
 * Google Tag Manager, configured by NEXT_PUBLIC_GTM_ID (read at build time).
 * Renders nothing when the variable is unset, so local and preview builds
 * send no analytics. See README "Analytics".
 */
export function GoogleTagManager() {
  if (!GTM_ID || !/^GTM-[A-Z0-9]+$/.test(GTM_ID)) return null;
  return (
    <>
      <Script id="google-tag-manager" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
      </Script>
      <AnalyticsClickTracker />
    </>
  );
}

/** <noscript> fallback; place first inside <body>. */
export function GoogleTagManagerNoScript() {
  if (!GTM_ID || !/^GTM-[A-Z0-9]+$/.test(GTM_ID)) return null;
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        title="Google Tag Manager"
        style={{ display: "none", visibility: "hidden" }}
      />
    </noscript>
  );
}
