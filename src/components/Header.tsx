import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { LocaleSwitcher } from "./LocaleSwitcher";

type NavLabelKey =
  | "home"
  | "standards"
  | "aboutUs"
  | "specialities"
  | "spinWin";

const NAV_ITEMS: ReadonlyArray<
  | { labelKey: NavLabelKey; pathname: "/"; hash: string }
  | { labelKey: NavLabelKey; pathname: "/spin" }
> = [
  { labelKey: "home", pathname: "/", hash: "home" },
  { labelKey: "standards", pathname: "/", hash: "standards" },
  { labelKey: "aboutUs", pathname: "/", hash: "about" },
  { labelKey: "specialities", pathname: "/", hash: "specialities" },
  { labelKey: "spinWin", pathname: "/spin" },
];

function navHref(item: (typeof NAV_ITEMS)[number]): string | { pathname: string; hash: string } {
  if ("hash" in item) {
    return { pathname: item.pathname, hash: item.hash };
  }
  return item.pathname;
}

export async function Header() {
  const t = await getTranslations("nav");

  const links = NAV_ITEMS.map((item) => ({
    labelKey: item.labelKey,
    href: navHref(item),
    label: t(item.labelKey),
  }));

  return (
    <header className="sticky top-0 z-50 border-b border-navy/10 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-content items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <Image
            src="/logo.svg"
            alt="Al Ain Farms"
            width={140}
            height={58}
            className="h-10 w-auto sm:h-11"
            priority
          />
        </Link>
        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Main"
        >
          {links.map(({ labelKey, href, label }) => (
            <Link
              key={labelKey}
              href={href}
              className="text-sm font-medium text-navy/85 transition hover:text-navy"
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <LocaleSwitcher />
        </div>
      </div>
      <nav
        className="flex flex-wrap justify-center gap-x-4 gap-y-2 border-t border-navy/5 px-4 py-2 md:hidden"
        aria-label="Main mobile"
      >
        {links.map(({ labelKey, href, label }) => (
          <Link
            key={labelKey}
            href={href}
            className="text-xs font-medium text-navy/80"
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
