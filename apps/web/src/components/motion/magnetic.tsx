"use client";

import { useEffect, useRef } from "react";
import type * as React from "react";

import { prefersReducedMotion } from "./scroll-engine";

/**
 * Pulls its content towards the pointer while it hovers (strength: share of the distance to
 * the centre), then springs back. Precise pointers only, never under reduced motion.
 */
export function Magnetic({
  strength = 0.3,
  className,
  children,
}: {
  strength?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion() || !window.matchMedia("(pointer: fine)").matches) return;
    const move = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) * strength;
      const y = (event.clientY - rect.top - rect.height / 2) * strength;
      element.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    };
    const leave = () => {
      element.style.transform = "";
    };
    element.addEventListener("pointermove", move);
    element.addEventListener("pointerleave", leave);
    return () => {
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerleave", leave);
    };
  }, [strength]);

  return (
    <span ref={ref} data-slot="magnetic" className={className}>
      {children}
    </span>
  );
}
