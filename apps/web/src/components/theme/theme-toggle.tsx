"use client";

import { Moon, Sun } from "lucide-react";
import type * as React from "react";
import { useSyncExternalStore } from "react";

import { prefersReducedMotion } from "@/components/motion/scroll-engine";
import { cn } from "@/lib/utils";

/** localStorage key of the visitor's choice (read before paint by THEME_SCRIPT). */
export const THEME_STORAGE_KEY = "d4i-theme";

/**
 * Inline script run before the first paint: applies a stored dark choice so that the page never
 * flashes light. Light is the default (doc 11); the system preference is not followed.
 */
export const THEME_SCRIPT = `try{if(localStorage.getItem("${THEME_STORAGE_KEY}")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`;

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

const isDark = () => document.documentElement.dataset.theme === "dark";

/** Applies a theme to <html> and remembers it. */
export function applyTheme(dark: boolean) {
  const root = document.documentElement;
  if (dark) root.dataset.theme = "dark";
  else delete root.dataset.theme;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, dark ? "dark" : "light");
  } catch {
    // Private mode: the choice lasts for the page only.
  }
}

/**
 * Light / dark switch of the public site (hidden outside SitePage by CSS). A toggle button
 * (aria-pressed = dark theme on); the new theme is revealed from the button as a circle when the
 * browser supports view transitions and motion is allowed.
 */
export function ThemeToggle({ label, className }: { label: string; className?: string }) {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);

  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const next = !dark;
    if (!document.startViewTransition || prefersReducedMotion()) {
      applyTheme(next);
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const root = document.documentElement;
    root.style.setProperty("--theme-x", `${rect.left + rect.width / 2}px`);
    root.style.setProperty("--theme-y", `${rect.top + rect.height / 2}px`);
    document.startViewTransition(() => applyTheme(next));
  };

  return (
    <button
      type="button"
      data-slot="theme-toggle"
      aria-pressed={dark}
      aria-label={label}
      title={label}
      onClick={toggle}
      className={cn(
        "relative inline-grid size-10 place-items-center overflow-hidden rounded-full text-foreground/80",
        "transition-colors duration-base hover:bg-muted hover:text-foreground",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className,
      )}
    >
      <Sun aria-hidden="true" className="theme-icon-sun size-[1.15rem]" />
      <Moon aria-hidden="true" className="theme-icon-moon size-[1.15rem]" />
    </button>
  );
}
