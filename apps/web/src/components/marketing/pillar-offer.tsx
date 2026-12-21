import { ArrowRight } from "lucide-react";

import { IllustrationPanel } from "@/components/illustrations/illustration";
import { SolutionIllustration, type SolutionIllustrationLabels } from "@/components/illustrations/solutions";
import { BentoCell, BentoGrid } from "@/components/studio/bento-grid";
import { Reveal } from "@/components/studio/reveal";
import { type PillarKey, PILLARS, solutionsOf, type SolutionSlug } from "@/config/offer";
import { Link } from "@/i18n/navigation";

export type PillarOfferProps = {
  pillar: PillarKey;
  title: string;
  summary: string;
  /** Shown for a pillar whose products are not released yet. */
  statusLabel?: string;
  items: Partial<Record<SolutionSlug, { title: string; summary: string }>>;
  labels: SolutionIllustrationLabels;
  linkLabel: string;
};

/**
 * One pillar of the offer: its numeral, title and summary, then its offerings as illustrated
 * cards; the whole card links to the offering page.
 */
export function PillarOffer({ pillar, title, summary, statusLabel, items, labels, linkLabel }: PillarOfferProps) {
  const meta = PILLARS.find((p) => p.key === pillar)!;
  const offerings = solutionsOf(pillar);
  const id = `pillar-${pillar}`;
  return (
    <section aria-labelledby={id} className="flex flex-col gap-8">
      <div className="grid gap-4 border-t border-border pt-8 lg:grid-cols-[5fr_7fr] lg:items-end">
        <div className="flex flex-col gap-3">
          <p className="font-mono text-sm text-primary-ink">{meta.numeral}</p>
          <h2 id={id} className="text-display-md font-bold">
            {title}
          </h2>
          {statusLabel && meta.status === "in-development" ? (
            <p className="w-fit rounded-full bg-accent px-2.5 py-0.5 font-mono text-[11px] tracking-wide text-accent-foreground uppercase">
              {statusLabel}
            </p>
          ) : null}
        </div>
        <p className="max-w-xl text-body-lg text-muted-foreground lg:justify-self-end">{summary}</p>
      </div>
      <BentoGrid className={offerings.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"}>
        {offerings.map(({ slug }, index) => (
          <BentoCell key={slug} size="md" className="md:col-span-3 lg:col-span-1">
            <Reveal step={index} className="flex h-full flex-col gap-4">
              <IllustrationPanel>
                <SolutionIllustration slug={slug} labels={labels} />
              </IllustrationPanel>
              <h3 className="font-heading text-heading-lg font-semibold">
                <Link href={{ pathname: "/solutions/[slug]", params: { slug } }} data-stretched>
                  {items[slug]?.title}
                </Link>
              </h3>
              <p className="text-muted-foreground">{items[slug]?.summary}</p>
              <span aria-hidden="true" className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-primary-ink">
                {linkLabel}
                <ArrowRight className="size-4 transition-transform duration-base ease-out-soft group-hover/cell:translate-x-1" />
              </span>
            </Reveal>
          </BentoCell>
        ))}
      </BentoGrid>
    </section>
  );
}
