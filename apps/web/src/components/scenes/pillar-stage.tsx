"use client";

import { useEffect, useRef, useState } from "react";
import type * as React from "react";

import { onScroll } from "@/components/motion/scroll-engine";
import { cn } from "@/lib/utils";

import { SceneClock } from "./scene-clock";

export type PillarStageProps = {
  /** One scene per step, in the order of the `[data-pillar-step]` blocks of the section. */
  scenes: React.ReactNode[];
  /** Short mono markers of the steps (I, II, III). */
  markers: string[];
  className?: string;
};

/** Index of the step whose block crosses the middle of the viewport (pure, tested). */
export function activeStep(tops: number[], viewportHeight: number): number {
  const middle = viewportHeight / 2;
  let active = 0;
  tops.forEach((top, index) => {
    if (top <= middle) active = index;
  });
  return active;
}

/**
 * Sticky stage of the offer section on large screens: the text of each pillar scrolls in the
 * page flow (every link stays reachable), the stage beside it plays the scene of the pillar
 * being read and replays it from the start each time it comes back.
 */
export function PillarStage({ scenes, markers, className }: PillarStageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = ref.current?.closest("section");
    if (!section) return;
    const steps = Array.from(section.querySelectorAll<HTMLElement>("[data-pillar-step]"));
    if (steps.length === 0) return;
    return onScroll((_, vh) => {
      setActive(activeStep(steps.map((step) => step.getBoundingClientRect().top), vh));
    });
  }, []);

  return (
    <div ref={ref} data-slot="pillar-stage" data-active={active} className={cn("relative", className)}>
      <div className="grid">
        {scenes.map((scene, index) => (
          <div
            key={index}
            data-stage-scene=""
            data-current={index === active ? "" : undefined}
            className="stage-scene col-start-1 row-start-1 self-center"
          >
            <SceneClock active={index === active}>{scene}</SceneClock>
          </div>
        ))}
      </div>
      <ol aria-hidden="true" className="mt-6 flex list-none items-center gap-3 p-0 font-mono text-xs">
        {markers.map((marker, index) => (
          <li key={marker} className="flex flex-1 items-center gap-3">
            <span className={index === active ? "text-inverse-foreground" : "text-inverse-muted-foreground"}>
              {marker}
            </span>
            <span className="relative h-px flex-1 overflow-hidden bg-inverse-border">
              <span
                className={cn(
                  "absolute inset-0 origin-left bg-primary transition-transform duration-700 ease-out-soft",
                  index <= active ? "scale-x-100" : "scale-x-0",
                )}
              />
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
