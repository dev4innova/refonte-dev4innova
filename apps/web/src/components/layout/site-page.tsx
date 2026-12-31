import type * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Themed scope of the public site (doc 11): light by default, dark when the visitor picks the
 * dark theme (`<html data-theme="dark">`, ThemeToggle). The dark tokens apply only inside this
 * scope (`.theme-site`, src/styles/tokens.css): the client area and the back office stay light.
 */
export function SitePage({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div data-slot="site-page" className={cn("theme-site relative isolate bg-background text-foreground", className)}>
      {children}
    </div>
  );
}
