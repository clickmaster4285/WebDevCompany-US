"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import Image from "next/image";
import { CmsFooterColumns } from "@/components/cms/CmsNavLinks";

const LINK =
  "rounded transition-colors duration-200 hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-ink";

export function Footer() {
  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="on-dark relative bg-night py-16">
      <div className="layout-container px-6 md:px-10">
        {/* Updated Grid Layout to accommodate 6 columns smoothly */}
        <div className="grid grid-cols-2 gap-10 md:grid-cols-3 lg:grid-cols-7">
          
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <Link href="/" prefetch={false} className="flex items-center gap-3 text-ink">
              <div className="shrink-0">
                <Image
                  src="/logo.webp"
                  alt="ClickMasters Logo"
                  width={256}
                  height={51}
                  className="h-8 w-auto object-contain brightness-0 invert"
                />
              </div>
            </Link>

            <p className="mt-6 max-w-xs text-sm text-ink-mute">
              Clickmasters Web Development Company. Serving the United States,
              United Kingdom, and Pakistan.
            </p>
            <p className="mt-4 max-w-xs text-sm font-semibold text-ink">
              <a href="tel:+13252024074" className="hover:text-primary">
                US +1 325 202 4074
              </a>
            </p>
            <p className="mt-1 max-w-xs break-words text-xs text-ink-mute">
              <a href="mailto:sales@clickmasterswebdevelopmentcompany.com" className="hover:text-primary">
                sales@clickmasterswebdevelopmentcompany.com
              </a>
            </p>

          </div>

          {/* Company Column */}
          <div>
            <div className="text-sm font-semibold text-ink">
              Company
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-mute">
              <li>
                <Link href="/" prefetch={false} className={LINK}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className={LINK}>
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className={LINK}>
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/services" className={LINK}>
                  Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <div className="text-sm font-semibold text-ink">
              Services
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-mute">
              <li>
                <Link href="/web-development-services" className={LINK}>
                  Web Development
                </Link>
              </li>
              <li>
                <Link href="/web-design-services" className={LINK}>
                  UI/UX Design
                </Link>
              </li>
              <li>
                <Link href="/web-application-development" className={LINK}>
                  Web Applications
                </Link>
              </li>
              <li>
                <Link href="/ecommerce-development" className={LINK}>
                  eCommerce Development
                </Link>
              </li>
              <li>
                <Link href="/saas-development" className={LINK}>
                  SaaS Development
                </Link>
              </li>
            </ul>
          </div>

          {/* Industries Column */}
          <div>
            <div className="text-sm font-semibold text-ink">
              Industries
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-mute">
              <li>
                <Link href="/industries" className={LINK}>
                  All industries
                </Link>
              </li>
              <li>
                <Link href="/industries/healthcare-web-development" className={LINK}>
                  Healthcare
                </Link>
              </li>
              <li>
                <Link href="/industries/fintech-web-development" className={LINK}>
                  Fintech
                </Link>
              </li>
              <li>
                <Link href="/industries/ecommerce-web-development" className={LINK}>
                  eCommerce & Retail
                </Link>
              </li>
              <li>
                <Link href="/industries/saas-web-development" className={LINK}>
                  SaaS & Tech
                </Link>
              </li>
              <li>
                <Link href="/industries/real-estate-web-development" className={LINK}>
                  Real Estate
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources Column */}
          <div>
            <div className="text-sm font-semibold text-ink">
              Resources
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-mute">
              <li>
                <Link
                  href="/locations"
                  className={LINK}
                >
                  Locations
                </Link>
              </li>
              <li>
                <Link
                  href="/case-studies"
                  className={LINK}
                >
                  Case Studies
                </Link>
              </li>
              <li>
                <Link
                  href="/blogs"
                  className={LINK}
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/compare"
                  className={LINK}
                >
                  Comparisons
                </Link>
              </li>
              <li>
                <Link
                  href="/faqs"
                  className={LINK}
                >
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Technologies Column (Now Separate) */}
          <div>
            <div className="text-sm font-semibold text-ink">
              Technologies
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-mute">
              <li>
                <Link
                  href="/technologies"
                  className={LINK}
                >
                  Our Tech Stack
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* ERP footer navigation (renders nothing when the ERP has none) */}
        <CmsFooterColumns />

        {/* Bottom Bar with Scroll to Top Button */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-8 text-xs text-ink-mute">
          <div>
            © {new Date().getFullYear()} Clickmasters Web Development Company
            <Link href="/privacy" className="ml-5 text-ink-soft hover:text-primary">
              Privacy
            </Link>
            <Link href="/terms" className="ml-4 text-ink-soft hover:text-primary">
              Terms
            </Link>
          </div>

          <div className="flex items-center gap-4">

            {/* Scroll to Top Button */}
            <button
              onClick={scrollToTop}
              className="group flex items-center gap-1.5 rounded text-sm font-semibold text-ink transition-colors hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}