# Volan Academy — școală de șoferi (DEMO)

Site demonstrativ realizat de Manotek pentru o **firmă fictivă**. Toate datele sunt exemple.

Live: https://manolacheioan.github.io/scoala-soferi-demo/

## Stack
Next.js 16 (App Router, `output: "export"`) · TypeScript · Tailwind CSS 4 · Framer Motion · lucide-react · next/font (Outfit + Inter).
Publicare: GitHub Actions → GitHub Pages (`.github/workflows/pages.yml`, `BASE_PATH=/scoala-soferi-demo`).

## Unde schimb conținutul
**Tot conținutul este în `content/site.ts`.**

- **Categorii** — lista `categorii`. Pune `disponibila: true/false` ca să afișezi sau să ascunzi o categorie (AM e ascunsă implicit). Câmpurile `ce`, `varsta`, `durata`, `pret` apar direct pe card; schema.org `Course` se generează automat pentru categoriile disponibile, iar formularul de înscriere le oferă doar pe acestea.
- **Prețuri pe categorie** — câmpul `pret` din fiecare categorie (ex. `"2.800–3.500 lei [exemplu]"` sau `"la cerere"`).
- **Pachete** (Standard / Plus / Intensiv) — `pachete.lista` (nume, preț, ce include); textul despre rate — `pachete.rate`.
- Pași, acte, întrebări test, flotă, instructori, „De ce noi”, FAQ, programe din formular — tot în același fișier.
- **Date firmă** — obiectul `site` (telefon, email, adresă, program, WhatsApp, endpoint Formspree, link Google, CUI, autorizație ARR).

Orice text pus între paranteze drepte, de ex. `[exemplu]` sau `[de completat]`, apare pe site ca etichetă vizibilă cu contur punctat. Când pui datele reale, șterge parantezele.

## Formular
Trimite prin Formspree: pune endpoint-ul real în `site.formspree`. Cât timp conține `XXXX`, butonul afișează un mesaj demo. Butonul WhatsApp deschide un mesaj precompletat; pune numărul în `site.whatsapp` (format `40722123456`).

## Comenzi
```bash
npm run dev            # dezvoltare
npm run build          # export static în out/
npm run lint && npm run typecheck
node scripts/serve.mjs 4512                 # servește out/ (gzip, 404) pentru teste
npm run check -- http://localhost:4512/     # verificare cap-coadă în browser, 4 lățimi
npm run lighthouse -- http://localhost:4512/
node scripts/images.mjs <folder-surse>      # reface pozele WebP
node scripts/brand.mjs                      # reface og.jpg și apple-icon.png
```
