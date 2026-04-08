import { getTranslations } from "next-intl/server";
import { Button } from "@/components/Button";
import { Section } from "@/components/Section";

export default async function CamelMilkPage() {
  const t = await getTranslations("camel");
  const points = ["p1", "p2", "p3", "p4"] as const;

  return (
    <Section eyebrow={t("eyebrow")} title={t("title")}>
      <p className="max-w-3xl text-lg leading-relaxed text-muted">{t("lead")}</p>
      <h3 className="font-rakkas mt-12 text-2xl font-normal text-navy">{t("pointsTitle")}</h3>
      <ul className="mt-6 space-y-4">
        {points.map((k) => (
          <li
            key={k}
            className="flex gap-3 border-l-4 border-brandred/80 pl-4 text-muted"
          >
            {t(k)}
          </li>
        ))}
      </ul>
      <div className="mt-12">
        <Button href="/contact">{t("cta")}</Button>
      </div>
    </Section>
  );
}
