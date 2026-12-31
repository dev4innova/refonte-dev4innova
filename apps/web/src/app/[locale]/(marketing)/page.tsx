import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Lock,
  ScrollText,
  ShieldCheck,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { connection } from "next/server";
import {
  getFormatter,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import type * as React from "react";
import { Suspense } from "react";

import { ContentGrid } from "@/components/cms/content-grid";
import { RadarChart } from "@/components/diagnostic/radar-chart";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { HeroCanvas } from "@/components/motion/hero-canvas";
import { HorizontalGallery } from "@/components/motion/horizontal-gallery";
import { Magnetic } from "@/components/motion/magnetic";
import { RevealTitle } from "@/components/motion/reveal-title";
import { ScrollWords } from "@/components/motion/scroll-words";
import { Scrub } from "@/components/motion/scrub";
import { SplitWords } from "@/components/motion/split-words";
import { AcademyScene } from "@/components/scenes/academy-scene";
import { AutomationScene } from "@/components/scenes/automation-scene";
import { CodeScene } from "@/components/scenes/code-scene";
import { PillarStage } from "@/components/scenes/pillar-stage";
import { SaasScene } from "@/components/scenes/saas-scene";
import { SceneClock } from "@/components/scenes/scene-clock";
import { Eyebrow } from "@/components/studio/eyebrow";
import { PillLink } from "@/components/studio/pill-link";
import { Reveal } from "@/components/studio/reveal";
import { RouteCard } from "@/components/studio/route-card";
import { SectionHeading } from "@/components/studio/section-heading";
import { TechMarquee } from "@/components/studio/tech-marquee";
import { Button } from "@/components/ui/button";
import { PILLARS, type PillarKey, solutionsOf } from "@/config/offer";
import { pageMetadata } from "@/i18n/metadata";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { getContentList } from "@/lib/cms";
import { getSiteUrl } from "@/lib/site-url";

type Props = { params: Promise<{ locale: Locale }> };

const AXES = [
  "strategy",
  "data",
  "technology",
  "skills",
  "governance",
] as const;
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
  {
    key: "diagnostic",
    capture: "diagnostic",
    link: "/diagnostic",
    url: "dev4innova.com/diagnostic-ia",
    pillar: "ai-solutions",
  },
  {
    key: "aiTools",
    capture: "ai-tools",
    link: "/solutions",
    url: "dev4innova.com/espace-client/ia",
    pillar: "ai-solutions",
  },
  {
    key: "portal",
    capture: "portal",
    link: "/contact",
    url: "dev4innova.com/espace-client/portail",
    pillar: "saas",
  },
  {
    key: "academy",
    capture: "academy",
    link: "/academy",
    url: "dev4innova.com/academy",
    pillar: "academy",
  },
] as const;

const anchorOf = (pillar: PillarKey) => `offer-${pillar}`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Home" });
  return pageMetadata({ locale, href: "/", description: t("metaDescription") });
}

/**
 * Corporate homepage, "night studio" art direction (doc 10): a dark page built around the
 * three pillars, a 3D hero and motion-design scenes. Reading order = DOM order.
 */
