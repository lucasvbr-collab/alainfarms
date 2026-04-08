"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function scrollToHashTarget() {
  const raw = window.location.hash.replace(/^#/, "");
  if (!raw) return;
  const id = decodeURIComponent(raw);
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

/**
 * Ensures hash links work after next-intl / Next client navigations (not only full page loads).
 */
export function ScrollToHash() {
  const pathname = usePathname();

  useEffect(() => {
    const t = window.requestAnimationFrame(() => scrollToHashTarget());
    return () => window.cancelAnimationFrame(t);
  }, [pathname]);

  useEffect(() => {
    window.addEventListener("hashchange", scrollToHashTarget);
    return () => window.removeEventListener("hashchange", scrollToHashTarget);
  }, []);

  return null;
}
