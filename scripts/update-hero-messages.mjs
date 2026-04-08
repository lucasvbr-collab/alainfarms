import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const messagesDir = join(__dirname, "..", "messages");

function patch(locale, heroKeys) {
  const file = join(messagesDir, `${locale}.json`);
  const data = JSON.parse(readFileSync(file, "utf8"));
  const old = data.home;
  data.home = { ...heroKeys };
  for (const k of Object.keys(old)) {
    if (!(k in data.home)) data.home[k] = old[k];
  }
  writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
  console.log(`${locale}.json updated`);
}

patch("en", {
  heroEyebrow: "Now in Canada",
  heroLine1: "#1",
  heroAccent: "camel",
  heroLine2: "milk.",
  heroLead:
    "Camelait by Al Ain Farms: 45 years of heritage, fresh and powdered camel milk trusted across the Middle East. Now on Canadian tables.",
  heroCtaPrimary: "Discover Camelait",
  heroCtaExport: "Partner with us",
  heroImageAlt:
    "Camelait full cream and low fat camel milk bottles with a glass of fresh milk",
  stat1: "Camel milk in the UAE",
  stat2: "Years of heritage",
  stat3: "Now available",
});

patch("fr", {
  heroEyebrow: "Maintenant au Canada",
  heroLine1: "N°1",
  heroAccent: "lait de",
  heroLine2: "chamelle.",
  heroLead:
    "Camelait par Al Ain Farms : 45 ans de savoir\u2011faire, lait de chamelle frais et en poudre. Désormais sur les tables canadiennes.",
  heroCtaPrimary: "Découvrir Camelait",
  heroCtaExport: "Devenir partenaire",
  heroImageAlt:
    "Bouteilles Camelait plein gras et léger avec un verre de lait frais",
  stat1: "Lait de chamelle aux EAU",
  stat2: "Années de savoir\u2011faire",
  stat3: "Disponible maintenant",
});

patch("ar", {
  heroEyebrow: "الآن في كندا",
  heroLine1: "#1",
  heroAccent: "حليب",
  heroLine2: "الإبل.",
  heroLead:
    "كاميليت من مزارع العين: 45 عاماً من الإرث، حليب إبل طازج ومسحوق. نفس الجودة الآن على الموائد الكندية.",
  heroCtaPrimary: "اكتشف كاميليت",
  heroCtaExport: "الشراكة معنا",
  heroImageAlt:
    "زجاجات كاميليت كامل الدسم وقليل الدسم مع كوب من الحليب الطازج",
  stat1: "حليب إبل في الإمارات",
  stat2: "عاماً من الإرث",
  stat3: "متوفر الآن",
});
