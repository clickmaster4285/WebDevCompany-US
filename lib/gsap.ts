import { whenNearViewport } from "@/lib/when-near-viewport";

type GsapModule = typeof import("gsap");
type ScrollTriggerModule = typeof import("gsap/ScrollTrigger");
export type GsapApi = {
  gsap: GsapModule["gsap"];
  ScrollTrigger: ScrollTriggerModule["ScrollTrigger"];
};

let loading: Promise<GsapApi> | null = null;

/**
 * Loads GSAP + ScrollTrigger on demand (one shared download) and registers
 * the plugin once. Kept out of the initial bundle: ScrollTrigger measures the
 * whole page when it starts, which was a large share of load-time
 * style/layout work on the homepage.
 */
export function loadGsap(): Promise<GsapApi> {
  if (!loading) {
    loading = Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        gsap.registerPlugin(ScrollTrigger);
        return { gsap, ScrollTrigger };
      },
    );
  }
  return loading;
}

/**
 * Runs `setup` with GSAP once `el` comes within `rootMargin` of the viewport.
 * `setup` may return a cleanup (e.g. `() => ctx.revert()`). After setup,
 * ScrollTrigger positions are refreshed so triggers created earlier account
 * for any pin spacing this section adds. Returns a cleanup for useEffect.
 */
export function withGsapNear(
  el: Element,
  setup: (api: GsapApi) => void | (() => void),
  rootMargin = "800px",
): () => void {
  let cancelled = false;
  let cleanup: void | (() => void);
  const stop = whenNearViewport(
    el,
    () => {
      loadGsap().then((api) => {
        if (cancelled) return;
        cleanup = setup(api);
        api.ScrollTrigger.refresh();
      });
    },
    rootMargin,
  );
  return () => {
    cancelled = true;
    stop();
    if (cleanup) cleanup();
  };
}
