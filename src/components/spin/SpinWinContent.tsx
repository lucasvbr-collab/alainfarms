"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { PrizeWheel } from "@/components/spin/PrizeWheel";
import { WinToast } from "@/components/spin/WinToast";

type Props = {
  prizes: string[];
};

function BottleIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      viewBox="0 0 24 48"
      className={`h-7 w-3.5 sm:h-8 sm:w-4 ${filled ? "text-gold" : "text-white/25"}`}
      aria-hidden
    >
      {filled ? (
        <path
          fill="currentColor"
          d="M8 4h8v6l3 4v26a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V14l3-4V4z"
        />
      ) : (
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          d="M8.75 4h6.5v5.5l2.75 3.5v27a2.25 2.25 0 0 1-2.25 2.25H8.25A2.25 2.25 0 0 1 6 40V13l2.75-3.5V4z"
        />
      )}
    </svg>
  );
}

function fireCelebrationConfetti() {
  void import("canvas-confetti").then((mod) => {
    const fire = mod.default;
    fire({
      particleCount: 100,
      spread: 70,
      origin: { x: 0.2, y: 0.85 },
      ticks: 200,
    });
    setTimeout(() => {
      fire({
        particleCount: 100,
        spread: 70,
        origin: { x: 0.8, y: 0.85 },
        ticks: 200,
      });
    }, 200);
  });
}

/**
 * Ordem: cabeçalho + estado; prémios com scan ao lado (desktop); roda no fim.
 */
export function SpinWinContent({ prizes }: Props) {
  const t = useTranslations("spin");
  const scanned = 7;
  const total = 8;
  const [toastOpen, setToastOpen] = useState(false);
  const [wonPrizeName, setWonPrizeName] = useState<string | null>(null);

  const handleWin = useCallback(
    (index: number) => {
      const name = prizes[index];
      if (name) {
        setWonPrizeName(name);
        setToastOpen(true);
        fireCelebrationConfetti();
      }
    },
    [prizes],
  );

  const closeToast = useCallback(() => {
    setToastOpen(false);
  }, []);

  return (
    <>
      <div className="flex w-full flex-col gap-12 lg:gap-14">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <h1 className="font-rakkas text-3xl font-normal uppercase tracking-wide text-white sm:text-4xl md:text-5xl">
              {t("title")}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
              {t("subtitle")}
            </p>
          </div>
          <div className="flex flex-col items-center text-center lg:items-end lg:text-end">
            <p className="font-sans text-lg font-bold text-white sm:text-xl">
              {t("greeting", { name: t("demoName") })}
            </p>
            <p className="mt-2 text-sm text-white/80 sm:text-base">
              {t("scannedLabel", { count: scanned })}
            </p>
            <div
              className="mt-2 flex flex-wrap justify-center gap-1.5 sm:gap-2 lg:justify-end"
              aria-label={`${scanned} of ${total} products`}
            >
              {Array.from({ length: total }, (_, i) => (
                <BottleIcon key={i} filled={i < scanned} />
              ))}
            </div>
          </div>
        </div>

        <div className="w-full">
          <h2 className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-gold sm:text-sm lg:text-start">
            {t("discoverPrizes")}
          </h2>
          <div className="mt-4 grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-10 xl:gap-14">
            <div className="mx-auto w-full max-w-md sm:max-w-lg lg:mx-0 lg:max-w-xl">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/20 shadow-lg">
                <Image
                  src="/spin/PRIZES.png"
                  alt={t("prizesImageAlt")}
                  width={1600}
                  height={900}
                  className="h-auto w-full"
                  sizes="(max-width: 1024px) 100vw, 36rem"
                  priority
                />
              </div>
            </div>
            <div className="flex flex-col items-center justify-center lg:min-w-[12rem] lg:max-w-[18rem] lg:shrink-0">
              <button
                type="button"
                className="w-full max-w-xs rounded-full bg-gold px-8 py-4 text-sm font-bold uppercase tracking-wide text-navy shadow-md transition hover:bg-gold/90 sm:max-w-sm sm:px-10 sm:text-base"
              >
                {t("scanCta")}
              </button>
              <p className="mt-3 max-w-xs text-center text-xs text-white/50 sm:max-w-sm">
                {t("scanDemoHint")}
              </p>
            </div>
          </div>
        </div>

        <div className="flex w-full justify-center border-t border-white/10 pt-10 lg:pt-14">
          <PrizeWheel prizes={prizes} onWin={handleWin} />
        </div>
      </div>

      <WinToast open={toastOpen} prizeName={wonPrizeName} onClose={closeToast} />
    </>
  );
}