export default async function Home({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, tSolutions, tMeta] = await Promise.all([
    getTranslations("Home"),
    getTranslations("Solutions"),
    getTranslations("Metadata"),
  ]);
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

  const scenes: Record<PillarKey, React.ReactNode> = {
    "ai-solutions": (
      <AutomationScene
        labels={{
          title: t("night.scenes.automation.title"),
          badge: t("night.scenes.automation.badge"),
          agent: t("night.scenes.automation.agent"),
          inputs: [
            t("night.scenes.automation.inputs.email"),
            t("night.scenes.automation.inputs.form"),
            t("night.scenes.automation.inputs.document"),
          ],
          outputs: [
            t("night.scenes.automation.outputs.crm"),
            t("night.scenes.automation.outputs.erp"),
            t("night.scenes.automation.outputs.support"),
          ],
          log: [
            t("night.scenes.automation.log.received"),
            t("night.scenes.automation.log.classified"),
            t("night.scenes.automation.log.updated"),
            t("night.scenes.automation.log.answered"),
          ],
        }}
      />
    ),
    saas: (
      <SaasScene
        labels={{
          title: t("night.scenes.saas.title"),
          badge: t("night.scenes.saas.badge"),
          nav: [
            t("night.scenes.saas.nav.sales"),
            t("night.scenes.saas.nav.stock"),
            t("night.scenes.saas.nav.documents"),
          ],
          chart: t("night.scenes.saas.chart"),
          documents: t("night.scenes.saas.documents"),
          tags: [
            t("night.scenes.saas.tags.invoice"),
            t("night.scenes.saas.tags.contract"),
            t("night.scenes.saas.tags.order"),
          ],
        }}
      />
    ),
    academy: (
      <AcademyScene
        labels={{
          title: t("night.scenes.academy.title"),
          badge: t("night.scenes.academy.badge"),
          course: t("night.scenes.academy.course"),
          modules: [
            t("night.scenes.academy.modules.models"),
            t("night.scenes.academy.modules.writing"),
            t("night.scenes.academy.modules.automation"),
            t("night.scenes.academy.modules.responsible"),
          ],
          certificate: t("night.scenes.academy.certificate"),
          verified: t("night.scenes.academy.verified"),
        }}
      />
    ),
  };

  return (
    <>
      <script
        type="application/ld+json"
        // JSON built from our own constants and messages: no user input.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      {/* 1. Hero: what we do in one sentence, the 3D core, and the index of the three pillars. */}
      <section
        aria-labelledby="home-title"
        className="relative isolate flex min-h-[calc(100svh-var(--header-height))] flex-col overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div className="hero-grid absolute inset-0" />
          <div
            data-tone="cool"
            className="hero-aurora top-[-10%] left-[-8%] size-[34rem]"
          />
          <div
            data-tone="signal"
            className="hero-aurora top-[5%] right-[5%] size-[28rem]"
          />
          <div className="hero-glow absolute top-1/2 right-[-10%] size-[46rem] -translate-y-1/2 rounded-full blur-3xl" />
          <HeroCanvas className="absolute inset-x-[-20%] top-[38%] bottom-[-12%] w-auto opacity-45 sm:opacity-60 lg:inset-y-0 lg:right-[-8%] lg:left-auto lg:w-[64%] lg:opacity-100" />
        </div>

        <Container className="flex flex-1 flex-col justify-center gap-7 py-16 sm:py-20">
          <Eyebrow className="rise">{t("night.hero.eyebrow")}</Eyebrow>
          <h1
            id="home-title"
            className="max-w-[17ch] font-heading text-display-2xl font-semibold"
          >
            <SplitWords
              play="load"
              delay={120}
              segments={[
                { text: t("night.hero.before") },
                { text: t("night.hero.accent"), accent: true },
                { text: t("night.hero.after") },
              ]}
            />
          </h1>
          <p className="rise max-w-xl text-body-lg text-muted-foreground [animation-delay:420ms]">
            {t("night.hero.lead")}
          </p>
          <div className="rise flex flex-col gap-3 sm:flex-row sm:items-center [animation-delay:520ms]">
            <PillLink href="/contact">{t("studio.primaryCta")}</PillLink>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full"
            >
              <Link href="/diagnostic">{t("studio.secondaryCta")}</Link>
            </Button>
          </div>
        </Container>

        <Container className="rise pb-8 [animation-delay:640ms]">
          <div className="flex items-end justify-between gap-6">
            <ul
              aria-label={t("night.hero.indexLabel")}
              className="grid flex-1 list-none border-t border-border p-0 sm:grid-cols-3"
            >
              {PILLARS.map((pillar) => (
                <li
                  key={pillar.key}
                  className="border-b border-border sm:border-b-0 sm:not-last:border-r"
                >
                  <a
                    href={`#${anchorOf(pillar.key)}`}
                    className="group/index relative flex items-start gap-4 py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:px-5 sm:first:pl-0"
                  >
                    <span
                      aria-hidden="true"
                      className="pt-1 font-mono text-xs text-primary-ink"
                    >
                      {String(PILLARS.indexOf(pillar) + 1).padStart(2, "0")}
                    </span>
                    <span className="flex flex-col gap-1">
                      <span className="font-heading text-heading-sm font-semibold text-foreground">
                        {tSolutions(`pillars.${pillar.key}.title`)}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {t(`night.hero.lines.${pillar.key}`)}
                      </span>
                    </span>
                    <ArrowDown
                      aria-hidden="true"
                      className="mt-1 ml-auto size-4 shrink-0 text-muted-foreground transition-transform duration-500 group-hover/index:translate-y-1 group-hover/index:text-primary-ink"
                    />
                    <span
                      aria-hidden="true"
                      className="pillar-index-line absolute inset-x-0 -top-px h-px bg-primary"
                    />
                  </a>
                </li>
              ))}
            </ul>
            <span
              aria-hidden="true"
              className="hidden flex-col items-center gap-3 pb-5 lg:flex"
            >
              <span className="font-mono text-[10px] tracking-[0.3em] text-muted-foreground uppercase [writing-mode:vertical-rl]">
                {t("night.hero.scroll")}
              </span>
              <span className="relative h-14 w-px overflow-hidden bg-border">
                <span className="scroll-cue absolute inset-x-0 top-0 h-5 bg-primary" />
              </span>
            </span>
          </div>
        </Container>
      </section>

      {/* 2. Statement: what the studio does, lit word by word. */}
      <section aria-labelledby="home-manifesto" className="py-section">
        <Container className="flex flex-col gap-8">
          <Eyebrow as="h2" id="home-manifesto" index="01">
            {t("night.manifesto.eyebrow")}
          </Eyebrow>
          <ScrollWords
            className="max-w-5xl font-heading text-[clamp(1.75rem,1rem+2.6vw,3.5rem)] leading-[1.15] font-semibold tracking-tight"
            segments={[
              { text: t("night.manifesto.before") },
              { text: t("night.manifesto.accent"), accent: true },
              { text: t("night.manifesto.after") },
            ]}
          />
        </Container>
      </section>

      {/* 3. The offer: the three pillars, each text in the flow, its scene on a sticky stage. */}
      <section
        id="offer"
        aria-labelledby="home-offer"
        className="relative py-section"
      >
        <Container>
          <div className="grid gap-6 lg:grid-cols-[5fr_7fr] lg:items-end">
            <div className="flex flex-col gap-4">
              <Eyebrow index="02">{t("night.offer.eyebrow")}</Eyebrow>
              <RevealTitle
                id="home-offer"
                className="text-display-md font-semibold sm:text-display-lg"
                segments={[
                  { text: t("night.offer.before") },
                  { text: t("night.offer.accent"), accent: true },
                ]}
              />
            </div>
            <p className="max-w-xl text-body-lg text-muted-foreground lg:justify-self-end">
              {t("night.offer.lead")}
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-20 lg:mt-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div className="flex min-w-0 flex-col gap-20 lg:gap-0">
              {PILLARS.map((pillar) => (
                <article
                  key={pillar.key}
                  id={anchorOf(pillar.key)}
                  data-pillar-step=""
                  aria-labelledby={`${anchorOf(pillar.key)}-title`}
                  className="flex scroll-mt-24 flex-col gap-6 lg:min-h-[88svh] lg:justify-center"
                >
                  <p
                    aria-hidden="true"
                    className="flex items-center gap-3 font-mono text-xs text-muted-foreground"
                  >
                    <span className="grid size-9 place-items-center rounded-xl bg-foreground text-background">
                      {String(PILLARS.indexOf(pillar) + 1).padStart(2, "0")}
                    </span>
                    <span className="h-px w-10 bg-primary" />
                    {String(PILLARS.length).padStart(2, "0")}
                  </p>
                  <div className="flex flex-col gap-3">
                    <h3
                      id={`${anchorOf(pillar.key)}-title`}
                      className="font-heading text-display-md font-semibold"
                    >
                      {tSolutions(`pillars.${pillar.key}.title`)}
                    </h3>
                    {pillar.status === "in-development" ? (
                      <p className="w-fit rounded-full border border-primary/50 bg-primary/15 px-2.5 py-0.5 font-mono text-[11px] tracking-wide text-foreground uppercase">
                        {tSolutions("inDevelopment")}
                      </p>
                    ) : null}
                    <p className="max-w-lg text-body-lg text-muted-foreground">
                      {tSolutions(`pillars.${pillar.key}.summary`)}
                    </p>
                  </div>
                  <ul className="flex list-none flex-col border-t border-border p-0">
                    {solutionsOf(pillar.key).map((solution) => (
                      <li
                        key={solution.slug}
                        className="border-b border-border"
                      >
                        <Link
                          href={{
                            pathname: "/solutions/[slug]",
                            params: { slug: solution.slug },
                          }}
                          className="group/item flex min-h-14 items-center justify-between gap-3 py-3 font-medium text-foreground transition-colors duration-300 hover:text-primary-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                        >
                          <span className="flex items-center gap-3">
                            <solution.icon
                              aria-hidden="true"
                              className="size-5 text-muted-foreground"
                              strokeWidth={1.5}
                            />
                            {tSolutions(`items.${solution.slug}.title`)}
                          </span>
                          <ArrowRight
                            aria-hidden="true"
                            className="size-4 shrink-0 transition-transform duration-500 ease-out-soft group-hover/item:translate-x-1"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="stage-backdrop p-3 sm:p-6 lg:hidden">
                    <SceneClock>{scenes[pillar.key]}</SceneClock>
                  </div>
                </article>
              ))}
            </div>
            <div className="hidden lg:block">
              <div className="stage-backdrop sticky top-[calc(var(--header-height)+2rem)] flex h-[calc(100svh-var(--header-height)-4rem)] flex-col justify-center p-8 xl:p-12">
                <PillarStage
                  scenes={PILLARS.map((pillar) => scenes[pillar.key])}
                  markers={PILLARS.map((_, index) =>
                    String(index + 1).padStart(2, "0"),
                  )}
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. Engineering: how we build, the code scene and four verifiable commitments. */}
      <section aria-labelledby="home-build" className="relative py-section">
        <Container className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
          <div className="flex flex-col gap-6">
            <Eyebrow index="03">{t("night.build.eyebrow")}</Eyebrow>
            <RevealTitle
              id="home-build"
              className="text-display-md font-semibold sm:text-display-lg"
              segments={[
                { text: t("night.build.before") },
                { text: t("night.build.accent"), accent: true },
                { text: t("night.build.after") },
              ]}
            />
            <p className="max-w-xl text-body-lg text-muted-foreground">
              {t("night.build.lead")}
            </p>
            <ul className="mt-2 grid list-none gap-x-8 gap-y-6 p-0 sm:grid-cols-2">
              {COMMITMENTS.map(({ key, icon: Icon }, index) => (
                <li key={key}>
                  <Reveal
                    step={index}
                    className="flex flex-col gap-2 border-t border-border pt-4"
                  >
                    <Icon
                      aria-hidden="true"
                      className="size-5 text-primary-ink"
                      strokeWidth={1.5}
                    />
                    <h3 className="font-heading text-heading-sm font-semibold">
                      {t(`commitments.${key}.title`)}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {t(`commitments.${key}.text`)}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
          <Reveal variant="clip" className="stage-backdrop p-4 sm:p-8 xl:p-12">
            <SceneClock loop={9}>
              <CodeScene
                labels={{
                  title: t("night.scenes.code.title"),
                  badge: t("night.scenes.code.badge"),
                  checks: [
                    t("night.scenes.code.checks.lint"),
                    t("night.scenes.code.checks.tests"),
                    t("night.scenes.code.checks.deploy"),
                  ],
                }}
              />
            </SceneClock>
          </Reveal>
        </Container>
      </section>

      {/* 5. Technology band: the stack we build with (from this platform's own code). */}
      <TechMarquee label={t("studio.stack")} />

      {/* 6. Our work: real products of this platform, travelling horizontally. */}
      <section aria-labelledby="home-work" className="py-section lg:py-0">
        <HorizontalGallery
          label={t("night.gallery.region")}
          intro={
            <Container className="grid gap-6 lg:grid-cols-[5fr_7fr] lg:items-end">
              <div className="flex flex-col gap-4">
                <Eyebrow index="04">{t("night.gallery.eyebrow")}</Eyebrow>
                <RevealTitle
                  id="home-work"
                  className="text-display-md font-semibold sm:text-display-lg"
                  segments={[
                    { text: t("night.gallery.before") },
                    { text: t("night.gallery.accent"), accent: true },
                    { text: t("night.gallery.after") },
                  ]}
                />
              </div>
              <p className="max-w-xl text-muted-foreground lg:justify-self-end">
                {t("work.lead")}
              </p>
            </Container>
          }
        >
          {PRODUCTS.map((product) => (
            <article
              key={product.key}
              data-gallery-item=""
              aria-labelledby={`work-${product.key}`}
              className="group/work flex w-[84vw] shrink-0 snap-start flex-col gap-5 sm:w-[62vw] lg:w-[min(46vw,46rem)]"
            >
              <div className="overflow-hidden rounded-[1.25rem] border border-border bg-card shadow-frame">
                <div className="flex items-center gap-3 border-b border-border px-4 py-2.5">
                  <span aria-hidden="true" className="flex gap-1.5">
                    <span className="size-2.5 rounded-full bg-primary" />
                    <span className="size-2.5 rounded-full bg-border" />
                    <span className="size-2.5 rounded-full bg-border" />
                  </span>
                  <span className="truncate font-mono text-[11px] text-muted-foreground">
                    {product.url}
                  </span>
                </div>
                <div className="aspect-[16/10] overflow-hidden">
                  <Image
                    src={`/captures/${product.capture}-${locale}.webp`}
                    alt={t(`work.products.${product.key}.alt`)}
                    width={1600}
                    height={1000}
                    sizes="(min-width: 1024px) 46vw, 84vw"
                    className="size-full object-cover object-top transition-transform duration-[1400ms] ease-[var(--ease-expo-out)] group-hover/work:scale-[1.03]"
                  />
                </div>
              </div>
              <div className="flex items-start justify-between gap-6">
                <div className="flex flex-col gap-1.5">
                  <p className="font-mono text-[11px] tracking-[0.18em] text-primary-ink uppercase">
                    {tSolutions(`pillars.${product.pillar}.title`)}
                  </p>
                  <h3
                    id={`work-${product.key}`}
                    className="font-heading text-heading-lg font-semibold"
                  >
                    {t(`work.products.${product.key}.title`)}
                  </h3>
                  <p className="max-w-md text-sm text-muted-foreground">
                    {t(`work.products.${product.key}.text`)}
                  </p>
                  <p className="font-mono text-[11px] text-muted-foreground">
                    {t("work.demo")}
                  </p>
                </div>
                <Link
                  href={product.link}
                  aria-label={t("night.gallery.openLabel", {
                    product: t(`work.products.${product.key}.title`),
                  })}
                  className="grid size-12 shrink-0 place-items-center rounded-full border border-border transition-[background-color,border-color,transform] duration-500 hover:rotate-45 hover:border-primary hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <ArrowUpRight aria-hidden="true" className="size-5" />
                </Link>
              </div>
            </article>
          ))}
        </HorizontalGallery>
      </section>

      {/* 7. Method: four steps, a line drawn by the scroll. */}
      <section aria-labelledby="home-method" className="bg-muted py-section">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[5fr_7fr] lg:items-end">
            <div className="flex flex-col gap-4">
              <Eyebrow index="05">{t("approach.eyebrow")}</Eyebrow>
              <RevealTitle
                id="home-method"
                className="text-display-md font-semibold sm:text-display-lg"
                segments={[{ text: t("approach.title") }]}
              />
            </div>
            <p className="max-w-xl text-muted-foreground lg:justify-self-end">
              {t("approach.lead")}
            </p>
          </div>
          <Scrub end={0.4} className="relative mt-16">
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-5 hidden h-px bg-border lg:block"
            >
              <span className="method-line absolute inset-0 origin-left bg-primary" />
            </span>
            <ol className="relative grid list-none gap-10 p-0 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {METHOD.map((key, index) => (
                <li key={key}>
                  <Reveal step={index} className="flex flex-col gap-3">
                    <span
                      aria-hidden="true"
                      className="grid size-10 place-items-center rounded-full border border-border bg-background font-mono text-xs text-primary-ink"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-2 font-heading text-heading-md font-semibold">
                      {t(`approach.${key}.title`)}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {t(`approach.${key}.text`)}
                    </p>
                    <p className="font-mono text-[11px] text-muted-foreground">
                      {t(`approach.${key}.deliverable`)}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </Scrub>
        </Container>
      </section>

      {/* 8. AI diagnostic: the public interactive experience. */}
      <section aria-labelledby="home-diagnostic" className="py-section">
        <Container>
          <Reveal variant="clip">
            <div
              data-spotlight=""
              className="spotlight relative grid items-center gap-10 overflow-hidden rounded-[clamp(1.5rem,3vw,2.5rem)] border border-border bg-card p-6 shadow-frame sm:p-10 lg:grid-cols-[7fr_5fr] lg:p-14"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -left-24 size-80 rounded-full bg-primary/20 blur-3xl"
              />
              <div className="relative flex flex-col items-start gap-5">
                <Eyebrow index="06">{t("diagnostic.eyebrow")}</Eyebrow>
                <RevealTitle
                  id="home-diagnostic"
                  className="text-display-md font-semibold sm:text-display-lg"
                  segments={[{ text: t("diagnostic.title") }]}
                />
                <p className="text-body-lg text-muted-foreground">
                  {t("diagnostic.text")}
                </p>
                <ul
                  aria-label={t("diagnostic.axesLabel")}
                  className="flex list-none flex-wrap gap-2 p-0"
                >
                  {AXES.map((axis) => (
                    <li
                      key={axis}
                      className="rounded-full border border-border px-3 py-1 text-sm text-foreground"
                    >
                      {t(`diagnostic.axes.${axis}`)}
                    </li>
                  ))}
                </ul>
                <Button asChild size="lg" className="mt-2 rounded-full">
                  <Link href="/diagnostic">
                    {t("diagnostic.cta")}
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              </div>
              <figure className="relative flex flex-col items-center gap-3">
                <RadarChart
                  axes={AXES.map((axis, index) => ({
                    id: axis,
                    label: t(`diagnostic.axes.${axis}`),
                    score: EXAMPLE_SCORES[index] ?? 0,
                  }))}
                />
                <figcaption className="text-center text-sm text-muted-foreground">
                  {t("diagnostic.example")}
                </figcaption>
              </figure>
            </div>
          </Reveal>
        </Container>
      </section>

      <Suspense fallback={null}>
        <LatestInsights locale={locale} />
      </Suspense>

      {/* 9. Contact: a large closing call (the footer does not repeat its routes on this page). */}
      <section
        data-contact-panel=""
        aria-labelledby="home-contact"
        className="relative overflow-hidden py-section"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -bottom-40 size-[36rem] rounded-full bg-primary/15 blur-3xl"
        />
        <Container className="relative grid gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="flex flex-col gap-6">
            <Eyebrow index="07">{t("contact.eyebrow")}</Eyebrow>
            <RevealTitle
              id="home-contact"
              className="font-heading text-display-xl font-semibold"
              segments={[
                { text: t("night.contact.before") },
                { text: t("night.contact.accent"), accent: true },
                { text: t("night.contact.after") },
              ]}
            />
            <p className="max-w-xl text-body-lg text-muted-foreground">
              {t("night.contact.text")}
            </p>
            <div className="grid max-w-3xl gap-bento sm:grid-cols-2">
              <ContactRoute routeKey="contact" href="/contact" />
              <ContactRoute routeKey="diagnostic" href="/diagnostic" />
            </div>
            <p className="flex flex-wrap items-center gap-x-3 text-sm text-muted-foreground">
              {t("contact.quote")}
              <Button asChild variant="signal-link">
                <Link href="/quote">
                  {t("contact.quoteLink")}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </p>
          </div>
          <Magnetic
            strength={0.35}
            className="justify-self-start lg:justify-self-end"
          >
            <Link
              href="/contact"
              className="group/start relative grid size-40 place-items-center rounded-full bg-primary text-center font-heading text-lg font-semibold text-primary-foreground transition-transform duration-500 ease-[var(--ease-expo-out)] hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:size-52"
            >
              <span className="flex flex-col items-center gap-2 px-6">
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-6 transition-transform duration-500 ease-[var(--ease-expo-out)] group-hover/start:rotate-45"
                />
                {t("studio.primaryCta")}
              </span>
            </Link>
          </Magnetic>
        </Container>
      </section>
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
      surface="theme"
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
    <Section aria-labelledby="home-insights" rule className="bg-transparent">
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
            ? format.dateTime(new Date(item.published_at), {
                dateStyle: "long",
              })
            : undefined,
          href: { pathname: "/insights/[slug]", params: { slug: item.slug } },
        }))}
      />
    </Section>
  );
}
