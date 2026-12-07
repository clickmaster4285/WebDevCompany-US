import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { getMetadata } from "@/lib/metadata";
import { withEditedSeo } from "@/lib/cms/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { hubPageJsonLd } from "@/lib/schema/hubSchema";

const baseMetadata: Metadata = getMetadata({
  title: "Terms of Use for Our Website & Services",
  description:
    "The terms that apply when you use the Clickmasters Web Development Company website, its content, and its contact form.",
  slug: "terms",
});

const LAST_UPDATED = "2026-12-07";
const link = "text-violet underline underline-offset-2 hover:no-underline";
const h2 = "text-2xl font-semibold text-ink";
const EMAIL = "sales@clickmasterswebdevelopmentcompany.com";

// Generic website terms. They deliberately name no governing law or venue:
// that is the owner's decision (see the audit report's "Needs owner input").
export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <JsonLd
        data={hubPageJsonLd({
          type: "WebPage",
          name: "Terms of Use",
          path: "/terms",
          description: String(baseMetadata.description ?? ""),
        })}
      />
      <Nav />
      <main className="grow">
        <article className="layout-container max-w-3xl px-4 py-16 sm:px-6 md:px-10">
          <h1 className="text-4xl font-semibold tracking-tight text-ink">Terms of Use</h1>
          <p className="mt-4 text-sm text-ink-mute">
            Clickmasters Web Development Company · Last updated{" "}
            <time dateTime={LAST_UPDATED}>7 December 2026</time>
          </p>
          <div className="mt-8 space-y-6 text-base leading-relaxed text-ink-soft">
            <p>
              These terms apply to your use of this website, operated by Clickmasters Web
              Development Company (&ldquo;we&rdquo;, &ldquo;us&rdquo;). By using the site you agree
              to them. If you do not agree, please do not use the site.
            </p>

            <h2 className={h2}>What this website is for</h2>
            <p>
              This site describes our web design and development services and publishes guides,
              comparisons, cost explanations, and answers to common questions. You may read, share
              links to, and print pages for your own business or personal use.
            </p>

            <h2 className={h2}>Information on this site</h2>
            <p>
              Our guides, cost ranges, timelines, and comparisons are general information written
              to help you plan. They are not a quote, a promise of a particular result, or
              professional advice for your specific situation. Prices, platforms, and third-party
              products change, so check current details before you rely on them.
            </p>

            <h2 className={h2}>Quotes and project work</h2>
            <p>
              Contacting us, receiving an estimate, or having a consultation does not create a
              contract. Any project we take on is governed by a separate written agreement or
              proposal that sets out scope, price, timeline, ownership, and other terms. If that
              agreement conflicts with these terms, the agreement applies to the project.
            </p>

            <h2 className={h2}>Using the contact form</h2>
            <p>
              Please send accurate information and do not use the form to send spam, malicious
              code, or anything unlawful. How we handle what you send is explained in our{" "}
              <Link className={link} href="/privacy">
                Privacy Policy
              </Link>
              .
            </p>

            <h2 className={h2}>Acceptable use</h2>
            <p>
              Do not try to gain unauthorized access to the site or its servers, interfere with its
              operation, overload it with automated requests, or copy large parts of it to publish
              elsewhere.
            </p>

            <h2 className={h2}>Intellectual property</h2>
            <p>
              The text, design, graphics, and code of this website belong to us or to the people who
              licensed them to us. Product names and logos of third-party technologies and
              platforms mentioned on the site belong to their owners and are used only to identify
              those products.
            </p>

            <h2 className={h2}>Links to other websites</h2>
            <p>
              The site links to websites we do not control. We are not responsible for their
              content, availability, or privacy practices.
            </p>

            <h2 className={h2}>Availability and liability</h2>
            <p>
              We work to keep the site accurate and available, but it is provided &ldquo;as
              is&rdquo;, without warranties of any kind, and may change or be unavailable at times.
              To the extent the law allows, we are not liable for loss or damage arising from your
              use of the website or reliance on its general information. Nothing in these terms
              limits liability that cannot be limited by law.
            </p>

            <h2 className={h2}>Changes to these terms</h2>
            <p>
              We may update these terms from time to time. The date at the top shows the latest
              version, and continued use of the site means you accept the updated terms.
            </p>

            <h2 className={h2}>Contact</h2>
            <p>
              Questions about these terms: email{" "}
              <a className={link} href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>{" "}
              or call{" "}
              <a className={link} href="tel:+13252024074">
                +1 325 202 4074
              </a>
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
  return withEditedSeo("/terms", baseMetadata);
}
