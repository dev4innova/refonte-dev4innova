"use client";

import { useEffect, useRef } from "react";
import type * as React from "react";

import { prefersReducedMotion } from "@/components/motion/scroll-engine";
import { cn } from "@/lib/utils";

export type SceneClockProps = {
  /** Loop duration, in seconds. */
  loop?: number;
  /** False keeps the scene still (e.g. a pillar that is not on stage). */
  active?: boolean;
  className?: string;
  children: React.ReactNode;
};

/** Which cues are on at time `t` of the loop (pure, tested): `at` ≤ t < `until`. */
export function cueIsOn(t: number, at: number, until: number): boolean {
  return t >= at && t < until;
}

/**
 * Timeline of a motion-design scene, in the manner of a video composition: every descendant
 * with `data-at` (seconds) gets `data-on` from that time until `data-until` (default: just
 * before the loop ends, so that the scene clears and replays). CSS animates the change
 * (`[data-clock]` rules in src/app/globals.css). Continuous animations (pulses, packets) run
 * only while `data-playing` is set: the scene is on screen, active and the tab is shown.
 *
 * Without JavaScript or under reduced motion the clock never starts: every cue stays in its
 * final, visible state and nothing moves.
 */
export function SceneClock({ loop = 9, active = true, className, children }: SceneClockProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || prefersReducedMotion()) return;
    const cues = Array.from(root.querySelectorAll<HTMLElement | SVGElement>("[data-at]")).map((element) => ({
      element,
      at: Number(element.dataset.at),
      until: element.dataset.until ? Number(element.dataset.until) : loop - 0.7,
      on: false,
    }));
    root.dataset.clock = "";
    let visible = false;
    let frame = 0;
    let origin = 0;

    const tick = (now: number) => {
      if (!origin) origin = now;
      const t = ((now - origin) / 1000) % loop;
      for (const cue of cues) {
        const on = cueIsOn(t, cue.at, cue.until);
        if (on !== cue.on) {
          cue.on = on;
          cue.element.toggleAttribute("data-on", on);
        }
      }
      frame = requestAnimationFrame(tick);
    };
    const update = () => {
      const playing = active && visible && !document.hidden;
      root.toggleAttribute("data-playing", playing);
      if (playing && !frame) {
        origin = 0;
        frame = requestAnimationFrame(tick);
      } else if (!playing && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      update();
    });
    io.observe(root);
    document.addEventListener("visibilitychange", update);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
      if (frame) cancelAnimationFrame(frame);
      delete root.dataset.clock;
      root.removeAttribute("data-playing");
      for (const cue of cues) cue.element.removeAttribute("data-on");
    };
  }, [loop, active]);

  return (
    <div ref={ref} data-slot="scene-clock" className={cn(className)}>
      {children}
    </div>
  );
}
