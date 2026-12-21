import type { LucideIcon } from "lucide-react";

import { Reveal } from "@/components/studio/reveal";
import { cn } from "@/lib/utils";

export type FeatureItem = { key: string; title: string; text: string; icon?: LucideIcon };

const COLUMNS = {
  2: "sm:grid-cols-2",
  3: "md:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
} as const;

/**
 * List of short features (topics, values, formats) as paper cards: mono index, optional icon
 * in a black tile, title and text. Cards lift on hover and arrive in a cascade (Reveal).
 * Headings are h3: the list sits under a section h2.
 */
export function FeatureList({
  items,
  columns = 3,
  className,
}: {
  items: FeatureItem[];
  columns?: keyof typeof COLUMNS;
  className?: string;
}) {
  return (
    <ul data-slot="feature-list" className={cn("grid gap-4 sm:gap-5", COLUMNS[columns], className)}>
      {items.map(({ key, title, text, icon: Icon }, index) => (
        <li key={key} className="flex">
          <Reveal step={index} className="flex w-full">
            <div
              className={cn(
                "group/feature relative flex w-full flex-col gap-4 overflow-hidden rounded-frame border border-border bg-card p-6 shadow-card sm:p-7",
                "transition-[transform,box-shadow,border-color] duration-base ease-out-soft",
                "hover:-translate-y-1 hover:border-foreground/25 hover:shadow-elevated",
              )}
            >
              <div className="flex items-center justify-between gap-4">
                {Icon ? (
                  <span className="grid size-11 place-items-center rounded-xl bg-inverse text-primary-on-inverse transition-transform duration-base ease-out-soft group-hover/feature:-rotate-6">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                ) : (
                  <span aria-hidden="true" className="h-px w-10 bg-primary" />
                )}
                <span aria-hidden="true" className="font-mono text-xs text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="text-heading-sm font-semibold">{title}</h3>
              <p className="text-muted-foreground">{text}</p>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-primary transition-transform duration-slow ease-out-soft group-hover/feature:scale-x-100"
              />
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
