"use client";

import React, { type ReactNode, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { WaterRippleImage } from "@/components/ui/water-ripple-image";

interface MinimalistHeroProps {
  eyebrow: string;
  headline: ReactNode;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  cta: { label: string; href: string };
  ctaSecondary?: { label: string; href: string };
  stats: { value: string; label: string }[];
  className?: string;
  /** Anchor id for in-page navigation (header menu). */
  sectionId?: string;
}

const ease = [0.22, 1, 0.36, 1] as const;

const heroProductImageClassName =
  "h-auto w-[min(92vw,400px)] object-contain drop-shadow-[0_32px_72px_rgba(0,0,0,0.5)] sm:w-[min(90vw,440px)] md:w-[min(520px,52vw)] lg:w-[min(580px,48vw)] xl:w-[min(640px,44vw)] 2xl:w-[min(680px,40vw)]";

const heroProductImageSizes =
  "(max-width: 640px) 92vw, (max-width: 1024px) 52vw, (max-width: 1536px) 46vw, 680px";

function HeroProductVisual({ imageSrc, imageAlt }: { imageSrc: string; imageAlt: string }) {
  const [webglOk, setWebglOk] = useState(true);

  return (
    <div className="relative flex h-full min-h-[200px] w-full items-center justify-center md:min-h-[280px] lg:min-h-[320px]">
      <motion.div
        initial={{ scale: 0.75, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.9, ease, delay: 0.1 }}
        className="relative flex items-center justify-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.28 }}
          className="relative z-10"
        >
          <div className="hero-product-float">
            {!webglOk ? (
              <Image
                src={imageSrc}
                alt={imageAlt}
                width={900}
                height={900}
                priority
                sizes={heroProductImageSizes}
                className={heroProductImageClassName}
              />
            ) : (
              <WaterRippleImage
                src={imageSrc}
                alt={imageAlt}
                className={heroProductImageClassName}
                illumination={0.09}
                surfaceDistortion={0.036}
                waterDistortion={0.018}
                onUnavailable={(reason, detail) => {
                  if (process.env.NODE_ENV === "development") {
                    console.warn(
                      "[HeroProductVisual] next/image por falha WebGL:",
                      reason,
                      detail ?? "",
                    );
                  }
                  setWebglOk(false);
                }}
              />
            )}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export function MinimalistHero({
  eyebrow,
  headline,
  subtitle,
  imageSrc,
  imageAlt,
  cta,
  ctaSecondary,
  stats,
  className,
  sectionId = "home",
}: MinimalistHeroProps) {
  return (
    <section
      id={sectionId}
      className={cn(
        "relative flex w-full scroll-mt-24 items-center overflow-x-hidden bg-navy py-[40px]",
        className,
      )}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 55% 55% at 78% 45%, rgba(201,168,76,0.07) 0%, transparent 65%)",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-content grid-cols-1 items-center gap-8 px-4 sm:px-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] md:gap-x-10 md:gap-y-6 lg:gap-x-12 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2, ease }}
          className="z-20 flex flex-col space-y-3 text-center md:space-y-4 md:text-start"
        >
          <span className="inline-flex items-center justify-center self-center rounded-full border border-gold/50 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold md:self-start">
            {eyebrow}
          </span>

          <h1 className="font-rakkas flex flex-col items-center gap-1 text-center font-normal uppercase tracking-wide text-white sm:gap-1.5 md:items-start md:gap-2 md:text-start">
            {headline}
          </h1>

          <p className="mx-auto max-w-md text-sm leading-relaxed text-white/75 md:mx-0 md:max-w-lg">
            {subtitle}
          </p>

          <div className="flex flex-wrap justify-center gap-3 pt-0.5 md:justify-start">
            <Link
              href={cta.href}
              className="inline-flex items-center justify-center rounded-full bg-gold px-6 py-3 text-sm font-semibold text-navy transition hover:bg-gold/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              {cta.label}
            </Link>
            {ctaSecondary && (
              <Link
                href={ctaSecondary.href}
                className="inline-flex items-center justify-center rounded-full border-2 border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                {ctaSecondary.label}
              </Link>
            )}
          </div>

          <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 md:justify-start md:gap-x-10">
            {stats.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.55 + i * 0.1, ease }}
                className="flex min-w-[88px] flex-col items-center text-center md:items-start md:text-start"
              >
                <span className="text-2xl font-bold text-gold md:text-3xl">
                  {s.value}
                </span>
                <p className="mt-1 max-w-[120px] text-[10px] font-medium uppercase leading-snug tracking-wider text-white/55">
                  {s.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="relative flex justify-center md:justify-end">
          <HeroProductVisual imageSrc={imageSrc} imageAlt={imageAlt} />
        </div>
      </div>
    </section>
  );
}
