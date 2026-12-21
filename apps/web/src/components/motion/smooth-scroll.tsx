"use client";

import Lenis from "lenis";
import { useEffect } from "react";

import { usePathname } from "@/i18n/navigation";

import { onScroll, prefersReducedMotion } from "./scroll-engine";

/** Distance scrolled before the header may hide, and the movement that toggles it. */
const HIDE_AFTER = 480;
const THRESHOLD = 6;

/**
 * Site-wide motion: inertial smooth scrolling (Lenis, wheel only: touch and keyboard keep
 * their native behaviour) and a header that hides while scrolling down and comes back on the
 * way up. Both are off when the user prefers reduced motion. Lenis pauses while a dialog
 * locks the page (body[data-scroll-locked], set by Radix).
 */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ lerp: 0.11, anchors: { offset: -96 }, autoRaf: true, stopInertiaOnNavigate: true });

    const body = document.body;
    const sync = () => (body.hasAttribute("data-scroll-locked") ? lenis.stop() : lenis.start());
    const observer = new MutationObserver(sync);
    observer.observe(body, { attributes: true, attributeFilter: ["data-scroll-locked"] });

    return () => {
      observer.disconnect();
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const root = document.documentElement;
    let last = window.scrollY;
    const stop = onScroll((y) => {
      const header = document.querySelector<HTMLElement>('[data-slot="site-header"]');
      const delta = y - last;
      if (Math.abs(delta) < THRESHOLD) return;
      last = y;
      // Never hide the header while it holds the keyboard focus.
      const hide = delta > 0 && y > HIDE_AFTER && !header?.contains(document.activeElement);
      root.toggleAttribute("data-header-hidden", hide);
    });
    return () => {
      stop();
      root.removeAttribute("data-header-hidden");
    };
  }, []);

  // A new page starts with the header visible.
  useEffect(() => {
    document.documentElement.removeAttribute("data-header-hidden");
  }, [pathname]);

  return null;
}
