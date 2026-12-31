import type * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Dark scope of the public site ("night studio", doc 10): redefines the semantic tokens
 * (`.theme-night`, src/styles/tokens.css) so that every component renders on graphite, turns the
 * site header graphite (`data-header-overlay`) and gives illustrations their dark palette
 * (`data-variant="inverse"`).
 */
export function NightPage({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      data-slot="night-page"
      data-header-overlay=""
      data-variant="inverse"
      className={cn("theme-night relative isolate bg-background text-foreground", className)}
    >
      {children}
    </div>
  );
}
