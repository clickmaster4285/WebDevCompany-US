"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Minus, Plus } from "lucide-react";

type HomeFaq = {
  question: string;
  answer: string;
  /** Pages that go deeper on the answer; shown under it, not part of the FAQ schema text. */
  links?: { href: string; label: string }[];
};

const faqs: HomeFaq[] = [
  {
    question: "What does a web development company actually do?",
    answer:
      "A web development company designs, builds, and maintains websites and web apps for businesses. That usually includes UI/UX design, front end and back end coding, online store setup, and ongoing site maintenance.",
    links: [
      { href: "/web-development-services", label: "Web development services" },
      { href: "/custom-web-development", label: "Custom web development company services" },
      { href: "/saas-development", label: "Cloud-based web development services (SaaS)" },
    ],
  },
  {
    question: "How much do web development services cost in the USA?",
    answer:
      "It depends on the project. A custom website usually starts in the low five figures. Web apps, SaaS platforms, and larger online stores cost more, depending on how complex the project is and how long it takes.",
    links: [
      { href: "/faqs/how-to-choose-web-development-company", label: "How to choose the best web development company" },
      { href: "/blogs/best-web-development-companies", label: "Comparing top web development companies" },
    ],
  },
  {
    question:
      "What is the difference between custom website development and using a website builder?",
    answer:
      "Custom web development means your site is built specifically for your business, with full control over how it looks and performs. Website builders like Wix or Squarespace use templates, which are easier to start with but more limited as your business grows.",
  },
  {
    question: "Do you build online stores on platforms other than Shopify?",
    answer:
      "Yes. We build stores on Shopify, Shopify Plus, WooCommerce, Magento, and fully custom setups, depending on what fits your products and how big you plan to grow.",
  },
  {
    question: "Do you work with businesses in New York and other US cities?",
    answer:
      "Yes. We work with businesses across the United States, and each city page covers the local market, services, and pricing in more detail.",
    links: [
      { href: "/locations/web-development-company-new-york", label: "NYC web development company" },
      { href: "/locations/web-development-company-philadelphia", label: "Philadelphia web development company" },
      { href: "/locations/web-development-company-denver", label: "Denver web development company" },
      { href: "/locations", label: "All US cities we serve" },
    ],
  },
  {
    question: "How long does a web development project take?",
    answer:
      "Most websites take about 6 to 10 weeks. Web apps and SaaS platforms usually take longer, depending on how many features are involved.",
  },
];

function FAQItem({
  faq,
  index,
  isOpen,
  onToggle,
}: {
  faq: HomeFaq;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {

  return (
    <div
      data-reveal
      style={{ "--reveal-i": index % 3 } as React.CSSProperties}
      className="group border-b border-ink/10 last:border-none"
    >
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-start justify-between gap-4 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        aria-expanded={isOpen}
      >
        <span className="flex items-start gap-4">
          <span className="mt-0.5 text-xs font-semibold text-primary">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="text-sm font-semibold text-ink sm:text-base">{faq.question}</span>
        </span>
        <span
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded transition-colors ${
            isOpen ? "bg-primary/10 text-primary" : "text-primary group-hover:bg-primary/5"
          }`}
          aria-hidden="true"
        >
          {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
        </span>
      </button>

      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
        inert={!isOpen}
      >
        <div className={isOpen ? "overflow-hidden" : "overflow-hidden"}>
          <div className="pb-6 pl-9 pr-8">
            <p className="text-sm leading-relaxed text-ink-soft">
              {faq.answer}
            </p>
            {faq.links && (
              <ul className="mt-3 space-y-1.5 text-sm">
                {faq.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="font-medium text-primary underline-offset-2 hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);


  const faqPageSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section id="faq" className="relative py-20 md:py-28 bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema) }}
      />

      <div className="layout-container px-4 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
          {/* Left: heading, contact line, image */}
          <div data-reveal>
            <p className="mb-4 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-primary">FAQ</p>
            <h2 className="text-[clamp(2.2rem,1.4rem+3vw,3.4rem)] leading-[1.05] text-ink">
              Common <em>Questions</em>
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">
              Everything you need to know about working with ClickMasters.
            </p>
            <p className="mt-6 text-sm text-ink-soft">
              Still have questions?{" "}
              <Link href="/contact" className="font-semibold text-primary underline-offset-4 hover:underline">
                Get in touch
              </Link>
            </p>
            <div data-reveal="image" className="relative mt-8 hidden aspect-[16/10] overflow-hidden rounded-lg sm:block">
              <Image
                src="/images/clients/glass-shard.png"
                alt=""
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                quality={90}
                className="object-cover"
              />
            </div>
          </div>

          {/* Right: accordion */}
          <div>
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                faq={faq}
                index={index}
                isOpen={openIndex === index}
                onToggle={() => setOpenIndex(openIndex === index ? null : index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}