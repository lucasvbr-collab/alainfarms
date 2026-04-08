import { getTranslations } from "next-intl/server";
import { Button } from "@/components/Button";
import { Section } from "@/components/Section";

export default async function ExportPage() {
  const t = await getTranslations("export");
  const nav = await getTranslations("nav");
  const list = ["l1", "l2", "l3", "l4"] as const;

  return (
    <Section eyebrow={t("eyebrow")} title={t("title")}>
      <p className="max-w-3xl text-lg leading-relaxed text-muted">{t("lead")}</p>
      <h3 className="font-rakkas mt-12 text-2xl font-normal text-navy">{t("listTitle")}</h3>
      <ul className="mt-6 space-y-4">
        {list.map((k) => (
          <li
            key={k}
            className="flex gap-3 border-l-4 border-navy/30 pl-4 text-muted"
          >
            {t(k)}
          </li>
        ))}
      </ul>
      <p className="mt-10 max-w-3xl text-sm italic text-muted">{t("note")}</p>
      <div className="mt-10">
        <Button href="/contact">{nav("contact")}</Button>
      </div>
    </Section>
  );
}
