import { ArrowUpRight } from "lucide-react";
import type * as React from "react";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type Href = React.ComponentProps<typeof Link>["href"];

/**
 * Main call to action of the developer-studio direction: a pill with a red round arrow that
 * turns on hover. Ink pill on paper ("ink"), paper pill on a black block ("paper").
 */
export function PillLink({
  href,
  children,
  tone = "ink",
  className,
}: {
  href: Href;
  children: React.ReactNode;
  tone?: "ink" | "paper";
  className?: string;
}) {
  return (
    <Link
      href={href}
      data-slot="pill-link"
      className={cn(
        "group/cta inline-flex min-h-13 items-center justify-between gap-4 rounded-full py-2 pr-2 pl-6 font-medium",
        "transition-transform duration-base ease-out-soft hover:-translate-y-0.5",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        tone === "ink" ? "bg-foreground text-background" : "bg-background text-foreground",
        className,
      )}
    >
      {children}
      <span className="grid size-9 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-base ease-out-soft group-hover/cta:rotate-45">
        <ArrowUpRight aria-hidden="true" className="size-4" />
      </span>
    </Link>
  );
}
