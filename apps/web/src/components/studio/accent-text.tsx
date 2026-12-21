import type * as React from "react";

/**
 * Renders a translated title with one segment in the italic serif accent (developer-studio
 * direction). The accent is a substring of the title, given by its own message so that the
 * title stays plain text (metadata, aria-label); when it is missing or not found, the title
 * is rendered as is.
 */
export function AccentText({ text, accent }: { text: string; accent?: string }): React.ReactNode {
  const at = accent ? text.indexOf(accent) : -1;
  if (!accent || at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <span data-slot="accent" className="accent-serif">
        {accent}
      </span>
      {text.slice(at + accent.length)}
    </>
  );
}
