import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const imagens = join(root, "..", "imagens");
const destDir = join(root, "public", "hero");

const files = [
  "Gemini_Generated_Image_bc8d3obc8d3obc8d.png",
  "Gemini_Generated_Image_dmwyokdmwyokdmwy.png",
  "Gemini_Generated_Image_gkav5mgkav5mgkav.png",
  "Gemini_Generated_Image_iaqrldiaqrldiaqr.png",
  "Gemini_Generated_Image_og4goog4goog4goo.png",
  "Gemini_Generated_Image_ti67doti67doti67.png",
  "Gemini_Generated_Image_wfr6kbwfr6kbwfr6.png",
];

mkdirSync(destDir, { recursive: true });

let ok = 0;
for (const name of files) {
  const from = join(imagens, name);
  const to = join(destDir, name);
  if (!existsSync(from)) {
    console.warn("Missing source:", from);
    continue;
  }
  copyFileSync(from, to);
  ok++;
}

console.log(`Copied ${ok}/${files.length} hero images to public/hero`);

const publicRoot = join(root, "public");
const montagem2 = join(imagens, "camelait_montagem2.png");
const montagem5 = join(imagens, "camelait_montagem5.png");
const fallbackHero = join(imagens, "Gemini_Generated_Image_bc8d3obc8d3obc8d.png");

/** Same hero art for every locale (EN / FR / AR): splash + bottles + WebGL ripple. */
function copyHeroMasterToPublic(sourcePath, label) {
  if (!existsSync(sourcePath)) return false;
  copyFileSync(sourcePath, join(publicRoot, "camelait-hero-en.png"));
  copyFileSync(sourcePath, join(publicRoot, "camelait-hero.png"));
  console.log(`camelait-hero-en.png + camelait-hero.png from ${label}`);
  return true;
}

if (!copyHeroMasterToPublic(montagem5, "camelait_montagem5.png")) {
  if (!copyHeroMasterToPublic(montagem2, "camelait_montagem2.png")) {
    if (existsSync(fallbackHero)) {
      copyFileSync(fallbackHero, join(publicRoot, "camelait-hero-en.png"));
      copyFileSync(fallbackHero, join(publicRoot, "camelait-hero.png"));
      console.log(
        "camelait-hero-en.png + camelait-hero.png from Gemini fallback (montagem missing)",
      );
    }
  }
}
