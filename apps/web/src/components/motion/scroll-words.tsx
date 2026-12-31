import { cn } from "@/lib/utils";

import { Scrub } from "./scrub";
import type { TextSegment } from "./split-words";

export type ScrollWordsProps = {
  segments: TextSegment[];
  className?: string;
};

/**
 * Statement that lights up word by word as it scrolls into view (`--scrub` drives the color of
 * each word, `.scroll-words` in src/app/globals.css). Both end colors meet the contrast
 * ratio, so the text stays readable at every step; without JavaScript or under reduced motion
 * every word is lit.
 */
export function ScrollWords({ segments, className }: ScrollWordsProps) {
  const words = segments.flatMap((segment) =>
    segment.text
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => ({ word, accent: Boolean(segment.accent) })),
  );
  return (
    <Scrub end={0.25} className="scroll-words">
      <p className={className} style={{ ["--n" as string]: words.length }}>
        {words.map(({ word, accent }, index) => (
          <span key={index}>
            <span className={cn("sw", accent && "accent-serif")} style={{ ["--i" as string]: index }}>
              {word}
            </span>
            {index < words.length - 1 ? " " : null}
          </span>
        ))}
      </p>
    </Scrub>
  );
}
