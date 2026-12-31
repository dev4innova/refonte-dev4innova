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
 * Closing call to action of a page (light studio direction, doc 11): a gradient stage with a
 * hairline grid, a slow red glow, a pointer spotlight and the pill action. Follows the page
 * theme. The footer does not repeat its contact routes on a page that has one (data-contact-panel).
 */
export function CtaBand({ title, text, actionLabel, href = "/contact", secondary }: CtaBandProps) {
  return (
    <Section data-contact-panel="" spacing="tight">
      <Scrub
        data-spotlight=""
        className="scrub-grow stage-backdrop spotlight px-6 py-12 shadow-frame sm:px-12 sm:py-16 lg:px-16"
      >
        <div
          aria-hidden="true"
          className="illu-breathe absolute -right-24 -bottom-40 -z-10 size-[28rem] rounded-full bg-primary/15 blur-3xl"
        />
        <div className="flex flex-col items-start gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex max-w-2xl flex-col gap-4">
            <span aria-hidden="true" className="h-px w-12 bg-primary" />
            <RevealTitle className="text-display-md font-semibold sm:text-display-lg" segments={[{ text: title }]} />
            {text ? <p className="text-body-lg text-muted-foreground">{text}</p> : null}
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center">
            <PillLink href={href}>{actionLabel}</PillLink>
            {secondary ? (
              <Link
                href={secondary.href}
                className="inline-flex min-h-13 items-center rounded-full border border-input bg-card/70 px-6 font-medium text-foreground transition-colors duration-base hover:border-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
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
