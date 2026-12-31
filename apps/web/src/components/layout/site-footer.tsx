import { ArrowUp, ArrowUpRight, FileText, Gauge, Mail, type LucideIcon } from "lucide-react";
import type * as React from "react";

import { LogoMark } from "@/components/brand/logo";
import { Container } from "@/components/layout/container";
import type { NavItem } from "@/components/layout/types";
import { Magnetic } from "@/components/motion/magnetic";
import { RevealTitle } from "@/components/motion/reveal-title";
import { Scrub } from "@/components/motion/scrub";
import { Reveal } from "@/components/studio/reveal";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export type FooterColumn = {
  title: string;
  links: NavItem[];
};

/** A way to get in touch, recalled at the top of the footer (contact, diagnostic). */
export type FooterRoute = NavItem & {
  text: string;
  /** Visible call to action (decorative: the title is the link). */
  action: string;
};

/** Round shortcut of the footer: an internal page, shown as an icon with its label as name. */
export type FooterShortcut = NavItem & { icon: "contact" | "diagnostic" | "quote" };

export type SiteFooterProps = {
  /** Positioning line, e.g. "Studio de développement IA". */
  tagline: string;
  description?: string;
  columns: FooterColumn[];
  legalLinks: NavItem[];
  /** e.g. "© 2026 DEV4INNOVA. Tous droits réservés." */
  copyright: string;
  /** aria-label of the footer navigation landmark. */
  navigationLabel: string;
  /** Heading of the contact band ("Un projet, une question ?") and its routes. */
  routesTitle?: string;
  routes?: FooterRoute[];
  /** Large round call to action of the contact band ("Démarrer un projet"). */
  start?: NavItem;
  /** Round shortcuts (contact, diagnostic, quote) and their list label. */
  shortcuts?: FooterShortcut[];
  shortcutsLabel?: string;
  /** Accessible name of the "back to top" link. */
  backToTop?: string;
  /** Colophon: how this site is built. */
  colophon?: string;
};

const SHORTCUT_ICONS: Record<FooterShortcut["icon"], LucideIcon> = {
  contact: Mail,
  diagnostic: Gauge,
  quote: FileText,
};

const linkClasses =
  "rounded-sm text-inverse-muted-foreground transition-colors duration-fast ease-standard hover:text-inverse-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-on-inverse";

/** Round outline button that fills with red from the bottom on hover. */
const roundClasses = cn(
  "group/round relative isolate grid size-12 place-items-center overflow-hidden rounded-full border border-inverse-border text-inverse-foreground md:size-14",
  "transition-colors duration-500 hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-on-inverse",
  "before:absolute before:inset-0 before:-z-10 before:translate-y-full before:rounded-full before:bg-primary-ink before:transition-transform before:duration-500 before:ease-[var(--ease-expo-out)] hover:before:translate-y-0",
);

const WORDMARK = "Dev4Innova";

/**
 * Developer-studio footer, on near-black with an animated grain. It is revealed like a
 * curtain (its content catches up with the scroll), opens with the contact band (large title
 * rising word by word, the two routes and a large magnetic round call to action), then the
 * round shortcuts, the link columns, a giant wordmark whose letters rise one by one, and the
 * legal bar with the colophon. All motion stops under reduced motion.
 */
