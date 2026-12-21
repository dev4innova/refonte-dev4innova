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
};

/**
 * Sticky site header: logo, main navigation, call to action, burger menu below xl (1280 px:
 * the full French navigation does not fit next to the actions at 1024 px).
 * Translucent ivory by default; translucent graphite on pages whose hero is marked
 * `data-header-overlay` (CSS only, see the dark scope in src/styles/tokens.css).
 */
export function SiteHeader({ items, labels, cta, localeSwitcher, account }: SiteHeaderProps) {
  return (
    <header
      data-slot="site-header"
      className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-background/70"
    >
      <Container className="flex h-header items-center justify-between gap-2 sm:gap-4">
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

        <div className="flex items-center gap-2">
          {localeSwitcher}
          {account ? (
            <Button asChild variant="ghost" size="icon" className="hidden sm:inline-flex">
              <Link href={account.href} aria-label={account.label} title={account.label}>
                <UserRound aria-hidden="true" className="size-5" />
              </Link>
            </Button>
          ) : null}
          {cta ? (
            <Button asChild size="sm" className="hidden sm:inline-flex">
              <Link href={cta.href}>{cta.label}</Link>
            </Button>
          ) : null}
          <MobileNav items={items} labels={labels} cta={cta} account={account} />
        </div>
      </Container>
      <span aria-hidden="true" className="scroll-progress absolute inset-x-0 -bottom-px h-0.5 bg-primary" />
    </header>
  );
}
