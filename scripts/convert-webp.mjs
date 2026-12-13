import sharp from "sharp";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
process.chdir(ROOT);

const PUBLIC = path.join(ROOT, "public");
const QUALITY = 84;
const LARGE_QUALITY = 75; // za slike koje kasnim prelazom prelaze 150 KB
const HERO_MAX_WIDTH = 1920;
const DEFAULT_MAX_WIDTH = 1200;

// Fajlovi koje NE konvertujemo (favikoni, apple touch ikone, logo koji nije fotografija)
const SKIP_BASENAMES = new Set([
  "favicon-16x16.png",
  "favicon-32x32.png",
  "apple-touch-icon.png",
  "android-chrome-192x192.png",
  "android-chrome-512x512.png",
  "favicon.ico",
  "logo-leaf.png",
]);

// Podfolder koji je vec optimizovan - ne dirati
const SKIP_DIRS = new Set(["images/substrate"]);

const isImage = (name) =>
  /\.(jpg|jpeg|png)$/i.test(name) && !SKIP_BASENAMES.has(name);

const shouldSkipDir = (relDir) => {
  const parts = relDir.split(path.sep).filter(Boolean);
  return parts.some((p) => SKIP_DIRS.has(p));
};

const collect = (dir, relDir = "") => {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    const rel = relDir ? path.join(relDir, entry.name) : entry.name;
    if (entry.isDirectory()) {
      if (!shouldSkipDir(rel)) results.push(...collect(full, rel));
    } else if (entry.isFile() && isImage(entry.name)) {
      results.push({ full, rel });
    }
  }
  return results;
};

const images = collect(PUBLIC);
console.log(`Pronađeno ${images.length} slika za konverziju:`);
images.forEach((i) => console.log(" -", i.rel));

const metadata = {};

for (const { full, rel } of images) {
  const isHero = rel.toLowerCase() === "hero.jpg";
  const maxWidth = isHero ? HERO_MAX_WIDTH : DEFAULT_MAX_WIDTH;

  const out = full.replace(/\.(jpg|jpeg|png)$/i, ".webp");

  const img = sharp(full);
  const meta = await img.metadata();

  await img
    .resize({
      width: maxWidth,
      height: Math.round((meta.height || 0) * (maxWidth / (meta.width || maxWidth))),
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: QUALITY, effort: 6 })
    .toFile(out);

  const outMeta = await sharp(out).metadata();
  const outSize = fs.statSync(out).size;

  metadata[rel] = {
    webp: rel.replace(/\.(jpg|jpeg|png)$/i, ".webp"),
    width: outMeta.width,
    height: outMeta.height,
    size: outSize,
    originalSize: fs.statSync(full).size,
  };

  console.log(
    `✓ ${rel} → ${path.basename(out)} (${Math.round(outSize / 1024)} KB, ${outMeta.width}x${outMeta.height})`
  );

  // Obriši original ako je webp uspešno kreiran i manji
  fs.unlinkSync(full);
  console.log(`  obrisan original: ${rel}`);
}

fs.writeFileSync(
  "scripts/image-metadata.json",
  JSON.stringify(metadata, null, 2)
);
console.log(`\nGotovo. Konvertovano ${images.length} slika. Metadata sačuvano u scripts/image-metadata.json`);
