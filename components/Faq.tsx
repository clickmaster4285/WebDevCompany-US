"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";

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

const BLUEPRINT_GRID: React.CSSProperties = {
  backgroundImage: `
    linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px),
    linear-gradient(to right, rgba(94,168,255,0.10) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(94,168,255,0.10) 1px, transparent 1px)
  `,
  backgroundSize: "16px 16px, 16px 16px, 96px 96px, 96px 96px",
  maskImage: "radial-gradient(ellipse 90% 70% at 50% 20%, black 30%, transparent 100%)",
  WebkitMaskImage: "radial-gradient(ellipse 90% 70% at 50% 20%, black 30%, transparent 100%)",
};


function CornerMarks() {
  return (
    <>
      <span className="pointer-events-none absolute left-0 top-0 h-2.5 w-2.5 border-l border-t border-primary/30" />
      <span className="pointer-events-none absolute right-0 top-0 h-2.5 w-2.5 border-r border-t border-primary/30" />
      <span className="pointer-events-none absolute bottom-0 left-0 h-2.5 w-2.5 border-b border-l border-primary/30" />
      <span className="pointer-events-none absolute bottom-0 right-0 h-2.5 w-2.5 border-b border-r border-primary/30" />
    </>
  );
}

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
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="group relative border-b border-white/10 last:border-none"
    >
      {/* active accent bar */}
      <span
        className={`absolute -left-4 top-0 h-full w-[2px] bg-primary transition-opacity duration-300 sm:-left-6 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      <button
        onClick={onToggle}
        className="relative flex w-full items-center justify-between gap-4 py-5 text-left transition-all duration-300 hover:pl-2 sm:py-6"
        aria-expanded={isOpen}
      >
        <div className="flex items-start gap-4">
          <span
            className={`mt-0.5 font-mono text-xs transition-colors duration-300 ${
              isOpen ? "text-primary" : "text-white/70 group-hover:text-primary"
            }`}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <span
            className="text-sm font-medium text-white/90 transition-colors duration-300 group-hover:text-white sm:text-base"
          >
            {faq.question}
          </span>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className={`shrink-0 border p-1.5 transition-colors duration-300 ${
            isOpen
              ? "border-primary/40 bg-primary/10"
              : "border-white/10 bg-white/5 group-hover:border-primary/30 group-hover:bg-primary/10"
          }`}
        >
          <ChevronDown
            className={`h-4 w-4 transition-colors duration-300 ${
              isOpen ? "text-primary" : "text-white/70 group-hover:text-primary"
            }`}
          />
        </motion.div>
      </button>

      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
        inert={!isOpen}
      >
        <div className={isOpen ? "overflow-hidden" : "overflow-hidden"}>
          <div className="pb-5 pl-10 pr-4 sm:pb-6 sm:pl-12">
            <p className="text-sm leading-relaxed text-white/80 sm:text-base">
              {faq.answer}
            </p>
            {faq.links && (
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
                {faq.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-primary underline-offset-2 hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function FAQSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-50px" });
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
    <section ref={sectionRef} id="faq" className="relative overflow-hidden py-16 md:py-24 bg-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema) }}
      />

      <div className="pointer-events-none absolute inset-0" style={BLUEPRINT_GRID} aria-hidden="true" />

      <div className="layout-container relative px-4 sm:px-6 md:px-10">
        <div className="mx-auto max-w-4xl">
          {/* Left — content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.5 }}
              className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.3em] text-primary/70"
            >
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary motion-safe:animate-pulse" />
              <span>FAQ</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl"
            >
              Common <span className="text-primary">Questions</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="mb-10 max-w-lg text-sm text-white/75 sm:text-base"
            >
              Everything you need to know about working with ClickMasters.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative border border-white/10 bg-white/[0.02] pl-4 pr-4 sm:pl-6 sm:pr-6"
            >
              <CornerMarks />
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
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8"
            >
              <p className="text-sm text-white/65">
                Still have questions?{" "}
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1 text-primary transition-colors hover:text-primary/80"
                >
                  Get in touch
                  <Sparkles className="h-3.5 w-3.5" />
                </Link>
              </p>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}