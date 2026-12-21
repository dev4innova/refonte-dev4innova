/**
 * One scroll loop for every scroll-linked effect (Scrub, header auto-hide): a single passive
 * listener, at most one update per animation frame. Lenis drives the native scroll position,
 * so the same loop serves smooth and native scrolling.
 */
export type ScrollListener = (scrollY: number, viewportHeight: number) => void;

const listeners = new Set<ScrollListener>();
let scheduled = false;

function run() {
  scheduled = false;
  const y = window.scrollY;
  const vh = window.innerHeight;
  for (const listener of listeners) listener(y, vh);
}

function schedule() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(run);
}

export function onScroll(listener: ScrollListener): () => void {
  listeners.add(listener);
  if (listeners.size === 1) {
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
  }
  schedule();
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    }
  };
}

/** True under reduced motion, and where media queries cannot be evaluated (no motion then). */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
