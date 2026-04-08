"use client";

import { useCallback, useRef, useState } from "react";
import { motion, useMotionValue, animate } from "framer-motion";
import { useTranslations } from "next-intl";

const SEGMENT_COUNT = 8;
const SEGMENT_DEG = 360 / SEGMENT_COUNT;

const WHEEL_COLORS = [
  "#0d9488",
  "#38bdf8",
  "#f472b6",
  "#fb923c",
  "#e2e8f0",
  "#22c55e",
  "#ef4444",
  "#ea580c",
] as const;

function mod(n: number, m: number) {
  return ((n % m) + m) % m;
}

/** Centre of segment i in degrees clockwise from top (pointer). */
function segmentCenterDeg(i: number) {
  return i * SEGMENT_DEG + SEGMENT_DEG / 2;
}

function buildConicGradient() {
  const stops: string[] = [];
  for (let i = 0; i < SEGMENT_COUNT; i++) {
    const a0 = i * SEGMENT_DEG;
    const a1 = (i + 1) * SEGMENT_DEG;
    stops.push(`${WHEEL_COLORS[i]} ${a0}deg ${a1}deg`);
  }
  return `conic-gradient(from 0deg, ${stops.join(", ")})`;
}

type Props = {
  prizes: string[];
  onWin?: (index: number) => void;
};

export function PrizeWheel({ prizes, onWin }: Props) {
  const t = useTranslations("spin");
  const rotation = useMotionValue(0);
  const rotationRef = useRef(0);
  const [spinning, setSpinning] = useState(false);
  const [pendingIndex, setPendingIndex] = useState<number | null>(null);

  const spin = useCallback(() => {
    if (spinning || prizes.length !== SEGMENT_COUNT) return;

    const winIndex = Math.floor(Math.random() * SEGMENT_COUNT);
    const fullSpins = 5 + Math.floor(Math.random() * 4);
    const prev = rotationRef.current;
    const prevMod = mod(prev, 360);
    const targetMod = mod(-segmentCenterDeg(winIndex), 360);
    let delta = mod(targetMod - prevMod, 360);
    if (delta < 24) delta += 360;
    const next = prev + fullSpins * 360 + delta;

    setSpinning(true);
    setPendingIndex(winIndex);

    animate(rotation, next, {
      duration: 4,
      ease: [0.2, 0.85, 0.15, 1],
      onComplete: () => {
        rotationRef.current = next;
        setSpinning(false);
        setPendingIndex(null);
        onWin?.(winIndex);
      },
    });
  }, [spinning, prizes.length, rotation, onWin]);

  return (
    <div className="flex w-full max-w-md flex-col items-center">
      <div
        className="relative w-[min(92vw,22rem)] sm:w-[min(88vw,24rem)] md:w-[min(26rem,90vw)]"
        style={{ aspectRatio: "1" }}
      >
        <div
          className="pointer-events-none absolute left-1/2 top-0 z-20 -translate-x-1/2"
          style={{ marginTop: "-2px" }}
          aria-hidden
        >
          <div
            className="h-0 w-0 border-x-[12px] border-x-transparent border-t-[20px] border-t-gold drop-shadow-md"
            style={{ filter: "drop-shadow(0 2px 3px rgba(0,0,0,0.4))" }}
          />
        </div>

        <motion.div
          className="absolute inset-0 rounded-full border-[10px] border-brandred shadow-[0_0_0_4px_rgba(220,38,38,0.35),inset_0_0_0_3px_rgba(255,255,255,0.15)]"
          style={{
            rotate: rotation,
            background: buildConicGradient(),
          }}
        >
          {prizes.map((label, i) => {
            const angle = segmentCenterDeg(i);
            return (
              <div
                key={i}
                className="pointer-events-none absolute left-1/2 top-1/2 z-[15] max-w-[28%] text-center"
                style={{
                  transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(calc(-1 * clamp(6.25rem, 28vw, 7.75rem)))`,
                }}
              >
                <span
                  className="line-clamp-2 block px-0.5 text-[8px] font-medium uppercase leading-snug text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] sm:text-[8px] md:text-[9px] lg:text-[10px]"
                  style={{
                    transform: `rotate(${-angle}deg)`,
                  }}
                >
                  {label}
                </span>
              </div>
            );
          })}
          <div className="pointer-events-none absolute inset-[38%] z-0 rounded-full border-2 border-white/25 bg-gradient-to-br from-[#d4af37] via-[#c9a84c] to-[#8b6914] shadow-inner" />
        </motion.div>

        <div className="pointer-events-none absolute inset-0 z-[25] flex items-center justify-center">
          <span className="font-rakkas text-xs font-normal uppercase tracking-wider text-navy drop-shadow-[0_1px_1px_rgba(255,255,255,0.5)] sm:text-sm md:text-base">
            {t("spinLabel")}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={spin}
        disabled={spinning}
        className="mt-8 rounded-full bg-gold px-8 py-3 text-sm font-semibold text-navy shadow-md transition hover:bg-gold/90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {spinning ? t("spinning") : t("spinButton")}
      </button>

      <div
        className="mt-6 min-h-[1.5rem] text-center"
        role="status"
        aria-live="polite"
      >
        {spinning && pendingIndex !== null && (
          <span className="sr-only">{t("spinning")}</span>
        )}
      </div>
    </div>
  );
}
