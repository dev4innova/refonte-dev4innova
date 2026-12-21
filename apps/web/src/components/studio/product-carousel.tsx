"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type * as React from "react";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export type ProductSlide = {
  key: string;
  /** Small caps label above the title (pillar or category). */
  kicker: string;
  title: string;
  /** Address shown in the browser bar of the frame. */
  url: string;
  image: { src: string; alt: string; width: number; height: number };
  href: React.ComponentProps<typeof Link>["href"];
};

export type ProductCarouselProps = {
  slides: ProductSlide[];
  labels: {
    region: string;
    previous: string;
    next: string;
    /** Template with [current] and [total], e.g. "Produit [current] sur [total]". */
    slide: string;
    demo: string;
    open: string;
  };
  /** Milliseconds between automatic advances; 0 disables them. */
  interval?: number;
};

/**
 * Hero carousel of real product screenshots, drawn as a deck of browser windows.
 * Arrows, keyboard (← →) and swipe; advances on its own and stops while hovered or focused,
 * and never under reduced motion. Only transform and opacity change: no layout shift.
 */
export function ProductCarousel({ slides, labels, interval = 6000 }: ProductCarouselProps) {
  const [index, setIndex] = useState(0);
  const [hold, setHold] = useState(false);
  const touch = useRef<number | null>(null);
  const total = slides.length;

  const slideLabel = (current: number) =>
    labels.slide.replace("[current]", String(current)).replace("[total]", String(total));
  const go = useCallback((step: number) => setIndex((value) => (value + step + total) % total), [total]);

  useEffect(() => {
    if (!interval || hold || total < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => go(1), interval);
    return () => window.clearTimeout(timer);
  }, [index, hold, interval, total, go]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label={labels.region}
      data-slot="product-carousel"
      className="relative"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHold(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") go(1);
        if (event.key === "ArrowLeft") go(-1);
      }}
      onTouchStart={(event) => {
        touch.current = event.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        const start = touch.current;
        const end = event.changedTouches[0]?.clientX;
        if (start !== null && end !== undefined && Math.abs(end - start) > 40) go(end < start ? 1 : -1);
        touch.current = null;
      }}
    >
      <div className="relative aspect-[16/11] w-full">
        {slides.map((slide, position) => {
          // 0 = front, 1 = next card behind, 2 = the one after; the rest waits hidden behind.
          const depth = (position - index + total) % total;
          const front = depth === 0;
          return (
            <div
              key={slide.key}
              role="group"
              aria-roledescription="slide"
              aria-label={slideLabel(position + 1)}
              aria-hidden={!front}
              inert={!front}
              data-depth={depth}
              className={cn(
                "absolute inset-0 origin-bottom transition-[transform,opacity] duration-700 ease-out-soft will-change-transform",
                depth > 2 && "pointer-events-none opacity-0",
              )}
              style={{
                transform: `translate3d(0, ${-depth * 22}px, 0) scale(${1 - depth * 0.06})`,
                opacity: depth > 2 ? 0 : 1 - depth * 0.28,
                zIndex: total - depth,
              }}
            >
              <article className="flex h-full flex-col overflow-hidden rounded-frame bg-inverse text-inverse-foreground shadow-frame ring-1 ring-black/5">
                <div className="flex items-center gap-1.5 border-b border-inverse-border px-4 py-2.5">
                  <span aria-hidden="true" className="size-2.5 rounded-full bg-primary-on-inverse" />
                  <span aria-hidden="true" className="size-2.5 rounded-full bg-inverse-border" />
                  <span aria-hidden="true" className="size-2.5 rounded-full bg-inverse-border" />
                  <span className="mx-auto rounded-full bg-inverse-elevated px-3 py-0.5 font-mono text-[11px] text-inverse-muted-foreground">
                    {slide.url}
                  </span>
                </div>
                <div className="relative min-h-0 flex-1 overflow-hidden bg-background">
                  <Image
                    src={slide.image.src}
                    alt={slide.image.alt}
                    width={slide.image.width}
                    height={slide.image.height}
                    sizes="(min-width: 1024px) 46vw, 92vw"
                    priority={position === 0}
                    className={cn(
                      "size-full object-cover object-top transition-transform duration-[1200ms] ease-out-soft",
                      front ? "scale-100" : "scale-105",
                    )}
                  />
                </div>
                <div className="flex items-end justify-between gap-4 px-5 py-4">
                  <div className="flex flex-col gap-1">
                    <p className="font-mono text-[11px] tracking-[0.2em] text-inverse-muted-foreground uppercase">
                      {slide.kicker} · {labels.demo}
                    </p>
                    <h3 className="font-heading text-heading-lg font-semibold">{slide.title}</h3>
                  </div>
                  <Link
                    href={slide.href}
                    aria-label={`${labels.open} : ${slide.title}`}
                    className="group/open grid size-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-base ease-out-soft hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-on-inverse"
                  >
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-5 transition-transform duration-base ease-out-soft group-hover/open:translate-x-0.5 group-hover/open:-translate-y-0.5"
                    />
                  </Link>
                </div>
              </article>
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <CarouselButton label={labels.previous} onClick={() => go(-1)}>
          <ArrowLeft aria-hidden="true" className="size-4" />
        </CarouselButton>
        <div className="flex items-center gap-2" aria-hidden="true">
          {slides.map((slide, position) => (
            <span
              key={slide.key}
              className={cn(
                "relative h-1.5 overflow-hidden rounded-full bg-foreground/15 transition-[width] duration-500 ease-out-soft",
                position === index ? "w-8" : "w-1.5",
              )}
            >
              {position === index && interval && !hold ? (
                // Progress until the next automatic advance (restarts with each slide).
                <span
                  key={index}
                  className="carousel-progress absolute inset-y-0 left-0 bg-primary"
                  style={{ animationDuration: `${interval}ms` }}
                />
              ) : position === index ? (
                <span className="absolute inset-0 bg-primary" />
              ) : null}
            </span>
          ))}
        </div>
        <CarouselButton label={labels.next} onClick={() => go(1)}>
          <ArrowRight aria-hidden="true" className="size-4" />
        </CarouselButton>
      </div>
      {/* Announced only while the visitor drives the carousel, not at each automatic advance. */}
      <p className="sr-only" aria-live={hold ? "polite" : "off"}>
        {slideLabel(index + 1)} : {slides[index]?.title}
      </p>
    </section>
  );
}

function CarouselButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid size-11 place-items-center rounded-full border border-border bg-card text-foreground shadow-card transition-[transform,background-color] duration-base ease-out-soft hover:-translate-y-0.5 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:translate-y-0"
    >
      {children}
    </button>
  );
}
