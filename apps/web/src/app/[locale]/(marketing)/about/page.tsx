import { Eye, GraduationCap, ShieldCheck, Target } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Section } from "@/components/layout/section";
import { CtaBand } from "@/components/marketing/cta-band";
import { PageHeader } from "@/components/marketing/page-header";
import { FeatureList } from "@/components/studio/feature-list";
import { Reveal } from "@/components/studio/reveal";
import { SectionHeading } from "@/components/studio/section-heading";
import { pageMetadata } from "@/i18n/metadata";
import type { Locale } from "@/i18n/routing";

type Props = { params: Promise<{ locale: Locale }> };

const VALUES = [
  { key: "pragmatism", icon: Target },
  { key: "transparency", icon: Eye },
  { key: "responsibility", icon: ShieldCheck },
  { key: "transmission", icon: GraduationCap },
] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "About" });
  return pageMetadata({
    locale,
    href: "/about",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

/** About page (TASK-048). */
export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, tCommon] = await Promise.all([getTranslations("About"), getTranslations("Common")]);

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} accent={t("titleAccent")} lead={t("lead")} />

      <Section aria-label={t("mission.title")} spacing="tight">
        <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
          {(["mission", "approach"] as const).map((block, index) => (
            <Reveal key={block} step={index} className="flex">
              <div
                data-variant={index === 0 ? "inverse" : undefined}
                className={
                  index === 0
                    ? "relative isolate flex w-full flex-col gap-5 overflow-hidden rounded-[clamp(1.5rem,2.5vw,2.5rem)] bg-inverse p-8 text-inverse-foreground sm:p-10"
                    : "flex w-full flex-col gap-5 rounded-[clamp(1.5rem,2.5vw,2.5rem)] border border-border bg-card p-8 shadow-card sm:p-10"
                }
              >
                {index === 0 ? (
                  <div aria-hidden="true" className="pattern-blueprint absolute inset-0 -z-10 opacity-30" />
                ) : null}
                <span
                  aria-hidden="true"
                  className="font-mono text-xs text-muted-foreground in-data-[variant=inverse]:text-inverse-muted-foreground"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="text-display-md font-semibold">{t(`${block}.title`)}</h2>
                <p className="text-body-lg text-muted-foreground in-data-[variant=inverse]:text-inverse-muted-foreground">
                  {t(`${block}.text`)}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section aria-labelledby="about-values">
        <SectionHeading id="about-values" title={t("values.title")} />
        <FeatureList
          columns={4}
          items={VALUES.map(({ key, icon }) => ({
            key,
            icon,
            title: t(`values.${key}.title`),
            text: t(`values.${key}.text`),
          }))}
        />
      </Section>

      <CtaBand title={t("ctaTitle")} text={t("ctaText")} actionLabel={tCommon("contactUs")} />
    </>
  );
}
