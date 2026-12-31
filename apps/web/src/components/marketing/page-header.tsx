import type * as React from "react";

import { Section } from "@/components/layout/section";
import { SplitWords, accentSegments } from "@/components/motion/split-words";
import { Eyebrow } from "@/components/studio/eyebrow";
import { cn } from "@/lib/utils";

export type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  /** Segment of the title set in the italic serif accent (its own message). */
  accent?: string;
  lead?: string;
  /** Rendered above the eyebrow (breadcrumb). */
  before?: React.ReactNode;
  /** Actions or extra content below the lead. */
  children?: React.ReactNode;
  /** Decorative illustration shown on the right from 1024 px, in a black block. */
  illustration?: React.ReactNode;
  className?: string;
};

/**
 * Header of every public page with its single <h1> (night studio direction, doc 10): engineering
 * grid and red glow, mono eyebrow with a live dot, display title, lead and an optional
 * illustration in a dark rounded block. Entrance line by line (opacity and transform, still under reduced motion).
 */
export function PageHeader({
  eyebrow,
  title,
  accent,
  lead,
  before,
  children,
  illustration,
  className,
}: PageHeaderProps) {
  return (
    <Section className={cn("relative overflow-hidden pt-12 pb-6 sm:pt-16 sm:pb-8", className)}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black_40%,transparent)]"
      >
        <div className="hero-grid absolute inset-0" />
        <div className="absolute -top-48 right-[-15%] size-[40rem] rounded-full bg-primary/15 blur-3xl" />
      </div>
      <div
        className={cn(
          "relative grid items-center gap-10",
          illustration ? "lg:grid-cols-[7fr_5fr] lg:gap-12" : undefined,
        )}
      >
        <div className="flex max-w-3xl flex-col gap-6">
          {before}
          {eyebrow ? (
            <Eyebrow className="rise">
              <span aria-hidden="true" className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-primary/70 motion-reduce:animate-none" />
                <span className="relative size-2 rounded-full bg-primary" />
              </span>
              {eyebrow}
            </Eyebrow>
          ) : null}
          <h1 className="text-display-lg font-bold tracking-tight sm:text-display-xl">
            <SplitWords play="load" delay={80} segments={accentSegments(title, accent)} />
          </h1>
          {lead ? (
            <p className="rise max-w-2xl text-body-lg text-muted-foreground [animation-delay:160ms]">{lead}</p>
          ) : null}
          {children}
        </div>
        {illustration ? (
          <div
            data-slot="page-header-illustration"
            data-variant="inverse"
            className="rise hidden w-full max-w-md justify-self-end rounded-[clamp(1.5rem,2.5vw,2.5rem)] border border-white/10 bg-inverse p-6 lg:block [animation-delay:200ms]"
          >
            {illustration}
          </div>
        ) : null}
      </div>
    </Section>
  );
}
