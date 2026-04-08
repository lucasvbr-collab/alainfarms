import { getTranslations } from "next-intl/server";
import { HomeAboutSection } from "@/components/HomeAboutSection";
import { PillarsSection } from "@/components/PillarsSection";
import { Section } from "@/components/Section";
import { ProductCard } from "@/components/ProductCard";
import { MinimalistHero } from "@/components/ui/minimalist-hero";
import { products } from "@/data/products";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  await params;
  const t = await getTranslations("home");
  const heroImage = "/camelait-hero-en.png";

  return (
    <>
      <MinimalistHero
        eyebrow={t("heroEyebrow")}
        headline={t.rich("heroHeadline", {
          line1: (chunks) => (
            <span className="block max-w-full text-[clamp(0.8125rem,2.4vw+0.35rem,1.375rem)] leading-[1.12] sm:text-lg sm:leading-tight md:text-xl lg:text-2xl">
              {chunks}
            </span>
          ),
          line2: (chunks) => (
            <span className="block text-2xl leading-[1.08] sm:text-3xl md:text-4xl lg:text-[2.35rem] lg:leading-tight xl:text-5xl">
              {chunks}
            </span>
          ),
          line3: (chunks) => (
            <span className="block text-2xl leading-[1.08] sm:text-3xl md:text-4xl lg:text-[2.35rem] lg:leading-tight xl:text-5xl">
              {chunks}
            </span>
          ),
          gold: (chunks) => <span className="text-gold">{chunks}</span>,
        })}
        subtitle={t("heroLead")}
        imageSrc={heroImage}
        imageAlt={t("heroImageAlt")}
        cta={{
          label: t("heroCtaPrimary"),
          href: "/camel-milk",
        }}
        ctaSecondary={{
          label: t("heroCtaExport"),
          href: "/export",
        }}
        stats={[
          { value: t("stat1Value"), label: t("stat1Label") },
          { value: t("stat2Value"), label: t("stat2Label") },
          { value: t("stat3Value"), label: t("stat3Label") },
        ]}
      />

      <PillarsSection
        eyebrow={t("pillarsEyebrow")}
        title={t("pillarsTitle")}
        items={[
          {
            iconSrc: "/pillars/3.png",
            title: t("pillar1Title"),
            text: t("pillar1Text"),
            imageAlt: t("pillar1IconAlt"),
          },
          {
            iconSrc: "/pillars/4.png",
            title: t("pillar2Title"),
            text: t("pillar2Text"),
            imageAlt: t("pillar2IconAlt"),
          },
          {
            iconSrc: "/pillars/5.png",
            title: t("pillar3Title"),
            text: t("pillar3Text"),
            imageAlt: t("pillar3IconAlt"),
          },
          {
            iconSrc: "/pillars/6.png",
            title: t("pillar4Title"),
            text: t("pillar4Text"),
            imageAlt: t("pillar4IconAlt"),
          },
        ]}
      />

      <HomeAboutSection
        eyebrow={t("aboutUsEyebrow")}
        titleWe={t("aboutUsTitleWe")}
        titleBrand={t("aboutUsTitleBrand")}
        body={t("aboutUsBody")}
        videoCaption={t("aboutUsVideoCaption")}
        videoSrc="/videos/camel-english-1.mp4"
      />

      <Section
        id="specialities"
        eyebrow={t("featuredEyebrow")}
        title={t("featuredTitle")}
      >
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </Section>
    </>
  );
}
