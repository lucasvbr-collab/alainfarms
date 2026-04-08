"use client";

import { useLocale } from "next-intl";
import { routing, usePathname, useRouter } from "@/i18n/routing";

const labels: Record<string, string> = {
  en: "EN",
  fr: "FR",
  ar: "العربية",
};

export function LocaleSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div
      className="flex items-center gap-1 rounded-full border border-navy/15 bg-white/80 px-1 py-1 backdrop-blur-sm"
      role="navigation"
      aria-label="Language"
    >
      {routing.locales.map((loc) => (
        <button
          key={loc}
          type="button"
          onClick={() => router.replace(pathname, { locale: loc })}
          className={`rounded-full px-3 py-1 text-sm font-medium transition-colors ${
            locale === loc
              ? "bg-navy text-white"
              : "text-navy hover:bg-cream"
          }`}
        >
          {labels[loc] ?? loc.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
