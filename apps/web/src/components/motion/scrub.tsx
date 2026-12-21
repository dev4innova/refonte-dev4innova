"use client";

import { useEffect, useRef } from "react";
import type * as React from "react";

import { onScroll, prefersReducedMotion } from "./scroll-engine";

export type ScrubProps = React.ComponentProps<"div"> & {
  /**
   * "enter": 0 when the top of the element reaches the bottom of the viewport, 1 when it
   * reaches `end` (fraction of the viewport height, from the top).
   * "reveal": 0 when the top reaches the bottom of the viewport, 1 when the element is fully
   * revealed (its bottom reaches the bottom of the viewport): footers.
   */
  mode?: "enter" | "reveal";
  end?: number;
  /** Measure the parent instead of the element: when the element itself moves with --scrub. */
  measure?: "self" | "parent";
};

/**
 * Exposes the scroll progress of its element as the CSS variable --scrub (0 to 1), for
 * scroll-linked transforms written in CSS (e.g. a block that grows as it enters). Without
 * JavaScript or under reduced motion the variable is never set: CSS falls back to 1, the
 * final state.
 */
export function Scrub({ mode = "enter", end = 0.3, measure = "self", ...props }: ScrubProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    const target = measure === "parent" ? element?.parentElement : element;
    if (!element || !target || prefersReducedMotion()) return;
    let previous = -1;
    const stop = onScroll((_, vh) => {
      const rect = target.getBoundingClientRect();
      const distance = mode === "reveal" ? Math.min(rect.height, vh) : vh * (1 - end);
      const raw = (vh - rect.top) / Math.max(distance, 1);
      const progress = Math.round(Math.min(1, Math.max(0, raw)) * 1000) / 1000;
      if (progress === previous) return;
      previous = progress;
      element.style.setProperty("--scrub", String(progress));
    });
    return () => {
      stop();
      element.style.removeProperty("--scrub");
    };
  }, [mode, end, measure]);

  return <div ref={ref} data-scrub={mode} {...props} />;
}
