/**
 * Runs `start` once, when `el` comes within `rootMargin` of the viewport.
 * Returns a function that cancels the wait.
 *
 * Used to defer heavy below-the-fold work (the three.js scenes) so it is not
 * downloaded and evaluated while the page is still loading.
 */
export function whenNearViewport(
  el: Element,
  start: () => void,
  rootMargin = "300px",
): () => void {
  if (typeof IntersectionObserver === "undefined") {
    start();
    return () => {};
  }
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();
        start();
      }
    },
    { rootMargin },
  );
  observer.observe(el);
  return () => observer.disconnect();
}
