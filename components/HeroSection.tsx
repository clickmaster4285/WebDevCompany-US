"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import heroVideo from "@/public/assets/hero.mp4";
import Link from "next/link";
import { submitLead } from "@/lib/leads";
import { track } from "@/lib/analytics";

// Dark poster matching the video tint
const POSTER_BASE64 =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1920' height='1080'%3E%3Crect fill='%230a0a0a' width='100%25' height='100%25'/%3E%3C/svg%3E";

// The hero's entrance is CSS-only (.hero-rise / .hero-reveal in globals.css)
// and must never depend on JavaScript. A previous GSAP intro set the headline,
// subheading, CTAs and form to opacity 0 when this component hydrated, which
// on slow phones happened ~10s after the server HTML was already showing,
// leaving only the background video on screen. The video is decorative.
export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // IntersectionObserver — only load/play video when hero scrolls into view.
  // Visitors who prefer reduced motion keep the static poster.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.preload = "auto";
          video.play().catch(() => {});
          observer.unobserve(video);
        }
      },
      { rootMargin: "200px 0px" }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  // Reusable handler for the spotlight effect
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="top"
      className="relative mx-auto flex flex-col items-center justify-center overflow-x-hidden max-w-full min-h-[100dvh] w-full pt-20 pb-16 px-4 sm:px-6 sm:pt-24 sm:pb-20 md:px-10"
    >
      {/* Background Layer */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <video
          ref={videoRef}
          width={1280}
          height={720}
          preload="metadata"
          loop
          muted
          playsInline
          poster={POSTER_BASE64}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ filter: "brightness(0.4)" }}
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 layout-container px-4 sm:px-6 md:px-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        {/* Left Column */}
        <div>
          <p className="hero-rise mb-5 text-xs font-medium uppercase tracking-[0.2em] text-white/75">
            USA web development company
          </p>
          <h1 className="font-bold text-white text-[clamp(2rem,1.25rem+3.2vw,4rem)] leading-[1.1] tracking-tight text-left">
            Custom web development that wins US customers
          </h1>

          <p className="hero-rise mt-6 text-white/90 text-lg sm:text-xl md:text-2xl leading-snug font-medium text-left">
            <span className="text-primary">ClickMasters</span> designs, builds and
            supports fast, secure websites, web applications and online stores
            for US startups and growing companies, with one point of contact
            from kickoff to launch.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#hero-form"
              onMouseMove={handleMouseMove}
              style={{ "--x": "50%", "--y": "50%" } as React.CSSProperties}
              className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-primary to-violet px-6 py-4 text-sm font-semibold text-white transition-all duration-300 ease-out hover:from-blue-600 hover:to-purple-600 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/25 min-h-[48px] sm:px-7 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background"
            >
              <span
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(200px circle at var(--x) var(--y), rgba(255, 255, 255, 0.25), transparent 80%)",
                }}
              />
              <span className="relative z-10">Get a free estimate</span>
              <span aria-hidden="true" className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>

            <Link
              href="#work"
              className="inline-flex items-center justify-center rounded-full border border-white/25 px-6 py-4 text-sm font-medium text-white transition-all duration-300 ease-out hover:bg-white/10 hover:border-white/40 min-h-[48px] sm:px-7 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background"
            >
              See our work
            </Link>
          </div>

          <p className="hero-reveal mt-6 text-sm text-white/75">
            Prefer to talk?{" "}
            <a href="tel:+13252024074" className="font-semibold text-white underline underline-offset-4 hover:text-primary">
              Call +1 325 202 4074
            </a>
          </p>
        </div>

        {/* Right Column */}
        <div className="hero-reveal">
          <HeroLeadForm />
        </div>
      </div>
    </section>
  );
}
const inputClass =
  "w-full rounded-xl bg-white/10 px-4 py-3.5 text-white placeholder:text-white/50 border border-white/15 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40 focus:bg-white/15 transition-all min-h-[48px]";
const labelClass =
  "mb-1.5 block text-xs font-medium uppercase tracking-wider text-white/75";

function HeroLeadForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot: real visitors never see or fill this field.
    if (String(data.get("company_website") || "").trim()) {
      setStatus("sent");
      form.reset();
      return;
    }

    setStatus("sending");
    setError("");
    const result = await submitLead({
      name: String(data.get("name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      phone: String(data.get("phone") || "").trim(),
      message: String(data.get("message") || "").trim(),
    });

    if (result.ok) {
      track("generate_lead", { form_id: "hero" });
      setStatus("sent");
      form.reset();
    } else {
      setStatus("error");
      setError(result.error);
    }
  };

  return (
    <div
      id="hero-form"
      className="scroll-mt-28 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-6 md:p-8"
    >
      <h2 className="text-lg sm:text-xl font-semibold text-white">
        Get a free project estimate
      </h2>
      <p className="mt-1 text-sm text-white/75">
        Share a few details and we&apos;ll get back to you with next steps and a free estimate.
      </p>

      {status === "sent" ? (
        <div role="status" className="mt-6 rounded-xl border border-primary/40 bg-primary/10 p-5 text-white">
          <p className="font-semibold">Thanks, your message is on its way.</p>
          <p className="mt-1 text-sm text-white/80">
            We&apos;ll reply by email or phone. Need us sooner? Call{" "}
            <a href="tel:+13252024074" className="underline underline-offset-4">+1 325 202 4074</a>.
          </p>
        </div>
      ) : (
        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="hero-name" className={labelClass}>Name</label>
            <input id="hero-name" name="name" type="text" required autoComplete="name" className={inputClass} placeholder="Jane Smith" />
          </div>
          <div>
            <label htmlFor="hero-email" className={labelClass}>Email</label>
            <input id="hero-email" name="email" type="email" required autoComplete="email" className={inputClass} placeholder="jane@company.com" />
          </div>
          <div>
            <label htmlFor="hero-phone" className={labelClass}>
              Phone <span className="normal-case tracking-normal text-white/60">(optional)</span>
            </label>
            <input id="hero-phone" name="phone" type="tel" autoComplete="tel" className={inputClass} placeholder="(555) 123-4567" />
          </div>
          <div>
            <label htmlFor="hero-details" className={labelClass}>Project details</label>
            <textarea id="hero-details" name="message" required rows={3} className={`${inputClass} min-h-[100px]`} placeholder="What do you want to build, and by when?" />
          </div>

          {/* Honeypot, hidden from people and assistive tech */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor="hero-company-website">Leave this field empty</label>
            <input id="hero-company-website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          {status === "error" && (
            <p role="alert" className="rounded-lg border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-100">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full rounded-xl bg-gradient-to-r from-primary to-violet py-4 font-semibold text-white transition-all duration-300 ease-out hover:from-blue-600 hover:to-purple-600 hover:shadow-lg hover:shadow-primary/25 min-h-[48px] focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background disabled:cursor-wait disabled:opacity-70 cursor-pointer"
          >
            {status === "sending" ? "Sending…" : "Get my free estimate"}
          </button>
          <p className="text-xs text-white/65">
            We use your details only to reply to this enquiry. See our{" "}
            <Link href="/privacy" className="underline underline-offset-2 hover:text-white">privacy policy</Link>.
          </p>
        </form>
      )}
    </div>
  );
}
