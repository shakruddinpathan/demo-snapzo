// Downloads the original photos from dev.snapzo.in and saves small, optimised copies
// in public/images/. Run it once, or whenever the photos change:  npm run images
//
// Why: the originals are full-size JPEGs. WebP at the exact sizes the layout needs
// is several times smaller, and the browser picks the right size via srcset.

import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";
import { shoots } from "../src/data/content.js";

const SOURCE = "https://dev.snapzo.in";
const OUT = "public/images";
const PHOTO_WIDTHS = [320, 480, 640]; // originals are 640px wide; must match src/components/Photo.jsx
const QUALITY = 72;

async function download(path) {
  const res = await fetch(SOURCE + path);
  if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

await mkdir(`${OUT}/shoots`, { recursive: true });

// Shoot photos: one WebP per width (never upscaled beyond the original).
for (const shoot of shoots) {
  const original = await download(`/categories/${shoot.id}.jpg`);
  for (const width of PHOTO_WIDTHS) {
    const file = `${OUT}/shoots/${shoot.slug}-${width}.webp`;
    await sharp(original).resize({ width, withoutEnlargement: true }).webp({ quality: QUALITY }).toFile(file);
  }
  console.log("✓", shoot.slug);
}

// Logo: shown at most 32px tall, so 64px covers 2x (retina) screens.
const logo = await download("/logo.png");
await sharp(logo).resize({ height: 64 }).webp({ quality: 90 }).toFile(`${OUT}/logo.webp`);
console.log("✓ logo");

// Favicons.
const icon = await download("/logo512.png");
await writeFile("public/favicon.png", await sharp(icon).resize(64).png().toBuffer());
await writeFile("public/apple-touch-icon.png", await sharp(icon).resize(180).png().toBuffer());
console.log("✓ favicons");
