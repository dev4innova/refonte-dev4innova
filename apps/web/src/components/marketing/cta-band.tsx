import type * as React from "react";

import { Section } from "@/components/layout/section";
import { RevealTitle } from "@/components/motion/reveal-title";
import { Scrub } from "@/components/motion/scrub";
import { PillLink } from "@/components/studio/pill-link";
import { Link } from "@/i18n/navigation";

type Href = React.ComponentProps<typeof Link>["href"];

export type CtaBandProps = {
  title: string;
  text?: string;
  actionLabel: string;
  /** Defaults to the contact page. */
  href?: Href;
  /** Optional second, less prominent action (e.g. a quote request). */
  secondary?: { label: string; href: Href };
};

/**
 * Closing call to action of a page (developer-studio direction): a black rounded block on the
 * paper, with a blueprint grid, a slow red glow and the pill action. The footer does not
 * repeat its contact routes on a page that has one (data-contact-panel).
 */
export function CtaBand({ title, text, actionLabel, href = "/contact", secondary }: CtaBandProps) {
  return (
    <Section data-contact-panel="" spacing="tight">
      <Scrub
        data-variant="inverse"
        className="scrub-grow relative isolate overflow-hidden rounded-[clamp(1.5rem,3vw,2.75rem)] bg-inverse px-6 py-12 text-inverse-foreground sm:px-12 sm:py-16 lg:px-16"
      >
        <div aria-hidden="true" className="pattern-blueprint absolute inset-0 -z-10 opacity-40" />
        <div
          aria-hidden="true"
          className="illu-breathe absolute -right-24 -bottom-40 -z-10 size-[28rem] rounded-full bg-primary/35 blur-3xl"
        />
        <div className="flex flex-col items-start gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex max-w-2xl flex-col gap-4">
            <span aria-hidden="true" className="h-px w-12 bg-primary-on-inverse" />
            <RevealTitle className="text-display-md font-semibold tracking-tight sm:text-display-lg" segments={[{ text: title }]} />
            {text ? <p className="text-body-lg text-inverse-muted-foreground">{text}</p> : null}
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center">
            <PillLink href={href} tone="paper">
              {actionLabel}
            </PillLink>
            {secondary ? (
              <Link
                href={secondary.href}
                className="inline-flex min-h-13 items-center rounded-full border border-inverse-border px-6 font-medium text-inverse-foreground transition-colors duration-base hover:border-inverse-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {secondary.label}
              </Link>
            ) : null}
          </div>
        </div>
      </Scrub>
    </Section>
  );
}
