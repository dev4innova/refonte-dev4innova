import { UserRound } from "lucide-react";
import type * as React from "react";
import { Suspense } from "react";

import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/layout/container";
import { MobileNav } from "@/components/layout/mobile-nav";
import { NavLinks, NavLinksList } from "@/components/layout/nav-links";
import type { NavItem, NavLabels } from "@/components/layout/types";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export type SiteHeaderProps = {
  items: NavItem[];
  labels: NavLabels;
  /** Main call to action (e.g. Contact). */
  cta?: NavItem;
  /** Slot for the language switcher (TASK-036). */
  localeSwitcher?: React.ReactNode;
  /** Link to the client area (TASK-044), shown as an icon button. */
  account?: NavItem;
  /** Slot for the light / dark switch (public pages only, doc 11). */
  themeToggle?: React.ReactNode;
};

/**
 * Sticky floating header (doc 11): a translucent rounded bar with the logo, the main navigation,
 * the actions and a burger menu below xl. Light by default; graphite in the dark theme and on
 * pages marked `data-header-overlay` (CSS only, see the dark scope in src/styles/tokens.css).
 */
export function SiteHeader({
  items,
  labels,
  cta,
  localeSwitcher,
  account,
  themeToggle,
}: SiteHeaderProps) {
  return (
    <header data-slot="site-header" className="sticky top-0 z-40 h-header pt-3">
      <Container>
        <div
          data-slot="header-bar"
          className="relative flex h-14 items-center justify-between gap-2 overflow-hidden rounded-full border border-border/80 bg-background/80 pr-2 pl-4 shadow-card backdrop-blur-xl supports-[backdrop-filter]:bg-background/65 sm:gap-4 sm:pl-5"
        >
          <Link
            href="/"
            aria-label={labels.home}
            className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            <Logo responsive />
          </Link>

          <nav aria-label={labels.navigation} className="hidden xl:block">
            <Suspense fallback={<NavLinksList items={items} pathname={null} />}>
              <NavLinks items={items} />
            </Suspense>
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            {themeToggle}
            {localeSwitcher}
            {account ? (
              <Button
                asChild
                variant="ghost"
                size="icon"
                className="hidden sm:inline-flex"
              >
                <Link
                  href={account.href}
                  aria-label={account.label}
                  title={account.label}
                >
                  <UserRound aria-hidden="true" className="size-5" />
                </Link>
              </Button>
            ) : null}
            {cta ? (
              <Button
                asChild
                size="sm"
                className="hidden rounded-full sm:inline-flex"
              >
                <Link href={cta.href}>{cta.label}</Link>
              </Button>
            ) : null}
            <MobileNav
              items={items}
              labels={labels}
              cta={cta}
              account={account}
            />
          </div>
          <span
            aria-hidden="true"
            className="scroll-progress absolute inset-x-6 bottom-0 h-px bg-primary"
          />
        </div>
      </Container>
    </header>
  );
}
