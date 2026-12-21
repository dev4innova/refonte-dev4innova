import type * as React from "react";

import { cn } from "@/lib/utils";

export type TextSegment = { text: string; accent?: boolean };

/** Splits a title into segments, the accent (a substring of the title) set apart. */
export function accentSegments(text: string, accent?: string): TextSegment[] {
  const at = accent ? text.indexOf(accent) : -1;
  if (!accent || at < 0) return [{ text }];
  return [
    { text: text.slice(0, at) },
    { text: accent, accent: true },
    { text: text.slice(at + accent.length) },
  ].filter((segment) => segment.text.length > 0);
}

/**
 * Renders a title word by word, each word in a mask so it can rise into place: on load
 * (`play="load"`, pure CSS) or when an enclosing Reveal with variant "words" scrolls into
 * view. The text stays plain for assistive technologies and search engines; the words keep
 * their normal spaces (and non-breaking spaces), so lines wrap as before.
 */
export function SplitWords({
  segments,
  play,
  delay = 0,
  className,
}: {
  segments: TextSegment[];
  play?: "load";
  /** Extra delay before the first word, in ms (load only). */
  delay?: number;
  className?: string;
}) {
  // Words are built across segments: a piece that follows without whitespace (an accent
  // followed by its punctuation) joins the previous word, so the accessible name keeps it
  // attached ("IA." and not "IA .").
  const words: TextSegment[][] = [];
  let glue = false;
  for (const segment of segments) {
    for (const part of segment.text.split(/([ \t\n]+)/)) {
      if (part === "") continue;
      if (/^[ \t\n]+$/.test(part)) {
        glue = false;
        continue;
      }
      const piece = { text: part, accent: segment.accent };
      const last = words.at(-1);
      if (glue && last) last.push(piece);
      else words.push([piece]);
      glue = true;
    }
  }
  const nodes: React.ReactNode[] = [];
  words.forEach((pieces, i) => {
    if (i > 0) nodes.push(" ");
    nodes.push(
      <span key={i} className="split-mask">
        <span className="split-word" style={{ "--i": i } as React.CSSProperties}>
          {pieces.map((piece, p) =>
            piece.accent ? (
              <span key={p} className="accent-serif">
                {piece.text}
              </span>
            ) : (
              piece.text
            ),
          )}
        </span>
      </span>,
    );
  });
  return (
    <span
      data-slot="split-words"
      className={cn(play === "load" && "split-load", className)}
      style={delay ? ({ "--split-delay": `${delay}ms` } as React.CSSProperties) : undefined}
    >
      {nodes}
    </span>
  );
}
