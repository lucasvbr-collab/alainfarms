import { getTranslations } from "next-intl/server";
import { Section } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";

export default async function ContactPage() {
  const t = await getTranslations("contact");

  return (
    <Section eyebrow={t("eyebrow")} title={t("title")}>
      <p className="mb-10 max-w-2xl text-lg leading-relaxed text-muted">
        {t("lead")}
      </p>
      <ContactForm />
    </Section>
  );
}
