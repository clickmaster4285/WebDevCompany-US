"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { withGsapNear } from "@/lib/gsap";
import { HeroBrowserScene } from "./HeroBrowserScene";

function MagneticButton({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick?: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let cachedRect: DOMRect | null = null;

    const updateRect = () => {
      if (el) cachedRect = el.getBoundingClientRect();
    };

    const onMove = (e: MouseEvent) => {
      requestAnimationFrame(() => {
        if (!cachedRect) updateRect();
        const r = cachedRect!;
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
      });
    };

    const onLeave = () => {
      requestAnimationFrame(() => {
        el.style.transform = "";
      });
    };

    el.addEventListener("mousemove", onMove, { passive: true });
    el.addEventListener("mouseleave", onLeave, { passive: true });
    window.addEventListener("scroll", updateRect, { passive: true });
    window.addEventListener("resize", updateRect, { passive: true });

    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("scroll", updateRect);
      window.removeEventListener("resize", updateRect);
    };
  }, []);

  return (
    <button
      ref={ref}
      onClick={onClick}
      className="group inline-flex items-center gap-3 rounded-full bg-violet px-6 sm:px-8 py-4 text-sm sm:text-base font-medium text-white transition-all duration-300 ease-out violet-glow hover:bg-blue-600 hover:shadow-[0_40px_100px_-20px_var(--violet)] hover:-translate-y-0.5 hover:scale-105 min-h-[48px] min-w-[48px] cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background"
    >
      {children}
    </button>
  );
}

export function CtaSection() {
  const root = useRef<HTMLElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const router = useRouter();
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
            <span className="whitespace-nowrap sm:whitespace-normal">
              {"Let's build something".split(" ").map((w, i) => (
                <span
                  key={i}
                  className="inline-block overflow-hidden align-top mr-[0.2em]"
                >
                  <span className="cta-line inline-block">{w}</span>
                </span>
              ))}
            </span>

            <br />

            <span className="inline-block overflow-hidden align-top">
              <span className="cta-line inline-block text-violet-soft italic">
                exceptional.
              </span>
            </span>
          </h2>
        </div>

        <div ref={scene} className="mx-auto mt-12 md:mt-20 aspect-5/4 w-full max-w-215">
          <HeroBrowserScene />
        </div>

        <div className="flex justify-center mt-8 md:mt-10">
          <MagneticButton onClick={() => router.push("/contact")}>
            Send brief →
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}