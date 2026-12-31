"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

import type { CoreHandle, CoreMode } from "./hero-core";
import { onScroll, prefersReducedMotion } from "./scroll-engine";

export type HeroCanvasProps = { className?: string };

function webglAvailable(): boolean {
  try {
    const probe = document.createElement("canvas");
    return Boolean(probe.getContext("webgl2") ?? probe.getContext("webgl"));
  } catch {
    return false;
  }
}

function token(name: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

/** Current page theme (set on <html> by the theme script, see ThemeScript). */
export function pageMode(): CoreMode {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

/** Point colors for a theme: ivory light on graphite, graphite ink on white. */
function paletteOf(mode: CoreMode) {
  return {
    signal: token("--d4i-red-500"),
    light: token(mode === "dark" ? "--d4i-ivory" : "--d4i-graphite-900"),
    steel: token(mode === "dark" ? "--d4i-steel-500" : "--d4i-steel-300"),
  };
}

/**
 * Decorative 3D core of the hero (ADR-0021). three.js is loaded after the page is
 * interactive, so it never delays the first paint; the canvas fades in on its first frame.
 * Draws only while visible and while the tab is shown; one still frame under reduced motion;
 * nothing at all without WebGL (the hero's CSS glow remains).
 */
export function HeroCanvas({ className }: HeroCanvasProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !webglAvailable()) return;
    const still = prefersReducedMotion();
    const host = canvas.closest("section") ?? canvas.parentElement ?? canvas;
    let core: CoreHandle | null = null;
    let frame = 0;
    let visible = true;
    let cancelled = false;
    const cleanups: Array<() => void> = [];

    const loop = (now: number) => {
      frame = 0;
      core?.render(now / 1000);
      if (!still && visible && !document.hidden) frame = requestAnimationFrame(loop);
    };
    const play = () => {
      if (!still && !frame && visible && !document.hidden) frame = requestAnimationFrame(loop);
    };

    const start = async () => {
      const { createCore } = await import("./hero-core");
      if (cancelled) return;
      const small = window.matchMedia("(max-width: 767px)").matches;
      core = createCore({
        canvas,
        quality: small || (navigator.hardwareConcurrency ?? 8) <= 4 ? "low" : "high",
        mode: pageMode(),
        colors: paletteOf(pageMode()),
      });

      // Follow the theme switch without rebuilding the scene.
      const themeObserver = new MutationObserver(() => {
        core?.theme(pageMode(), paletteOf(pageMode()));
        if (still) core?.render(12);
      });
      themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
      cleanups.push(() => themeObserver.disconnect());

      const resize = () => {
        const { width, height } = canvas.getBoundingClientRect();
        core?.resize(Math.max(1, Math.round(width)), Math.max(1, Math.round(height)));
        if (still) core?.render(12);
      };
      const observer = new ResizeObserver(resize);
      observer.observe(canvas);
      cleanups.push(() => observer.disconnect());
      resize();

      if (still) {
        core.render(12);
      } else {
        const onPointer = (event: PointerEvent) => {
          core?.pointer((event.clientX / window.innerWidth) * 2 - 1, (event.clientY / window.innerHeight) * 2 - 1);
        };
        if (window.matchMedia("(pointer: fine)").matches) {
          window.addEventListener("pointermove", onPointer, { passive: true });
          cleanups.push(() => window.removeEventListener("pointermove", onPointer));
        }
        cleanups.push(
          onScroll(() => {
            const rect = host.getBoundingClientRect();
            core?.scroll(Math.min(1, Math.max(0, -rect.top / Math.max(rect.height, 1))));
          }),
        );
        const io = new IntersectionObserver(([entry]) => {
          visible = Boolean(entry?.isIntersecting);
          play();
        });
        io.observe(canvas);
        cleanups.push(() => io.disconnect());
        const onVisibility = () => play();
        document.addEventListener("visibilitychange", onVisibility);
        cleanups.push(() => document.removeEventListener("visibilitychange", onVisibility));
        play();
      }
      canvas.dataset.ready = "";
    };

    // After the browser is idle (or soon after load): the 3D never competes with the content.
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(() => void start(), { timeout: 1200 })
      : window.setTimeout(() => void start(), 300);

    return () => {
      cancelled = true;
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      if (frame) cancelAnimationFrame(frame);
      for (const cleanup of cleanups) cleanup();
      core?.dispose();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      data-slot="hero-canvas"
      className={cn("hero-canvas pointer-events-none block size-full", className)}
    />
  );
}
