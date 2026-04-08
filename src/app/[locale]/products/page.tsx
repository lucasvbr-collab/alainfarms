import { getTranslations } from "next-intl/server";
import { Section } from "@/components/Section";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/products";

export default async function ProductsPage() {
  const t = await getTranslations("products");

  return (
    <Section eyebrow={t("eyebrow")} title={t("title")}>
      <p className="mb-12 max-w-3xl text-lg leading-relaxed text-muted">
        {t("intro")}
      </p>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </Section>
  );
}
