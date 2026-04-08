/**
 * Copies Gemini glass mockups from ../imagens into public/products when present.
 * Run: node scripts/sync-gemini-products.mjs
 */
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const webRoot = join(__dirname, "..");
const imagens = join(webRoot, "..", "imagens");
const outDir = join(webRoot, "public", "products");

const map = [
  ["Gemini_Generated_Image_bc8d3obc8d3obc8d.png", "apple-juice.png"],
  ["Gemini_Generated_Image_dmwyokdmwyokdmwy.png", "camel-lowfat.png"],
  ["Gemini_Generated_Image_gkav5mgkav5mgkav.png", "pineapple-juice.png"],
  ["Gemini_Generated_Image_iaqrldiaqrldiaqr.png", "orange-juice.png"],
  ["Gemini_Generated_Image_og4goog4goog4goo.png", "camelait-full.png"],
  ["Gemini_Generated_Image_wfr6kbwfr6kbwfr6.png", "mango-grape.png"],
];

mkdirSync(outDir, { recursive: true });

for (const [srcName, destName] of map) {
  const from = join(imagens, srcName);
  const to = join(outDir, destName);
  if (existsSync(from)) {
    copyFileSync(from, to);
    console.log("Copied", destName);
  } else {
    console.warn("Skip (missing):", srcName);
  }
}
