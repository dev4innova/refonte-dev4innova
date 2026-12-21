import { ArrowRight, ArrowUpRight, GraduationCap, Lock, ScrollText, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { getFormatter, getTranslations, setRequestLocale } from "next-intl/server";
import type * as React from "react";
import { Suspense } from "react";

import { ContentGrid } from "@/components/cms/content-grid";
import { RadarChart } from "@/components/diagnostic/radar-chart";
import { illustrationLabels } from "@/components/illustrations/labels";
import { AcademyPath } from "@/components/illustrations/worlds";
import { Section } from "@/components/layout/section";
import { Eyebrow } from "@/components/studio/eyebrow";
import { MethodLoop, MethodTimeline } from "@/components/studio/method-timeline";
import { ProductCarousel } from "@/components/studio/product-carousel";
import { Reveal } from "@/components/studio/reveal";
import { SectionHeading } from "@/components/studio/section-heading";
import { TechMarquee } from "@/components/studio/tech-marquee";
import { RouteCard } from "@/components/studio/route-card";
import { Button } from "@/components/ui/button";
import { PILLARS, solutionsOf } from "@/config/offer";
import { pageMetadata } from "@/i18n/metadata";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { getContentList } from "@/lib/cms";
import { getSiteUrl } from "@/lib/site-url";

type Props = { params: Promise<{ locale: Locale }> };

const AXES = ["strategy", "data", "technology", "skills", "governance"] as const;
/* Illustrative values of the example radar (captioned as such, never client data). */
const EXAMPLE_SCORES = [72, 48, 60, 41, 55];
const METHOD = ["discover", "prototype", "industrialize", "scale"] as const;
const COMMITMENTS = [
  { key: "hosting", icon: ShieldCheck },
  { key: "data", icon: Lock },
  { key: "transparency", icon: ScrollText },
  { key: "skills", icon: GraduationCap },
] as const;
/* Products built by DEV4INNOVA, with their real screenshots (scripts/capture-products.mjs). */
const PRODUCTS = [
  { key: "diagnostic", link: "/diagnostic", url: "dev4innova.com/diagnostic-ia", kicker: "ai-solutions" },
  { key: "aiTools", link: "/solutions", url: "dev4innova.com/espace-client/ia", kicker: "ai-solutions" },
  { key: "portal", link: "/contact", url: "dev4innova.com/espace-client/portail", kicker: "saas" },
  { key: "academy", link: "/academy", url: "dev4innova.com/academy", kicker: "academy" },
] as const;
const CAPTURES = { diagnostic: "diagnostic", aiTools: "ai-tools", portal: "portal", academy: "academy" } as const;


export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Home" });
  return pageMetadata({ locale, href: "/", description: t("metaDescription") });
}

