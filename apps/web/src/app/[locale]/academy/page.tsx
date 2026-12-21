import { Building2, Code2, Compass, Lightbulb, MonitorPlay, Sparkles, Wrench } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Suspense } from "react";

import { CourseCatalog } from "@/components/academy/course-catalog";

import { Section } from "@/components/layout/section";
import { CtaBand } from "@/components/marketing/cta-band";
import { IllustrationPanel } from "@/components/illustrations/illustration";
import { illustrationLabels } from "@/components/illustrations/labels";
import { AcademyPath } from "@/components/illustrations/worlds";
import { PageHeader } from "@/components/marketing/page-header";
import { FeatureList } from "@/components/studio/feature-list";
import { SectionHeading } from "@/components/studio/section-heading";
import { pageMetadata } from "@/i18n/metadata";
import type { Locale } from "@/i18n/routing";

type Props = { params: Promise<{ locale: Locale }> };

const THEMES = [
  { key: "fundamentals", icon: Lightbulb },
  { key: "productivity", icon: Sparkles },
  { key: "leadership", icon: Compass },
  { key: "technical", icon: Code2 },
] as const;
const FORMATS = [
  { key: "intra", icon: Building2 },
  { key: "workshops", icon: Wrench },
  { key: "online", icon: MonitorPlay },
] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "AcademyPage" });
  return pageMetadata({
    locale,
    href: "/academy",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

/** Academy page (TASK-053) and its catalog of online courses (TASK-103). */
export default async function AcademyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, tCommon, tAcademy] = await Promise.all([
    getTranslations("AcademyPage"),
    getTranslations("Common"),
    getTranslations("Academy"),
  ]);

  return (
    <>
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")} accent={t("titleAccent")}
        lead={t("lead")}
        illustration={
          <IllustrationPanel>
            <AcademyPath labels={illustrationLabels(await getTranslations("Illustrations")).academy} />
          </IllustrationPanel>
        }
      />

      <Section aria-labelledby="academy-themes">
        <SectionHeading id="academy-themes" title={t("themes.title")} />
        <FeatureList
          columns={4}
          items={THEMES.map(({ key, icon }) => ({
            key,
            icon,
            title: t(`themes.${key}.title`),
            text: t(`themes.${key}.text`),
          }))}
        />
      </Section>

      <Section aria-labelledby="academy-formats" rule>
        <SectionHeading id="academy-formats" title={t("formats.title")} />
        <FeatureList
          items={FORMATS.map(({ key, icon }) => ({
            key,
            icon,
            title: t(`formats.${key}.title`),
            text: t(`formats.${key}.text`),
          }))}
        />
      </Section>

      <Section aria-labelledby="academy-catalog" rule>
        <SectionHeading id="academy-catalog" title={tAcademy("catalog.title")} lead={tAcademy("catalog.lead")} />
        <Suspense fallback={<div aria-hidden="true" className="h-64 animate-pulse rounded-xl bg-muted" />}>
          <CourseCatalog locale={locale} />
        </Suspense>
      </Section>

      <CtaBand title={t("ctaTitle")} text={t("ctaText")} actionLabel={tCommon("contactUs")} />
    </>
  );
}
