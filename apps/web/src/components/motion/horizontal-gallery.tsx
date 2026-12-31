"use client";

import { useEffect, useRef, useState } from "react";
import type * as React from "react";

import { cn } from "@/lib/utils";

import { onScroll, prefersReducedMotion } from "./scroll-engine";

export type HorizontalGalleryProps = {
  /** Accessible name of the scrollable region. */
  label: string;
  /** Heading block shown above the track (pinned with it on large screens). */
  intro?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
};

/** Horizontal offset of the track for a vertical progress in [0, 1] (pure, tested). */
export function trackOffset(progress: number, distance: number): number {
  return -Math.round(Math.min(1, Math.max(0, progress)) * distance);
}

/**
 * Gallery that turns the vertical scroll into a horizontal travel on large screens: the
 * section is pinned while its track slides by. Elsewhere, under reduced motion and without
 * JavaScript, it is a plain horizontal scroller with snap points, reachable by keyboard.
 * Focusing a card scrolls the page to the point where that card is in view.
 */
export function HorizontalGallery({ label, intro, className, children }: HorizontalGalleryProps) {
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const host = outer.current;
    const rail = track.current;
    if (!host || !rail || prefersReducedMotion()) return;
    const query = window.matchMedia("(min-width: 1024px)");
    let distance = 0;
    let stop: (() => void) | null = null;

    const measure = () => {
      distance = Math.max(0, rail.scrollWidth - window.innerWidth);
      host.style.height = `${distance + window.innerHeight}px`;
    };
    const onFocus = (event: FocusEvent) => {
      const card = (event.target as HTMLElement).closest<HTMLElement>("[data-gallery-item]");
      if (!card || distance === 0) return;
      const progress = Math.min(1, card.offsetLeft / Math.max(rail.scrollWidth - card.offsetWidth, 1));
      const top = host.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + progress * distance, behavior: "instant" });
    };
    const enable = () => {
      setPinned(true);
      measure();
      rail.addEventListener("focusin", onFocus);
      window.addEventListener("resize", measure);
      stop = onScroll(() => {
        const rect = host.getBoundingClientRect();
        const progress = -rect.top / Math.max(rect.height - window.innerHeight, 1);
        rail.style.transform = `translate3d(${trackOffset(progress, distance)}px, 0, 0)`;
      });
    };
    const disable = () => {
      setPinned(false);
      stop?.();
      stop = null;
      rail.removeEventListener("focusin", onFocus);
      window.removeEventListener("resize", measure);
      host.style.removeProperty("height");
      rail.style.removeProperty("transform");
    };
    const apply = () => (query.matches ? enable() : disable());
    apply();
    query.addEventListener("change", apply);
    return () => {
      query.removeEventListener("change", apply);
      disable();
    };
  }, []);

  return (
    <div ref={outer} data-slot="horizontal-gallery" data-pinned={pinned ? "" : undefined} className={cn("relative", className)}>
      <div
        className={cn(
          "flex flex-col gap-10",
          pinned && "sticky top-0 h-svh justify-center overflow-hidden",
        )}
      >
        {intro}
        <div
          role="region"
          aria-label={label}
          tabIndex={pinned ? undefined : 0}
          className={cn(
            "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
            !pinned && "snap-x snap-mandatory overflow-x-auto overscroll-x-contain pb-4",
          )}
        >
          <div ref={track} className="gallery-track flex w-max gap-5 will-change-transform lg:gap-8">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
