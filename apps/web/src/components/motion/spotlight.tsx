"use client";

import { useEffect } from "react";

/**
 * Pointer spotlight (doc 11): one delegated listener sets --spot-x / --spot-y on the
 * `[data-spotlight]` element under a fine pointer; the `.spotlight` CSS draws a soft light there.
 * Nothing on touch screens; purely decorative.
 */
export function Spotlight() {
  useEffect(() => {
    if (!window.matchMedia?.("(pointer: fine)").matches) return;
    let frame = 0;
    let last: PointerEvent | null = null;
    const update = () => {
      frame = 0;
      const target = last?.target instanceof Element ? last.target.closest<HTMLElement>("[data-spotlight]") : null;
      if (!target || !last) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty("--spot-x", `${last.clientX - rect.left}px`);
      target.style.setProperty("--spot-y", `${last.clientY - rect.top}px`);
    };
    const onMove = (event: PointerEvent) => {
      last = event;
      if (!frame) frame = requestAnimationFrame(update);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
