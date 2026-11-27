// Capturi full-page la 375 / 768 / 1280 / 1920. Folosire: node scripts/shots.mjs <url> <prefix>
import { chromium } from "playwright";
const [url, prefix = "shot"] = process.argv.slice(2);
const sizes = [[375, 812], [768, 1024], [1280, 800], [1920, 1080]];
const b = await chromium.launch();
for (const [w, h] of sizes) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.goto(url, { waitUntil: "networkidle" });
  for (let y = 0; y < 20000; y += 500) { await p.mouse.wheel(0, 500); await p.waitForTimeout(40); }
  await p.waitForTimeout(600);
  await p.screenshot({ path: `${prefix}-${w}.png`, fullPage: true });
  console.log("saved", `${prefix}-${w}.png`);
  await p.close();
}
await b.close();
