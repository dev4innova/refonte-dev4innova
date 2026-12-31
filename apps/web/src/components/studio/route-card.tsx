import { ArrowRight } from "lucide-react";
import type * as React from "react";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export type RouteCardProps = {
  href: React.ComponentProps<typeof Link>["href"];
  title: string;
  text: string;
  /** Visible call to action (decorative: the title is the only link). */
  action: string;
  headingLevel?: "h2" | "h3";
  /** Graphite card (footer) or a card that follows the page theme. */
  surface?: "inverse" | "theme";
  className?: string;
};

/** A way to get in touch (contact, diagnostic): the whole card is one link. */
export function RouteCard({
  href,
  title,
  text,
  action,
  headingLevel: Heading = "h3",
  surface = "inverse",
  className,
}: RouteCardProps) {
  const inverse = surface === "inverse";
  return (
    <div
      data-slot="route-card"
      data-spotlight=""
      className={cn(
        "spotlight group/route relative flex flex-col gap-2 rounded-frame border p-6",
        "transition-[border-color,transform,box-shadow] duration-base ease-standard hover:-translate-y-0.5",
        "has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2",
        inverse
          ? "border-inverse-border bg-inverse-elevated text-inverse-foreground hover:border-primary-on-inverse has-[a:focus-visible]:outline-primary-on-inverse"
          : "border-border bg-card text-card-foreground shadow-card hover:border-primary/40 hover:shadow-frame has-[a:focus-visible]:outline-ring",
        className,
      )}
    >
      <Heading className="font-heading text-heading-sm font-semibold">
        <Link
          href={href}
          className="after:absolute after:inset-0 after:rounded-frame focus-visible:outline-none"
        >
          {title}
        </Link>
      </Heading>
      <p
        className={cn(
          "text-sm",
          inverse ? "text-inverse-muted-foreground" : "text-muted-foreground",
        )}
      >
        {text}
      </p>
      <span
        aria-hidden="true"
        className={cn(
          "mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold",
          inverse ? "text-primary-on-inverse" : "text-primary-ink",
        )}
      >
        {action}
        <ArrowRight className="size-4 transition-transform duration-base ease-out-soft group-hover/route:translate-x-1 group-has-[a:focus-visible]/route:translate-x-1" />
      </span>
    </div>
  );
}
