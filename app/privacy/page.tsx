import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { getMetadata } from "@/lib/metadata";
import { withEditedSeo } from "@/lib/cms/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { hubPageJsonLd } from "@/lib/schema/hubSchema";

const baseMetadata: Metadata = getMetadata({
  title: "Privacy Policy for Our Website & Services",
  description:
    "How Clickmasters Web Development Company handles contact details and analytics data submitted through this website.",
  slug: "privacy",
});

const LAST_UPDATED = "2026-12-07";
const link = "text-violet underline underline-offset-2 hover:no-underline";
const h2 = "text-2xl font-semibold text-ink";
const EMAIL = "sales@clickmasterswebdevelopmentcompany.com";

// Describes only what this site actually does: the /contact form posts to the
// lead system, Google Tag Manager loads when NEXT_PUBLIC_GTM_ID is set, and
// Microsoft Clarity is loaded from the root layout. Update this page if any
// of those change.
export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <JsonLd
        data={hubPageJsonLd({
          type: "WebPage",
          name: "Privacy Policy",
          path: "/privacy",
          description: String(baseMetadata.description ?? ""),
        })}
      />
      <Nav />
      <main className="grow">
        <article className="layout-container max-w-3xl px-4 py-16 sm:px-6 md:px-10">
          <h1 className="text-4xl font-semibold tracking-tight text-ink">Privacy Policy</h1>
          <p className="mt-4 text-sm text-ink-mute">
            Clickmasters Web Development Company · Last updated{" "}
            <time dateTime={LAST_UPDATED}>7 December 2026</time>
          </p>
          <div className="mt-8 space-y-6 text-base leading-relaxed text-ink-soft">
            <p>
              This page explains what information this website collects when you browse it or
              contact us, why we collect it, who it is shared with, and the choices you have. It
              covers this website only. If we work together on a project, the agreement for that
              project sets out how project data is handled.
            </p>

            <h2 className={h2}>Who we are</h2>
            <p>
              Clickmasters Web Development Company serves clients in the United States, the United
              Kingdom, and Pakistan. The US line is{" "}
              <a className={link} href="tel:+13252024074">
                +1 325 202 4074
              </a>
              . Email{" "}
              <a className={link} href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>{" "}
              with any question about this policy.
            </p>

            <h2 className={h2}>Information you send us</h2>
            <p>
              The form on the{" "}
              <Link className={link} href="/contact">
                contact page
              </Link>{" "}
              sends your name, email, phone number if you provide one, project message, budget if
              you select one, the page you submitted from, the referring page, and any campaign
              parameters in the URL. Those details are sent to our lead system at
              crm.clickmasters.pk so we can reply about your project.
            </p>
            <p>
              If you call or email us instead, we receive whatever you choose to share in that call
              or message, along with your phone number or email address. We use it to answer your
              inquiry and, if you go ahead, to plan and deliver the work.
            </p>

            <h2 className={h2}>Analytics and cookies</h2>
            <p>
              We use analytics to understand which pages are useful and where the site needs
              work. The site can load Google Tag Manager, which may load Google Analytics, and it
              loads Microsoft Clarity. These tools can record your browser and device type,
              approximate location derived from your IP address, the pages you view, how you
              arrived, and how you interact with pages, such as clicks and scrolling. They set
              cookies or similar identifiers in your browser to do this.
            </p>
            <p>
              The site also records a small number of interactions as analytics events, such as
              clicking a phone or email link or submitting the contact form. These events do not
              include what you typed into the form.
            </p>
            <p>
              You can block or delete cookies in your browser settings, use a content blocker, or
              use Google&apos;s opt-out browser add-on for Google Analytics. The site works without
              analytics cookies.
            </p>

            <h2 className={h2}>Server logs</h2>
            <p>
              Like most websites, our hosting server keeps standard request logs, such as IP
              address, browser, the page requested, and the time of the request. We use them to
              keep the site secure and to fix problems.
            </p>

            <h2 className={h2}>How we use and share information</h2>
            <p>
              We use the information above to respond to inquiries, prepare estimates, deliver
              agreed work, keep the site secure, and improve it. We do not sell personal
              information, and we do not share it for other companies&apos; marketing. It is
              shared only with the service providers that run the site, its analytics, and our
              lead system, or where the law requires it. These providers may process data in
              countries other than yours.
            </p>

            <h2 className={h2}>How long we keep it</h2>
            <p>
              We keep contact submissions for as long as we need them to respond to the inquiry and
              keep a record of the conversation. Analytics data is kept according to the settings
              of the analytics tools above.
            </p>

            <h2 className={h2}>Your choices and rights</h2>
            <p>
              You can ask for a copy of the information we hold from a form you submitted, ask us
              to correct it, or ask us to delete it, by emailing{" "}
              <a className={link} href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
              . Depending on where you live, you may have further rights under local privacy law,
              and you can contact your local data protection authority.
            </p>

            <h2 className={h2}>Children</h2>
            <p>
              This website is meant for businesses and is not directed at children. We do not
              knowingly collect information from children.
            </p>

            <h2 className={h2}>Changes to this policy</h2>
            <p>
              We update this page when what the site collects changes. The date at the top shows
              the latest version. See also our{" "}
              <Link className={link} href="/terms">
                Terms of Use
              </Link>
              .
            </p>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}

// Edited-page SEO from the ERP (Part B), applied on the server.
export function generateMetadata() {
  return withEditedSeo("/privacy", baseMetadata);
}