export function SiteFooter({
  tagline,
  description,
  columns,
  legalLinks,
  copyright,
  navigationLabel,
  routesTitle,
  routes = [],
  start,
  shortcuts = [],
  shortcutsLabel,
  backToTop,
  colophon,
}: SiteFooterProps) {
  return (
    <footer
      data-slot="site-footer"
      data-variant="inverse"
      className="grain-animated relative isolate overflow-hidden border-t border-inverse-border bg-inverse-deep text-inverse-foreground"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-64 left-1/2 -z-10 size-[44rem] -translate-x-1/2 rounded-full bg-primary/15 blur-3xl"
      />
      <Scrub mode="reveal" measure="parent" className="footer-curtain">
        {routes.length > 0 ? (
          // Hidden on pages that already end with the same two routes (CtaBand, homepage).
          <Container data-slot="footer-routes" className="pt-16 md:pt-24">
            <div className="grid gap-12 border-b border-inverse-border pb-14 md:pb-20 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
              <div className="flex flex-col gap-10">
                {routesTitle ? (
                  <RevealTitle
                    className="font-heading text-display-lg font-semibold text-balance sm:text-display-xl"
                    segments={[{ text: routesTitle }]}
                  />
                ) : null}
                <ul className="grid list-none gap-0 p-0 md:grid-cols-2 md:gap-8">
                  {routes.map((route, index) => (
                    <li key={route.href} className="flex">
                      <Reveal step={index} className="flex w-full">
                        <div
                          data-slot="route-card"
                          className="group/route relative flex w-full flex-col gap-2 border-t border-inverse-border py-6 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-primary-on-inverse"
                        >
                          <h3 className="flex items-center justify-between gap-4 font-heading text-heading-lg font-semibold">
                            <Link href={route.href} className="after:absolute after:inset-0 focus-visible:outline-none">
                              {route.label}
                            </Link>
                            <span
                              aria-hidden="true"
                              className="grid size-10 shrink-0 place-items-center rounded-full border border-inverse-border transition-[transform,background-color,border-color] duration-500 ease-[var(--ease-expo-out)] group-hover/route:rotate-45 group-hover/route:border-primary group-hover/route:bg-primary-ink"
                            >
                              <ArrowUpRight className="size-4" />
                            </span>
                          </h3>
                          <p className="max-w-md text-sm text-inverse-muted-foreground">{route.text}</p>
                          <span aria-hidden="true" className="font-mono text-xs tracking-wide text-primary-on-inverse uppercase">
                            {route.action}
                          </span>
                        </div>
                      </Reveal>
                    </li>
                  ))}
                </ul>
              </div>
              {start ? (
                <Magnetic strength={0.35} className="justify-self-start lg:justify-self-end">
                  <Link
                    href={start.href}
                    data-slot="footer-start"
                    className="group/start relative grid size-40 place-items-center rounded-full bg-primary-ink text-center font-heading text-lg font-semibold text-primary-foreground transition-transform duration-500 ease-[var(--ease-expo-out)] hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-on-inverse sm:size-48"
                  >
                    <span className="flex flex-col items-center gap-2 px-6">
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-6 transition-transform duration-500 ease-[var(--ease-expo-out)] group-hover/start:rotate-45"
                      />
                      {start.label}
                    </span>
                  </Link>
                </Magnetic>
              ) : null}
            </div>
          </Container>
        ) : null}

        <Container className="flex flex-col gap-14 py-14 md:py-16">
          {shortcuts.length > 0 || backToTop ? (
            <div className="flex flex-wrap items-center justify-between gap-6">
              <ul aria-label={shortcutsLabel} className="flex list-none flex-wrap gap-3 p-0">
                {shortcuts.map((shortcut) => {
                  const Icon = SHORTCUT_ICONS[shortcut.icon];
                  return (
                    <li key={shortcut.href}>
                      <Link href={shortcut.href} aria-label={shortcut.label} title={shortcut.label} className={roundClasses}>
                        <Icon aria-hidden="true" className="size-5" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
              {backToTop ? (
                <a
                  href="#main-content"
                  className="group/round inline-flex items-center gap-4 font-mono text-xs tracking-wide text-inverse-muted-foreground uppercase transition-colors hover:text-inverse-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-on-inverse"
                >
                  {backToTop}
                  <span aria-hidden="true" className={roundClasses}>
                    <ArrowUp className="size-5 transition-transform duration-500 group-hover/round:-translate-y-0.5" />
                  </span>
                </a>
              ) : null}
            </div>
          ) : null}

          <div className="grid gap-12 md:grid-cols-[minmax(0,1.2fr)_minmax(0,2fr)]">
            <div className="flex max-w-sm flex-col gap-4">
              <p className="font-heading text-heading-sm font-medium text-inverse-foreground">{tagline}</p>
              {description ? <p className="text-sm text-inverse-muted-foreground">{description}</p> : null}
            </div>

            <nav aria-label={navigationLabel} className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              {columns.map((column) => (
                <div key={column.title} className="flex flex-col gap-4">
                  <h2 className="font-mono text-eyebrow font-medium text-inverse-muted-foreground uppercase">
                    {column.title}
                  </h2>
                  <ul className="flex flex-col gap-3 text-sm">
                    {column.links.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} className={linkClasses}>
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
        </Container>

        <Container aria-hidden="true">
          <Reveal variant="words">
            <p
              data-slot="footer-wordmark"
              className="flex items-end gap-[0.12em] overflow-clip font-heading whitespace-nowrap text-[clamp(2.25rem,0.2rem+12.5vw,12rem)] leading-[0.85] font-bold tracking-[-0.055em] text-inverse-foreground select-none"
            >
              <LogoMark className="mb-[0.06em] h-[0.92em] w-auto wordmark-char" style={{ "--i": 0 } as React.CSSProperties} />
              <span className="pb-[0.04em]">
                {[...WORDMARK].map((char, index) => (
                  <span
                    key={index}
                    className={cn("wordmark-char", char === "4" && "text-primary-on-inverse")}
                    style={{ "--i": index + 1 } as React.CSSProperties}
                  >
                    {char}
                  </span>
                ))}
              </span>
            </p>
          </Reveal>
        </Container>

        <div className="mt-8 border-t border-inverse-border">
          <Container className="flex flex-col gap-4 py-6 font-mono text-xs tracking-wide text-inverse-muted-foreground uppercase lg:flex-row lg:items-center lg:justify-between">
            <p>{copyright}</p>
            {colophon ? <p className="normal-case tracking-normal">{colophon}</p> : null}
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClasses}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </div>
      </Scrub>
    </footer>
  );
}