/** Corporate homepage, Creative Tech Studio redesign (doc 04): reading order = DOM order. */
export default async function Home({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, tSolutions, tMeta, tIllu] = await Promise.all([
    getTranslations("Home"),
    getTranslations("Solutions"),
    getTranslations("Metadata"),
    getTranslations("Illustrations"),
  ]);
  const illu = illustrationLabels(tIllu);
  const siteUrl = getSiteUrl();

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: tMeta("siteName"),
      description: t("metaDescription"),
      url: siteUrl,
      logo: `${siteUrl}/brand/dev4innova-mark.svg`,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: tMeta("siteName"),
      url: `${siteUrl}/${locale}`,
      inLanguage: locale,
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        // JSON built from our own constants and messages: no user input.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />

      {/* 1. Hero (paper): headline with serif accents, two calls to action, the three pillars,
          and a deck of real product screenshots. */}
      <Section aria-labelledby="home-title" className="relative overflow-hidden pt-12 pb-16 sm:pt-16 lg:pt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 right-[-12%] size-[42rem] rounded-full bg-primary/10 blur-3xl"
        />
        <div className="relative grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
          <div className="flex flex-col gap-8">
            <h1 id="home-title" className="text-display-xl font-bold tracking-tight lg:text-[clamp(3rem,1.4rem+3.6vw,5.25rem)]">
              <span className="rise block">
                {t("headline.before")}
                <span className="accent-serif">{t("headline.accent1")}</span>
              </span>
              <span className="rise block [animation-delay:120ms]">
                {t("headline.middle")}
                <span className="accent-serif">{t("headline.accent2")}</span>
                {t("headline.after")}
              </span>
            </h1>
            <p className="rise max-w-xl text-body-lg text-muted-foreground [animation-delay:240ms]">{t("lead")}</p>
            <ul aria-label={t("studio.pillars.eyebrow")} className="rise flex list-none flex-wrap gap-2 p-0 [animation-delay:320ms]">
              {PILLARS.map((pillar) => (
                <li key={pillar.key}>
                  <Link
                    href="/solutions"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium shadow-card transition-[transform,border-color] duration-base ease-out-soft hover:-translate-y-0.5 hover:border-foreground/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <span aria-hidden="true" className="font-mono text-xs text-primary-ink">{pillar.numeral}</span>
                    {tSolutions(`pillars.${pillar.key}.title`)}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="rise flex flex-col gap-3 sm:flex-row sm:items-center [animation-delay:400ms]">
              <Link
                href="/contact"
                className="group/cta inline-flex min-h-13 items-center justify-between gap-4 rounded-full bg-foreground py-2 pr-2 pl-6 font-medium text-background transition-transform duration-base ease-out-soft hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {t("studio.primaryCta")}
                <span className="grid size-9 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-base ease-out-soft group-hover/cta:rotate-45">
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </span>
              </Link>
              <Button asChild size="lg" variant="outline" className="rounded-full">
                <Link href="/diagnostic">{t("studio.secondaryCta")}</Link>
              </Button>
            </div>
          </div>
          <div className="rise [animation-delay:200ms]">
            <ProductCarousel
              labels={{
                region: t("studio.carousel.region"),
                previous: t("studio.carousel.previous"),
                next: t("studio.carousel.next"),
                slide: t("studio.carousel.slide"),
                demo: t("work.demo"),
                open: t("studio.carousel.open"),
              }}
              slides={PRODUCTS.map(({ key, link, url, kicker }) => ({
                key,
                kicker: tSolutions(`pillars.${kicker}.title`),
                title: t(`work.products.${key}.title`),
                url,
                href: link,
                image: {
                  src: `/captures/${CAPTURES[key]}-${locale}.webp`,
                  alt: t(`work.products.${key}.alt`),
                  width: 1600,
                  height: 1000,
                },
              }))}
            />
          </div>
        </div>
      </Section>

      {/* 2. Technology band: the stack we build with (from this platform's own code). */}
      <TechMarquee label={t("studio.stack")} />

      {/* 3. Three pillars: the offer, in a large red block. */}
      <Section spacing="tight" aria-labelledby="home-pillars">
        <div data-variant="inverse" className="relative overflow-hidden rounded-[clamp(1.75rem,3vw,3rem)] bg-primary-ink px-6 py-12 text-primary-foreground sm:px-10 sm:py-16 lg:px-14">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -bottom-32 size-[28rem] rounded-full bg-black/20 blur-3xl" />
          <div className="relative mb-12 grid gap-6 lg:grid-cols-[5fr_7fr] lg:items-end">
            <div className="flex flex-col gap-4">
              <p className="font-mono text-xs tracking-[0.2em] uppercase">
                <span aria-hidden="true" className="mr-2">01</span>
                {t("studio.pillars.eyebrow")}
              </p>
              <h2 id="home-pillars" className="text-display-md font-bold sm:text-display-lg">
                {t("studio.pillars.before")}
                <span className="font-serif font-normal italic">{t("studio.pillars.accent")}</span>
              </h2>
            </div>
            <p className="max-w-xl text-body-lg text-primary-foreground lg:justify-self-end">{t("studio.pillars.lead")}</p>
          </div>
          <ul className="relative grid list-none gap-4 p-0 lg:grid-cols-3">
            {PILLARS.map((pillar, index) => (
              <li key={pillar.key} className="flex">
                <Reveal step={index} className="flex w-full">
                  <article className="group/pillar flex w-full flex-col gap-5 rounded-frame border border-white/25 bg-black/15 p-6 transition-[transform,background-color] duration-base ease-out-soft hover:-translate-y-1 hover:bg-black/25 sm:p-7">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm">{pillar.numeral}</span>
                      <pillar.icon aria-hidden="true" className="size-6" strokeWidth={1.5} />
                    </div>
                    <div className="flex flex-col gap-2">
                      <h3 className="font-heading text-heading-lg font-semibold">
                        {tSolutions(`pillars.${pillar.key}.title`)}
                      </h3>
                      {pillar.status === "in-development" ? (
                        <p className="w-fit rounded-full bg-white px-2.5 py-0.5 font-mono text-[11px] tracking-wide text-primary-ink uppercase">
                          {tSolutions("inDevelopment")}
                        </p>
                      ) : null}
                      <p className="text-primary-foreground">{tSolutions(`pillars.${pillar.key}.summary`)}</p>
                    </div>
                    <ul className="mt-auto flex list-none flex-col border-t border-white/25 p-0">
                      {solutionsOf(pillar.key).map((solution) => (
                        <li key={solution.slug} className="border-b border-white/25">
                          <Link
                            href={{ pathname: "/solutions/[slug]", params: { slug: solution.slug } }}
                            className="group/item flex min-h-12 items-center justify-between gap-3 py-2 font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                          >
                            {tSolutions(`items.${solution.slug}.title`)}
                            <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform duration-base ease-out-soft group-hover/item:translate-x-1" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 4. AI diagnostic preview: the only public interactive experience. */}
      <Section spacing="tight" className="pt-0!" aria-labelledby="home-diagnostic">
        <Reveal>
          <div
            data-variant="inverse"
            className="theme-inverse grid items-center gap-10 rounded-frame bg-inverse p-6 text-inverse-foreground sm:p-10 lg:grid-cols-[7fr_5fr] lg:p-14"
          >
            <div className="flex flex-col items-start gap-5">
              <Eyebrow index="02">{t("diagnostic.eyebrow")}</Eyebrow>
              <h2 id="home-diagnostic" className="text-display-md font-semibold sm:text-display-lg">
                {t("diagnostic.title")}
              </h2>
              <p className="text-body-lg text-inverse-muted-foreground">{t("diagnostic.text")}</p>
              <ul aria-label={t("diagnostic.axesLabel")} className="flex list-none flex-wrap gap-2 p-0">
                {AXES.map((axis) => (
                  <li
                    key={axis}
                    className="rounded-full border border-inverse-border px-3 py-1 text-sm text-inverse-foreground"
                  >
                    {t(`diagnostic.axes.${axis}`)}
                  </li>
                ))}
              </ul>
              <Button asChild size="lg" className="mt-2">
                <Link href="/diagnostic">
                  {t("diagnostic.cta")}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <figure className="flex flex-col items-center gap-3">
              <RadarChart
                axes={AXES.map((axis, index) => ({
                  id: axis,
                  label: t(`diagnostic.axes.${axis}`),
                  score: EXAMPLE_SCORES[index] ?? 0,
                }))}
              />
              <figcaption className="text-center text-sm text-inverse-muted-foreground">
                {t("diagnostic.example")}
              </figcaption>
            </figure>
          </div>
        </Reveal>
      </Section>

      {/* 5. Method: four steps on a loop. */}
      <Section rule aria-labelledby="home-method">
        <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:items-center lg:gap-16">
          <div className="flex flex-col gap-5">
            <Eyebrow index="03">{t("approach.eyebrow")}</Eyebrow>
            <h2 id="home-method" className="text-display-md font-semibold sm:text-display-lg">
              {t("approach.title")}
            </h2>
            <p className="text-body-lg text-muted-foreground">{t("approach.lead")}</p>
            <MethodLoop className="mt-2 hidden sm:block" />
          </div>
          <Reveal>
            <MethodTimeline
              steps={METHOD.map((key) => ({
                key,
                title: t(`approach.${key}.title`),
                text: t(`approach.${key}.text`),
                deliverable: t(`approach.${key}.deliverable`),
              }))}
            />
          </Reveal>
        </div>
      </Section>

      {/* 6. Commitments: four short, verifiable facts. */}
      <Section spacing="tight" className="pt-0!" aria-labelledby="home-commitments">
        <Eyebrow as="h2" id="home-commitments" index="04" className="mb-6">
          {t("commitments.title")}
        </Eyebrow>
        <ul className="grid list-none gap-px border-y border-border bg-border p-0 sm:grid-cols-2 lg:grid-cols-4">
          {COMMITMENTS.map(({ key, icon: Icon }) => (
            <li key={key} className="flex flex-col gap-2 bg-background py-6 sm:px-6 lg:first:pl-0">
              <Icon aria-hidden="true" className="size-6 text-foreground" strokeWidth={1.5} />
              <h3 className="font-heading text-heading-sm font-semibold">{t(`commitments.${key}.title`)}</h3>
              <p className="text-sm text-muted-foreground">{t(`commitments.${key}.text`)}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* 7. AI Academy spotlight. */}
      <Section aria-labelledby="home-academy">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div className="flex flex-col items-start gap-6">
            <Eyebrow index="05">{t("studio.academy.eyebrow")}</Eyebrow>
            <h2 id="home-academy" className="text-display-md font-bold sm:text-display-lg">
              {t("studio.academy.before")}
              <span className="accent-serif">{t("studio.academy.accent")}</span>
              {t("studio.academy.after")}
            </h2>
            <p className="max-w-xl text-body-lg text-muted-foreground">{t("studio.academy.text")}</p>
            <ul className="flex w-full list-none flex-col gap-3 p-0">
              {solutionsOf("academy").map((solution) => (
                <li key={solution.slug}>
                  <Link
                    href={{ pathname: "/solutions/[slug]", params: { slug: solution.slug } }}
                    className="group/course flex items-center justify-between gap-4 rounded-frame border border-border bg-card p-5 shadow-card transition-[transform,border-color] duration-base ease-out-soft hover:-translate-y-0.5 hover:border-foreground/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <span className="flex flex-col gap-1">
                      <span className="font-heading text-heading-sm font-semibold">{tSolutions(`items.${solution.slug}.title`)}</span>
                      <span className="text-sm text-muted-foreground">{tSolutions(`items.${solution.slug}.summary`)}</span>
                    </span>
                    <ArrowRight aria-hidden="true" className="size-5 shrink-0 text-primary-ink transition-transform duration-base ease-out-soft group-hover/course:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/academy"
              className="group/cta inline-flex min-h-13 items-center gap-4 rounded-full bg-foreground py-2 pr-2 pl-6 font-medium text-background transition-transform duration-base ease-out-soft hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {t("studio.academy.cta")}
              <span className="grid size-9 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-base ease-out-soft group-hover/cta:rotate-45">
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </span>
            </Link>
          </div>
          <Reveal>
            <div data-variant="inverse" className="relative rounded-[clamp(1.75rem,3vw,3rem)] bg-inverse p-6 sm:p-10">
              <AcademyPath labels={illu.academy} />
            </div>
          </Reveal>
        </div>
      </Section>

      <Suspense fallback={null}>
        <LatestInsights locale={locale} />
      </Suspense>

      {/* 8. Contact: two routes (the footer does not repeat them on this page). */}
      <Section variant="inverse" data-contact-panel="" aria-labelledby="home-contact">
        <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:items-center lg:gap-16">
          <div className="flex flex-col gap-5">
            <Eyebrow index="06">{t("contact.eyebrow")}</Eyebrow>
            <h2 id="home-contact" className="text-display-md font-semibold sm:text-display-lg">
              {t("contact.title")}
            </h2>
            <p className="text-body-lg text-inverse-muted-foreground">{t("contact.text")}</p>
          </div>
          <div className="flex flex-col gap-5">
            <div className="grid gap-bento sm:grid-cols-2">
              <ContactRoute routeKey="contact" href="/contact" />
              <ContactRoute routeKey="diagnostic" href="/diagnostic" />
            </div>
            <p className="flex flex-wrap items-center gap-x-3 text-sm text-inverse-muted-foreground">
              {t("contact.quote")}
              <Button asChild variant="signal-link">
                <Link href="/quote">
                  {t("contact.quoteLink")}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}

async function ContactRoute({
  routeKey,
  href,
}: {
  routeKey: "contact" | "diagnostic";
  href: "/contact" | "/diagnostic";
}) {
  const t = await getTranslations("Footer");
  return (
    <RouteCard
      href={href}
      title={t(`routes.${routeKey}.title`)}
      text={t(`routes.${routeKey}.text`)}
      action={t(`routes.${routeKey}.action`)}
    />
  );
}

/** Latest articles, only when at least two are published in the locale (no empty section). */
async function LatestInsights({ locale }: { locale: Locale }) {
  await connection();
  const articles = await getContentList("article", locale);
  if (articles.length < 2) return null;
  const [t, format] = await Promise.all([
    getTranslations({ locale, namespace: "Home" }),
    getFormatter({ locale }),
  ]);
  return (
    <Section variant="card" aria-labelledby="home-insights">
      <SectionHeading
        id="home-insights"
        eyebrow={t("insights.eyebrow")}
        title={t("insights.title")}
        actions={
          <Button asChild variant="signal-link">
            <Link href="/insights">
              {t("insights.all")}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        }
      />
      <ContentGrid
        items={articles.slice(0, 3).map((item) => ({
          key: item.id,
          title: item.title,
          summary: item.summary,
          cover: item.cover,
          meta: item.published_at
            ? format.dateTime(new Date(item.published_at), { dateStyle: "long" })
            : undefined,
          href: { pathname: "/insights/[slug]", params: { slug: item.slug } },
        }))}
      />
    </Section>
  );
}
