// Generează app/apple-icon.png (180×180) și public/og.jpg (1200×630) din siglă + poza hero.
import sharp from "sharp";
import fs from "node:fs";
const icon = fs.readFileSync("app/icon.svg");
await sharp(icon, { density: 600 }).resize(180, 180).png().toFile("app/apple-icon.png");
const text = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#14213D" stop-opacity=".98"/><stop offset=".55" stop-color="#14213D" stop-opacity=".85"/><stop offset="1" stop-color="#14213D" stop-opacity=".1"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <rect width="1200" height="46" fill="#FFC93C"/>
  <text x="60" y="31" font-family="Arial, Helvetica, sans-serif" font-size="20" font-weight="700" fill="#14213D">SITE DEMONSTRATIV REALIZAT DE MANOTEK — FIRMĂ FICTIVĂ</text>
  <text x="60" y="250" font-family="Arial, Helvetica, sans-serif" font-size="30" font-weight="700" fill="#FFC93C" letter-spacing="4">ȘCOALĂ DE ȘOFERI · TECUCI</text>
  <text x="60" y="350" font-family="Arial, Helvetica, sans-serif" font-size="84" font-weight="800" fill="#ffffff">Permisul tău,</text>
  <text x="60" y="445" font-family="Arial, Helvetica, sans-serif" font-size="84" font-weight="800" fill="#FFC93C">fără stres</text>
  <text x="60" y="555" font-family="Arial, Helvetica, sans-serif" font-size="40" font-weight="800" fill="#ffffff">Volan Academy</text>
  <g stroke="#FFC93C" stroke-width="8"><line x1="0" y1="610" x2="1200" y2="610" stroke-dasharray="60 40"/></g>
</svg>`;
await sharp("public/images/hero-1280.webp").resize(1200, 630, { fit: "cover", position: "right" })
  .composite([{ input: Buffer.from(text) }]).jpeg({ quality: 82 }).toFile("public/og.jpg");
console.log("ok");
