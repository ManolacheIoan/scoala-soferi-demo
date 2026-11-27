// Prelucrează pozele sursă (Unsplash) cu aceeași corecție (luminoase, ușor reci) și le exportă WebP responsive.
// Folosire: node scripts/images.mjs <folder-surse>
import sharp from "sharp";
const src = process.argv[2];
const names = ["hero", "volan", "drum", "oras", "moto", "camion", "sala", "masina"];
const widths = [480, 828, 1280, 1920];
const out = {};
for (const name of names) {
  const base = sharp(`${src}/${name}.jpg`).rotate();
  const meta = await base.metadata();
  const graded = await base
    .modulate({ saturation: 0.9, brightness: 1.04 })
    .composite([{ input: { create: { width: meta.width, height: meta.height, channels: 4, background: { r: 20, g: 33, b: 61, alpha: 0.12 } } }, blend: "soft-light" }])
    .toBuffer();
  for (const w of widths) {
    if (w > meta.width) continue;
    await sharp(graded).resize({ width: w }).webp({ quality: 70, effort: 6 }).toFile(`public/images/${name}-${w}.webp`);
  }
  out[name] = { w: meta.width, h: meta.height };
}
console.log(JSON.stringify(out));
