import { Bot, Layers, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Section } from "@/components/layout/section";
import { CtaBand } from "@/components/marketing/cta-band";
import { IllustrationPanel } from "@/components/illustrations/illustration";
import { illustrationLabels } from "@/components/illustrations/labels";
import { LabBoard } from "@/components/illustrations/worlds";
import { PageHeader } from "@/components/marketing/page-header";
import { Steps } from "@/components/marketing/steps";
import { FeatureList } from "@/components/studio/feature-list";
import { SectionHeading } from "@/components/studio/section-heading";
import { pageMetadata } from "@/i18n/metadata";
import type { Locale } from "@/i18n/routing";

type Props = { params: Promise<{ locale: Locale }> };

const TOPICS = [
  { key: "agents", icon: Bot },
  { key: "multimodal", icon: Layers },
  { key: "sovereign", icon: ShieldCheck },
] as const;
const PROGRAM = ["frame", "build", "test", "decide"] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "InnovationLab" });
  return pageMetadata({
    locale,
    href: "/innovation-lab",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

/** Innovation Lab (TASK-052). */
export default async function InnovationLabPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, tCommon] = await Promise.all([
    getTranslations("InnovationLab"),
    getTranslations("Common"),
  ]);

  return (
    <>
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")} accent={t("titleAccent")}
        lead={t("lead")}
        illustration={
          <IllustrationPanel>
            <LabBoard labels={illustrationLabels(await getTranslations("Illustrations")).lab} />
          </IllustrationPanel>
        }
      />

      <Section aria-labelledby="lab-explore">
        <SectionHeading id="lab-explore" title={t("explore.title")} />
        <FeatureList
          items={TOPICS.map(({ key, icon }) => ({
            key,
            icon,
            title: t(`explore.${key}.title`),
            text: t(`explore.${key}.text`),
          }))}
        />
      </Section>

      <Section aria-labelledby="lab-program" rule>
        <SectionHeading id="lab-program" title={t("program.title")} lead={t("program.lead")} />
        <Steps
          steps={PROGRAM.map((step) => ({
            key: step,
            title: t(`program.${step}.title`),
            text: t(`program.${step}.text`),
          }))}
        />
      </Section>

      <CtaBand title={t("ctaTitle")} text={t("ctaText")} actionLabel={tCommon("contactUs")} />
    </>
  );
}
