#!/bin/sh
# Lighthouse pe mobil. Folosire: sh scripts/lh.sh <url> [folder-rezultate]
URL=${1:-http://localhost:4400/}; OUT=${2:-docs/lighthouse}; mkdir -p "$OUT"
CH=${CHROME_PATH:-$(find ~/Library/Caches/ms-playwright -name "Google Chrome for Testing" -type f -perm +111 | sort | tail -1)}
npx lighthouse "$URL" --chrome-path="$CH" --chrome-flags="--headless=new" --quiet --output=json --output=html --output-path="$OUT/mobil" >/dev/null 2>&1
node -e 'const r=require(process.argv[1]);console.log(Object.values(r.categories).map(c=>c.title+": "+Math.round(c.score*100)).join(" | "));for(const a of Object.values(r.audits))if(a.score!==null&&a.score<0.9&&a.scoreDisplayMode!=="informative"&&a.scoreDisplayMode!=="notApplicable")console.log(" -",a.id,a.score,a.displayValue||"")' "$(cd "$OUT" && pwd)/mobil.report.json"
