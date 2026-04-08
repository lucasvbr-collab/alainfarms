import { getTranslations } from "next-intl/server";
import { Section } from "@/components/Section";

export default async function AboutPage() {
  const t = await getTranslations("about");

  const miles = ["mile1", "mile2", "mile3", "mile4"] as const;

  return (
    <>
      <Section eyebrow={t("eyebrow")} title={t("title")}>
        <p className="max-w-3xl text-lg leading-relaxed text-muted">
          {t("intro")}
        </p>
        <h3 className="font-rakkas mt-14 text-2xl font-normal text-navy">
          {t("mileTitle")}
        </h3>
        <ul className="mt-6 space-y-4">
          {miles.map((k) => (
            <li
              key={k}
              className="flex gap-3 border-l-4 border-gold pl-4 text-muted"
            >
              {t(k)}
            </li>
          ))}
        </ul>
        <h3 className="font-rakkas mt-14 text-2xl font-normal text-navy">
          {t("canadaTitle")}
        </h3>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">
          {t("canadaText")}
        </p>
      </Section>
    </>
  );
}
