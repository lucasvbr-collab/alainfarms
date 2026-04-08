"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import type { Product } from "@/data/products";

type Props = {
  product: Product;
};

export function ProductCard({ product }: Props) {
  const t = useTranslations("products");

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-navy/10 bg-cream/40 shadow-sm transition hover:border-gold/40 hover:shadow-md">
      <div className="relative aspect-[3/4] bg-white">
        <Image
          src={product.image}
          alt={t(product.nameKey)}
          fill
          className="object-contain p-6 transition duration-300 group-hover:scale-[1.02]"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="flex flex-1 flex-col border-t border-navy/10 p-5">
        <h3 className="font-rakkas text-lg font-normal text-navy">
          {t(product.nameKey)}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
          {t(product.descKey)}
        </p>
      </div>
    </article>
  );
}
