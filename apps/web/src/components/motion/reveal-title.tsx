import type * as React from "react";

import { Reveal } from "@/components/studio/reveal";

import { SplitWords, type TextSegment } from "./split-words";

/**
 * Section title that rises word by word when it scrolls into view (Reveal "words" around
 * SplitWords). The heading keeps its id, level and plain-text accessible name.
 */
export function RevealTitle({
  as: Heading = "h2",
  id,
  className,
  segments,
}: {
  as?: "h1" | "h2" | "h3";
  id?: string;
  className?: string;
  segments: TextSegment[];
}): React.ReactNode {
  return (
    <Reveal variant="words">
      <Heading id={id} className={className}>
        <SplitWords segments={segments} />
      </Heading>
    </Reveal>
  );
}
