import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollToHash } from "@/components/ScrollToHash";
import { SetHtmlLang } from "@/components/SetHtmlLang";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const base =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://alainfarms.com";
  return {
    metadataBase: new URL(base),
    title: {
      default:
        locale === "fr"
          ? "Al Ain Farms | Produits laitiers des EAU"
          : locale === "ar"
            ? "مزارع العين | منتجات الألبان من الإمارات"
            : "Al Ain Farms | UAE dairy & camel milk",
      template: "%s | Al Ain Farms",
    },
    description:
      locale === "fr"
        ? "Marque emirati premium : lait de chamelle Camelait, jus et produits laitiers. Présence Canada."
        : locale === "ar"
          ? "علامة إماراتية رائدة في الحليب وجمل الحليب والعصائر. توسع في كندا."
          : "Emirati integrated food company: fresh milk, Camelait camel milk, juices. Expanding in Canada.",
    alternates: {
      canonical: `${base}/${locale}`,
      languages: {
        en: `${base}/en`,
        "fr-CA": `${base}/fr`,
        ar: `${base}/ar`,
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "fr" ? "fr_CA" : locale === "ar" ? "ar_AE" : "en_CA",
      siteName: "Al Ain Farms",
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as "en" | "fr" | "ar")) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const dir = locale === "ar" ? "rtl" : "ltr";
  const fontClass = locale === "ar" ? "font-arabic" : "font-sans";

  return (
    <NextIntlClientProvider messages={messages}>
      <div dir={dir} className={`min-h-screen ${fontClass}`}>
        <SetHtmlLang />
        <ScrollToHash />
        <Header />
        <main className="min-h-[60vh]">{children}</main>
        <Footer />
      </div>
    </NextIntlClientProvider>
  );
}
