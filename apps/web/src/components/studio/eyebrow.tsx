import type * as React from "react";

import { cn } from "@/lib/utils";

export type EyebrowProps = React.ComponentProps<"p"> & {
  /** Section index shown before the label ("01"), in the secondary color. Decorative: it
   * is not part of the accessible name when the eyebrow is a heading. */
  index?: string;
  /** Rendered element: a paragraph by default, a heading when the eyebrow names the section. */
  as?: "p" | "span" | "h2" | "h3";
};

/**
 * Overline as a small pill (doc 11): a red dot, an optional index and the label. Themed by the
 * semantic tokens; graphite variant inside `data-variant="inverse"` surfaces.
 */
export function Eyebrow({ index, as: Tag = "p", className, children, ...props }: EyebrowProps) {
  return (
    <Tag
      data-slot="eyebrow"
      className={cn(
        "inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card/80 py-1 pr-3 pl-2.5",
        "text-[0.8125rem] leading-5 font-medium text-foreground/80 shadow-card backdrop-blur",
        "in-data-[variant=inverse]:border-inverse-border in-data-[variant=inverse]:bg-inverse-elevated in-data-[variant=inverse]:text-inverse-foreground",
        className,
      )}
      {...props}
    >
      <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-primary" />
      {index ? (
        <span
          aria-hidden="true"
          data-slot="eyebrow-index"
          className="font-mono text-[11px] text-muted-foreground in-data-[variant=inverse]:text-inverse-muted-foreground"
        >
          {index}
        </span>
      ) : null}
      {children}
    </Tag>
  );
}
