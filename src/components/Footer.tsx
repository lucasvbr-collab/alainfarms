import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";

export async function Footer() {
  const t = await getTranslations("footer");

  return (
    <footer className="border-t border-navy/10 bg-navy text-white">
      <div className="mx-auto max-w-content px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-serif text-xl text-gold">{t("tagline")}</p>
            <p className="mt-3 max-w-sm text-sm text-white/75">{t("blurb")}</p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-gold">
              {t("linksTitle")}
            </p>
            <ul className="mt-4 space-y-2 text-sm text-white/85">
              <li>
                <Link href={{ pathname: "/", hash: "home" }} className="hover:text-gold">
                  {t("home")}
                </Link>
              </li>
              <li>
                <Link
                  href={{ pathname: "/", hash: "standards" }}
                  className="hover:text-gold"
                >
                  {t("standards")}
                </Link>
              </li>
              <li>
                <Link href={{ pathname: "/", hash: "about" }} className="hover:text-gold">
                  {t("about")}
                </Link>
              </li>
              <li>
                <Link
                  href={{ pathname: "/", hash: "specialities" }}
                  className="hover:text-gold"
                >
                  {t("specialities")}
                </Link>
              </li>
              <li>
                <Link href="/export" className="hover:text-gold">
                  {t("export")}
                </Link>
              </li>
              <li>
                <Link href="/spin" className="hover:text-gold">
                  {t("spinWin")}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold">
                  {t("contact")}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-gold">
              {t("contactTitle")}
            </p>
            <p className="mt-4 text-sm text-white/80">{t("address")}</p>
            <p className="mt-2 text-sm text-white/80">
              <a href="tel:+97137114600" className="hover:text-gold">
                +971 3 711 4600
              </a>
            </p>
            <p className="mt-1 text-sm text-white/80">
              <a
                href="mailto:customercare@alainfarms.com"
                className="hover:text-gold"
              >
                customercare@alainfarms.com
              </a>
            </p>
          </div>
        </div>
        <p className="mt-10 border-t border-white/10 pt-8 text-center text-xs text-white/55">
          {t("legal")}
        </p>
      </div>
    </footer>
  );
}
