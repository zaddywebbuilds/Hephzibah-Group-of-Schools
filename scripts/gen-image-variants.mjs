/**
 * Generates responsive WebP variants beside each source photograph.
 *
 * The site is a static export, so next/image cannot resize anything at
 * request time; without this a 375px phone downloads the full 1280px JPEG.
 * Img.tsx emits these as a srcset and lets the browser pick.
 *
 * Run: node scripts/gen-image-variants.mjs
 */
import sharp from "sharp";
import { readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";

const DIR = "public/images";
const PHOTO_WIDTHS = [420, 768, 1200];
const LOGO_WIDTHS = [96, 192, 320];

const files = (await readdir(DIR)).filter(
  (f) => /\.(jpe?g|png)$/i.test(f) && !/-\d+\.(webp|jpg|png)$/i.test(f)
);

let generated = 0;
let bytes = 0;
// Which widths actually exist per image. Sources differ in size, so a width
// is skipped when it would upscale; emitting it in a srcset would 404.
const manifest = {};

for (const file of files) {
  const src = path.join(DIR, file);
  const base = file.replace(/\.(jpe?g|png)$/i, "");
  const isLogo = /logo/i.test(file);
  const widths = isLogo ? LOGO_WIDTHS : PHOTO_WIDTHS;
  const meta = await sharp(src).metadata();

  const made = [];
  for (const w of widths) {
    if (meta.width && w > meta.width) continue;
    const out = path.join(DIR, `${base}-${w}.webp`);
    await sharp(src)
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: isLogo ? 90 : 76, effort: 6 })
      .toFile(out);
    const size = (await stat(out)).size;
    bytes += size;
    generated++;
    made.push(w);
    console.log(`${base}-${w}.webp  ${(size / 1024).toFixed(0)}K`);
  }
  if (made.length) manifest[`/images/${file}`] = made;
}

await writeFile(
  "src/image-manifest.json",
  JSON.stringify(manifest, null, 2) + "\n"
);

console.log(
  `\n${generated} variants, ${(bytes / 1024 / 1024).toFixed(2)}MB total across all widths`
);
console.log(`manifest: ${Object.keys(manifest).length} images -> src/image-manifest.json`);
