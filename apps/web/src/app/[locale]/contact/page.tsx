import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { ContactForm } from "@/components/contact/contact-form";
import { Section } from "@/components/layout/section";
import {
  AsidePanel,
  AsideSteps,
  FormLayout,
  FormPanel,
} from "@/components/marketing/form-layout";
import { PageHeader } from "@/components/marketing/page-header";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/i18n/metadata";
import type { Locale } from "@/i18n/routing";
import { CONTACT_TOPICS } from "@/lib/contact/schema";

import { submitContact } from "./actions";

type Props = { params: Promise<{ locale: Locale }> };

const STEPS = ["a", "b", "c"] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Contact" });
  return pageMetadata({
    locale,
    href: "/contact",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

/** Contact page (TASK-055) with the contact form (TASK-057). */
export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Contact");

  return (
    <>
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        accent={t("titleAccent")}
        lead={t("lead")}
      />
      <Section spacing="tight">
        <FormLayout>
          <FormPanel>
            <ContactForm
              action={submitContact.bind(null, locale)}
              labels={{
                fields: {
                  name: t("form.name"),
                  email: t("form.email"),
                  company: t("form.company"),
                  topic: t("form.topic"),
                  message: t("form.message"),
                  consent: t("form.consent"),
                },
                messageHelp: t("form.messageHelp"),
                privacyLink: t("form.privacyLink"),
                required: t("form.required"),
                optional: t("form.optional"),
                submit: t("form.submit"),
                sending: t("form.sending"),
                honeypot: t("form.honeypot"),
                topics: Object.fromEntries(
                  CONTACT_TOPICS.map((topic) => [topic, t(`topics.${topic}`)]),
                ) as Record<(typeof CONTACT_TOPICS)[number], string>,
                success: { title: t("success.title"), text: t("success.text") },
                errors: {
                  summary: t("errors.summary"),
                  name: t("errors.name"),
                  email: t("errors.email"),
                  company: t("errors.company"),
                  message: t("errors.message"),
                  consent: t("errors.consent"),
                  rateLimited: t("errors.rateLimited"),
                  unavailable: t("errors.unavailable"),
                },
              }}
            />
          </FormPanel>
          <AsidePanel id="contact-next" title={t("asideTitle")}>
            <AsideSteps
              steps={STEPS.map((step) => ({
                key: step,
                text: t(`asideSteps.${step}`),
              }))}
            />
            <p className="text-inverse-muted-foreground">
              {t("asideQuote")}{" "}
              <Link
                href="/quote"
                className="font-medium text-primary-on-inverse underline underline-offset-4"
              >
                {t("asideQuoteLink")}
              </Link>
            </p>
          </AsidePanel>
        </FormLayout>
      </Section>
    </>
  );
}
