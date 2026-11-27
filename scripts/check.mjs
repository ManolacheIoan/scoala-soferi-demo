// Verificare cap-coadă în browser, la 4 lățimi. Folosire: node scripts/check.mjs <url-de-bază-cu-/-la-final>
import { chromium, devices } from "playwright";
const U = process.argv[2] ?? "http://localhost:4512/";
const b = await chromium.launch();
let fails = 0;
const check = (c, m) => { if (!c) fails++; console.log(`${c ? "OK  " : "FAIL"} ${m}`); };
const sizes = [
  ["mobil 375", { ...devices["iPhone 13"], viewport: { width: 375, height: 812 } }],
  ["tabletă 768", { viewport: { width: 768, height: 1024 } }],
  ["desktop 1280", { viewport: { width: 1280, height: 800 } }],
  ["desktop 1920", { viewport: { width: 1920, height: 1080 } }],
];
for (const [name, opts] of sizes) {
  const ctx = await b.newContext(opts);
  const p = await ctx.newPage();
  const errs = []; p.on("pageerror", (e) => errs.push(e.message)); p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
  const bad = []; p.on("response", (r) => r.status() >= 400 && !r.url().includes("nu-exista") && bad.push(r.status() + " " + r.url()));
  await p.goto(U, { waitUntil: "networkidle" });
  console.log(`\n== ${name}`);
  const mobile = opts.viewport.width < 1024;
  check(await p.isVisible("text=Site demonstrativ realizat de Manotek — firmă fictivă"), "banda demo vizibilă");
  check(await p.isVisible("header >> text=Volan"), "logo în header");
  const hrefs = await p.$$eval('a[href*="#"]', (as) => [...new Set(as.filter((a) => new URL(a.href).pathname === location.pathname).map((a) => new URL(a.href).hash))].filter((h) => h.length > 1));
  const missing = await p.evaluate((hs) => hs.filter((h) => !document.getElementById(h.slice(1))), hrefs);
  check(missing.length === 0, `toate ancorele au țintă${missing.length ? " LIPSĂ: " + missing : ""}`);
  check((await p.locator("#categorii article").count()) === 7, "7 categorii disponibile afișate");

  for (const id of ["categorii", "preturi", "pasi", "teste", "intrebari", "contact"]) {
    if (mobile) { await p.click('summary[aria-controls="meniu-mobil"]'); await p.click(`#meniu-mobil a[href$="#${id}"]`); }
    else await p.click(`nav[aria-label="Principal"] a[href$="#${id}"]`);
    // așteaptă finalul derulării line (poziție stabilă), max ~4 s
    for (let t = 0, last = -1; t < 20; t++) { await p.waitForTimeout(200); const y = await p.evaluate(() => scrollY); if (y === last) break; last = y; }
    const r = await p.evaluate((i) => ({ top: Math.round(document.getElementById(i).getBoundingClientRect().top), hb: Math.round(document.querySelector("header").getBoundingClientRect().bottom) }), id);
    const closed = mobile ? !(await p.locator("#meniu-mobil").isVisible()) : true;
    check(r.top >= r.hb - 30 && r.top < r.hb + 80 && closed, `#${id}: sub header (${r.top} vs ${r.hb})${mobile ? ", meniu închis" : ""}`);
  }
  if (opts.viewport.width < 640) check((await p.locator('div.fixed a:has-text("Sună")').isVisible()) && (await p.locator('div.fixed a:has-text("Înscrie-te")').isVisible()), "bara fixă jos: Sună + Înscrie-te");

  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo({ top: y, behavior: "instant" }); await new Promise((r) => setTimeout(r, 40)); } });
  await p.waitForTimeout(1200);
  const sw = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  check(sw <= 0, `fără scroll orizontal (${sw}px)`);
  const imgs = await p.$$eval("img", (xs) => xs.filter((x) => x.offsetParent !== null).map((x) => ({ s: x.currentSrc, ok: x.complete && x.naturalWidth > 0, alt: x.alt })));
  const broken = imgs.filter((i) => !i.ok || !i.alt);
  check(broken.length === 0 && imgs.length >= 4, `toate cele ${imgs.length} poze vizibile se încarcă și au alt ${broken.map((x) => x.s).join(" ")}`);

  // Test
  const quiz = p.locator("#teste");
  let correct = 0;
  for (let k = 0; k < 10; k++) {
    const opt = quiz.locator("fieldset button >> nth=0");
    await opt.click(); await p.waitForTimeout(120);
    const fb = await quiz.locator("[aria-live] strong").innerText();
    if (/Corect/.test(fb)) correct++;
    await quiz.locator('button:has-text("Următoarea"), button:has-text("Vezi scorul")').click(); await p.waitForTimeout(450);
  }
  const fin = await quiz.locator("h3").innerText();
  check(fin.includes(`${correct} din 10`) && correct === 2, `test: feedback + scor final („${fin}”)`);
  await quiz.locator('button:has-text("Reia testul")').click(); await p.waitForTimeout(400);
  check(await quiz.locator("text=Întrebarea 1 din 10").isVisible(), "test: se poate relua");

  // Formular în pași
  const f = p.locator("#inscriere form");
  await p.locator("#categorii article", { hasText: "Motocicletă medie" }).locator("a").click(); await p.waitForTimeout(900);
  check(await f.locator('input[value="A2"]').isChecked(), "cardul categoriei preselectează categoria în formular");
  await f.locator('label:has-text("Autoturism")').first().click();
  await f.locator("button[type=submit]").click(); await p.waitForTimeout(400);
  await f.locator("button[type=submit]").click(); await p.waitForTimeout(200);
  check((await f.locator(".field-err").count()) === 2 && (await p.evaluate(() => document.activeElement?.getAttribute("name"))) === "nume", "pasul 2 gol: 2 erori, focus pe Nume");
  await f.locator("[name=nume]").fill("Ana Test"); await f.locator("[name=varsta]").fill("18"); await f.locator("[name=email]").fill("gresit@");
  await f.locator("button[type=submit]").click(); await p.waitForTimeout(200);
  check(await f.locator(".field-err", { hasText: "email" }).isVisible(), "email greșit respins");
  await f.locator("[name=email]").fill("");
  await f.locator("button[type=submit]").click(); await p.waitForTimeout(400);
  await f.locator("button[type=submit]").click(); await p.waitForTimeout(200);
  check(await f.locator(".field-err", { hasText: "programul" }).isVisible(), "program neales: eroare");
  await f.locator('label:has-text("Weekend")').click(); await f.locator("[name=observatii]").fill("Doar sâmbăta");
  await f.locator("button[type=submit]").click(); await p.waitForTimeout(400);
  await f.locator("[name=telefon]").fill("123"); await f.locator("button[type=submit]").click(); await p.waitForTimeout(200);
  check((await f.locator(".field-err").count()) === 2, "telefon invalid + fără acord: 2 erori");
  await f.locator("[name=telefon]").fill("0722 123 456"); await f.locator("[name=acord]").check();
  await f.locator("button[type=submit]").click(); await p.waitForTimeout(400);
  const rez = await f.locator("dl").innerText();
  check(/B — Autoturism/.test(rez) && /Ana Test/.test(rez) && /18 ani/.test(rez) && /Weekend/.test(rez) && /0722 123 456/.test(rez), "rezumat complet");
  const wa = decodeURIComponent(await f.locator('a:has-text("WhatsApp")').getAttribute("href"));
  check(wa.startsWith("https://wa.me/?text=") && wa.includes("Ana Test") && wa.includes("Doar sâmbăta"), "link WhatsApp precompletat");
  await f.locator('button:has-text("Trimite înscrierea")').click(); await p.waitForTimeout(200);
  check(await f.locator(".note-demo").isVisible(), "Formspree placeholder: mesaj demo");
  await f.locator('button[aria-label="Modifică: Nume"]').click(); await p.waitForTimeout(400);
  check((await f.locator("[name=nume]").inputValue()) === "Ana Test", "Modifică păstrează datele");

  await p.click("#intrebari summary >> nth=0");
  check(await p.locator("#intrebari details >> nth=0").evaluate((d) => d.open), "FAQ: acordeonul se deschide");
  await p.click('#contact button:has-text("Afișează harta")'); await p.waitForTimeout(300);
  check(await p.locator("#contact iframe").count() === 1, "harta se încarcă la cerere");
  check(await p.$$eval("a[target=_blank]", (as) => as.every((a) => /noopener/.test(a.rel))), "linkuri externe cu rel=noopener");

  for (const [path, t] of [["confidentialitate/", "confidențialitate"], ["cookies/", "cookies"]]) {
    const r = await p.goto(U + path, { waitUntil: "networkidle" });
    check(r.status() === 200 && (await p.title()).includes(t) && (await p.isVisible("text=Site demonstrativ realizat de Manotek")) && (await p.isVisible("text=Text exemplu — de verificat")), `/${path}: 200, titlu, bandă demo, „text exemplu”`);
  }
  await p.locator("header nav a, #meniu-mobil a").first().evaluate((a) => a.href).then((h) => check(h.endsWith("/#categorii"), `din subpagină, meniul duce la prima pagină (${h})`));
  const r404 = await p.goto(U + "nu-exista/");
  check(r404.status() === 404 && (await p.title()).includes("Pagina nu există"), "404 personalizat");
  const realErrs = errs.filter((e) => !/404|Failed to load resource/.test(e));
  check(realErrs.length === 0, `fără erori în consolă ${realErrs.join(" | ")}`);
  check(bad.length === 0, `fără resurse lipsă ${bad.join(" | ")}`);
  await ctx.close();
}
for (const f of ["sitemap.xml", "robots.txt", "og.jpg", "icon.svg", "apple-icon.png"]) {
  const r = await fetch(U + f); check(r.ok, `/${f} ${r.status}`);
}
console.log(`\n${fails ? fails + " PROBLEME" : "TOTUL OK"}`);
await b.close();
process.exit(fails ? 1 : 0);
