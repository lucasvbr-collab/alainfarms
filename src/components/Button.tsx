import { Link } from "@/i18n/routing";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "inverse";
  className?: string;
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: Props) {
  const base =
    "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy";
  const styles =
    variant === "primary"
      ? "bg-navy text-white hover:bg-navy/90"
      : variant === "inverse"
        ? "border-2 border-white/80 text-white hover:bg-white/10"
        : "border-2 border-navy text-navy hover:bg-cream";

  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {children}
    </Link>
  );
}
