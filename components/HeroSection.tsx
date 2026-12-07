"use client";

import { useEffect, useRef } from "react";
import heroVideo from "@/public/assets/hero.mp4";
import Link from "next/link";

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
          <track kind="captions" srcLang="en" label="English" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 layout-container px-4 sm:px-6 md:px-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        {/* Left Column */}
        <div>
          <h1
            className="font-bold text-white text-[clamp(2rem,1.25rem+3.2vw,4rem)] leading-[1.1] tracking-tight text-left"
          >
            {/* Line 1 */}
            <span className="block overflow-hidden pb-[0.12em]">
              <span className="inline-block">
                <span className="text-white">Web development company </span>
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.12em]">
              <span className="inline-block">
                <span className="text-white">for US businesses</span>
              </span>
            </span>
          </h1>

          <p className="hero-rise mt-6 text-white/90 text-xl sm:text-2xl md:text-3xl leading-tight font-medium text-left">
            <span className="text-primary">ClickMasters</span> is a{" "}
            <span className="text-primary/80">web development company in USA</span>{" "}
            helping ambitious brands build websites, web applications, and online
            stores that feel effortless and are built to last.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            {/* Start a project button */}
            <a
              href="tel:+13252024074"
              onMouseMove={handleMouseMove}
              style={{ "--x": "50%", "--y": "50%" } as React.CSSProperties}
              className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-primary to-violet px-6 py-4 text-sm font-medium text-white transition-all duration-300 ease-out hover:from-blue-600 hover:to-purple-600 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/25 hover:scale-105 min-h-[48px] sm:px-7 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background"
            >
              <span
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(200px circle at var(--x) var(--y), rgba(255, 255, 255, 0.25), transparent 80%)",
                }}
              />
              <span className="relative z-10">Call +1 325 202 4074</span>
              <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1 group-hover:scale-110 group-hover:text-blue-200">
                →
              </span>
            </a>

            {/* See selected work button */}
            <Link
              href="#work"
              onMouseMove={handleMouseMove}
              style={{ "--x": "50%", "--y": "50%" } as React.CSSProperties}
              className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full border border-white/15 px-6 py-4 text-sm font-medium text-white/80 transition-all duration-300 ease-out hover:bg-primary hover:text-white hover:border-primary hover:-translate-y-0.5 hover:scale-105 min-h-[48px] sm:px-7 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background"
            >
              <span
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(200px circle at var(--x) var(--y), rgba(255, 255, 255, 0.2), transparent 80%)",
                }}
              />
              <span className="relative z-10">See selected work</span>
            </Link>
          </div>

          <div className="hero-reveal mt-16 grid max-w-lg grid-cols-3 gap-6">
            {[
              { val: "Call", label: "+1 325 202 4074", href: "tel:+13252024074", highlight: true },
              { val: "Work", label: "Case studies", href: "/case-studies", highlight: false },
              { val: "3", label: "US · UK · PK", href: "/contact", highlight: true },
            ].map((item) => (
              <Link key={item.label} href={item.href}>
                <div
                  className={`text-2xl font-semibold md:text-3xl ${
                    item.highlight ? "text-primary" : "text-white"
                  }`}
                >
                  {item.val}
                </div>
                <div className="mt-2 text-xs uppercase tracking-widest text-white/50">
                  {item.label}
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div className="hero-reveal">
          <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-6 md:p-8">
            <p className="text-lg sm:text-xl font-medium text-white">
              Ready to create something{" "}
              <span className="text-primary">unforgettable</span>?
            </p>
            <form
              className="mt-6 space-y-4"
              onSubmit={(e) => e.preventDefault()}
            >
              <div>
                <label htmlFor="hero-name" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-white/60">
                  Name
                </label>
                <input
                  id="hero-name"
                  type="text"
                  className="w-full rounded-xl bg-white/10 px-4 py-4 text-white placeholder:text-white/40 border border-white/5 focus:border-primary/50 focus:outline-none focus:bg-white/15 transition-all min-h-[48px]"
                  placeholder="Name"
                />
              </div>
              <div>
                <label htmlFor="hero-email" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-white/60">
                  Email
                </label>
                <input
                  id="hero-email"
                  type="email"
                  className="w-full rounded-xl bg-white/10 px-4 py-4 text-white placeholder:text-white/40 border border-white/5 focus:border-primary/50 focus:outline-none focus:bg-white/15 transition-all min-h-[48px]"
                  placeholder="Email"
                />
              </div>
              <div>
                <label htmlFor="hero-phone" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-white/60">
                  Phone number
                </label>
                <input
                  id="hero-phone"
                  type="tel"
                  className="w-full rounded-xl bg-white/10 px-4 py-4 text-white placeholder:text-white/40 border border-white/5 focus:border-primary/50 focus:outline-none focus:bg-white/15 transition-all min-h-[48px]"
                  placeholder="Phone number"
                />
              </div>
              <div>
                <label htmlFor="hero-details" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-white/60">
                  Project details
                </label>
                <textarea
                  id="hero-details"
                  className="w-full rounded-xl bg-white/10 px-4 py-4 text-white placeholder:text-white/40 border border-white/5 focus:border-primary/50 focus:outline-none focus:bg-white/15 transition-all min-h-[100px]"
                  rows={3}
                  placeholder="Project details"
                />
              </div>
              
              {/* Submit Button with Spotlight Effect */}
              <button
                type="submit"
                onMouseMove={handleMouseMove}
                className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-primary to-violet hover:from-blue-600 hover:to-purple-600 hover:shadow-lg hover:shadow-primary/25 py-4 text-white font-medium transition-all duration-300 ease-out hover:-translate-y-0.5 hover:scale-105 min-h-[48px] focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background cursor-pointer"
                style={{ "--x": "50%", "--y": "50%" } as React.CSSProperties}
              >
                <span
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(200px circle at var(--x) var(--y), rgba(255, 255, 255, 0.25), transparent 80%)",
                  }}
                />
                <span className="relative z-10">Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}