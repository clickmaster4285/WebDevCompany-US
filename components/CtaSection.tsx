"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { withGsapNear } from "@/lib/gsap";
import { HeroBrowserScene } from "./HeroBrowserScene";

export function CtaSection() {
  const root = useRef<HTMLElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    return withGsapNear(el, ({ gsap }) => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        scene.current,
        { scale: 0.6, opacity: 0, y: 100 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          ease: "expo.out",
          scrollTrigger: {
            trigger: root.current,
            start: "top 80%",
            end: "center center",
            scrub: true,
          },
        },
      );

      gsap.from(".cta-line", {
        yPercent: 110,
        duration: 1,
        ease: "expo.out",
        stagger: 0.07,
        scrollTrigger: {
          trigger: root.current,
          start: "top 60%",
        },
      });
    }, root);

    return () => ctx.revert();
    });
  }, []);

  return (
    <section ref={root} id="contact" className="relative overflow-hidden py-12 md:py-20">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,oklch(0.62_0.21_295/0.18),transparent_60%)]" />
      </div>

      <div className="layout-container px-4 sm:px-6 md:px-10">
        <div className="text-center">
          <h2 className="text-display mx-auto max-w-none text-[clamp(2rem,6vw,7.2rem)] text-ink">
            {"Tell us about your project.".split(" ").map((w, i) => (
              <span key={i}>
                <span className="inline-block overflow-hidden align-top">
                  <span className="cta-line inline-block">{w}</span>
                </span>{" "}
              </span>
            ))}
            <br />
            <span className="inline-block overflow-hidden align-top">
              <span className="cta-line inline-block text-[0.6em] text-violet-soft italic">
                Get a plan and a free estimate.
              </span>
            </span>
          </h2>
        </div>

        <div ref={scene} className="mx-auto mt-12 md:mt-20 aspect-5/4 w-full max-w-215">
          <HeroBrowserScene />
        </div>

        <div className="flex justify-center mt-8 md:mt-10">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 rounded-full bg-violet px-6 sm:px-8 py-4 text-sm sm:text-base font-semibold text-white transition-all duration-300 ease-out violet-glow hover:bg-blue-600 hover:-translate-y-0.5 min-h-[48px] focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background"
          >
            Get a free estimate <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}