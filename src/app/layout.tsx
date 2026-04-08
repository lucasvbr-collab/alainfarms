import type { ReactNode } from "react";
import {
  Cormorant_Garamond,
  Jura,
  Noto_Sans_Arabic,
  Rakkas,
} from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "600", "700"],
  display: "swap",
});

const sans = Jura({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const arabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-arabic",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/** Display para títulos principais (hero, secções). */
const rakkas = Rakkas({
  subsets: ["latin", "latin-ext"],
  variable: "--font-rakkas",
  weight: "400",
  display: "swap",
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${sans.variable} ${serif.variable} ${arabic.variable} ${rakkas.variable} min-h-screen font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
