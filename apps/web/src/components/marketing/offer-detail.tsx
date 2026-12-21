import { Check, type LucideIcon } from "lucide-react";
import type * as React from "react";

import { Section } from "@/components/layout/section";
import { Breadcrumb, type BreadcrumbItem } from "@/components/marketing/breadcrumb";
import { CtaBand, type CtaBandProps } from "@/components/marketing/cta-band";
import { OfferGrid, type OfferItem } from "@/components/marketing/offer-grid";
import { Reveal } from "@/components/studio/reveal";
import { PageHeader } from "@/components/marketing/page-header";

export type OfferDetailProps = {
  icon: LucideIcon;
  eyebrow: string;
  title: string;
  summary: string;
  description: string;
  breadcrumb: { label: string; items: BreadcrumbItem[] };
  lists: { title: string; items: string[] }[];
  /** Free text block (e.g. "Who is it for?"). */
  aside?: { title: string; text: string };
  related: { title: string; linkLabel: string; items: OfferItem[] };
  cta: CtaBandProps;
  /** Status shown under the title (e.g. "In development" for a SaaS product). */
  badge?: string;
  /** Decorative illustration of the page header. */
  illustration?: React.ReactNode;
};

/** Detail page of a solution or a service. */
export function OfferDetail(props: OfferDetailProps) {
  const { icon: Icon } = props;
  return (
    <>
      <PageHeader
        eyebrow={props.eyebrow}
        title={props.title}
        lead={props.summary}
        before={<Breadcrumb label={props.breadcrumb.label} items={props.breadcrumb.items} />}
        illustration={props.illustration}
      >
        {props.badge ? (
          <p className="w-fit rounded-full bg-accent px-3 py-1 font-mono text-xs tracking-wide text-accent-foreground uppercase">
            {props.badge}
          </p>
        ) : null}
      </PageHeader>

      <Section spacing="tight">
        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-6">
          <Reveal className="flex flex-col gap-10 rounded-[clamp(1.25rem,2vw,2rem)] border border-border bg-card p-6 shadow-card sm:p-10">
            <div className="flex items-start gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-inverse text-primary-on-inverse">
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <p className="text-lg">{props.description}</p>
            </div>
            {props.aside ? (
              <div className="flex flex-col gap-3 border-t border-border pt-8">
                <h2 className="text-heading-lg font-semibold">{props.aside.title}</h2>
                <p className="text-muted-foreground">{props.aside.text}</p>
              </div>
            ) : null}
          </Reveal>
          <Reveal step={1} className="lg:sticky lg:top-28">
            <div
              data-variant="inverse"
              className="relative isolate flex flex-col gap-10 overflow-hidden rounded-[clamp(1.25rem,2vw,2rem)] bg-inverse p-6 text-inverse-foreground sm:p-10"
            >
              <div aria-hidden="true" className="pattern-blueprint absolute inset-0 -z-10 opacity-30" />
              {props.lists.map((list) => (
                <CheckList key={list.title} title={list.title} items={list.items} />
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      {props.related.items.length > 0 ? (
        <Section aria-label={props.related.title}>
          <h2 className="mb-10 text-display-md font-semibold sm:text-display-lg">{props.related.title}</h2>
          <OfferGrid items={props.related.items} linkLabel={props.related.linkLabel} />
        </Section>
      ) : null}

      <CtaBand {...props.cta} />
    </>
  );
}

function CheckList({ title, items }: { title: string; items: string[] }): React.ReactNode {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-heading-lg font-semibold">{title}</h2>
      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary-ink in-data-[variant=inverse]:text-primary-on-inverse" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
