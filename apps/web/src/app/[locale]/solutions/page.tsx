import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Section } from "@/components/layout/section";
import { CtaBand } from "@/components/marketing/cta-band";
import { illustrationLabels } from "@/components/illustrations/labels";
import { SignalToSystemCompact } from "@/components/illustrations/signal-to-system";
import { PageHeader } from "@/components/marketing/page-header";
import { PillarOffer } from "@/components/marketing/pillar-offer";
import { PILLARS, solutionsOf } from "@/config/offer";
import { pageMetadata } from "@/i18n/metadata";
import type { Locale } from "@/i18n/routing";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Solutions" });
  return pageMetadata({
    locale,
    href: "/solutions",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

/** Solutions index (TASK-049). */
export default async function SolutionsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, tCommon, tIllu] = await Promise.all([
    getTranslations("Solutions"),
    getTranslations("Common"),
    getTranslations("Illustrations"),
  ]);

  const labels = illustrationLabels(tIllu).solutions;
  return (
    <>
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")} accent={t("titleAccent")}
        lead={t("lead")}
        illustration={<SignalToSystemCompact />}
      />
      <Section aria-label={t("title")}>
        <div className="flex flex-col gap-20">
          {PILLARS.map((pillar) => (
            <PillarOffer
              key={pillar.key}
              pillar={pillar.key}
              title={t(`pillars.${pillar.key}.title`)}
              summary={t(`pillars.${pillar.key}.summary`)}
              statusLabel={t("inDevelopment")}
              items={Object.fromEntries(
                solutionsOf(pillar.key).map(({ slug }) => [
                  slug,
                  { title: t(`items.${slug}.title`), summary: t(`items.${slug}.summary`) },
                ]),
              )}
              labels={labels}
              linkLabel={tCommon("learnMore")}
            />
          ))}
        </div>
      </Section>
      <CtaBand title={t("ctaTitle")} text={t("ctaText")} actionLabel={tCommon("contactUs")} />
    </>
  );
}
