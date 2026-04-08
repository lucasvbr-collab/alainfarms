"use client";

import { useLocale } from "next-intl";
import { useEffect } from "react";

/** Syncs document.documentElement lang and dir with active locale (SSR root is en). */
export function SetHtmlLang() {
  const locale = useLocale();

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);

  return null;
}
