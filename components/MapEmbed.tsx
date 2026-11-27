"use client";
import { useState } from "react";
import { MapPin } from "lucide-react";
import { site } from "@/content/site";

/** Harta Google se încarcă doar la cerere (mai rapid, fără cookie-uri terțe până la click). */
export function MapEmbed() {
  const [on, setOn] = useState(false);
  return (
    <div className="dark asphalt relative min-h-[22rem] overflow-hidden rounded-3xl lg:h-full">
      {on ? (
        <iframe title="Hartă Google: Tecuci, județul Galați (punct generic)" src={site.harta.embed} className="absolute inset-0 h-full w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      ) : (
        <>
          <svg aria-hidden="true" viewBox="0 0 600 450" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" fill="none">
            <path d="M-20 300C120 280 200 200 330 210s200 70 300 40" stroke="#2a3c66" strokeWidth="26" />
            <path d="M-20 300C120 280 200 200 330 210s200 70 300 40" stroke="#FFC93C" strokeWidth="2" strokeDasharray="14 14" />
            <path d="M190 -20c20 120 0 220 40 300s30 140 10 200" stroke="#22335a" strokeWidth="16" />
            <path d="M190 -20c20 120 0 220 40 300s30 140 10 200" stroke="#fff" strokeOpacity=".35" strokeWidth="1.5" strokeDasharray="10 12" />
            <path d="M-20 110h640" stroke="#1c2c50" strokeWidth="9" />
          </svg>
          <button type="button" onClick={() => setOn(true)} className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center text-white transition hover:bg-white/[.04]">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-semnal text-navy shadow-xl"><MapPin aria-hidden="true" className="h-7 w-7" /></span>
            <span className="font-display text-xl font-bold">Afișează harta Google</span>
            <span className="text-sm text-white/75">Punct generic: Tecuci (adresa firmei e fictivă)</span>
          </button>
        </>
      )}
    </div>
  );
}
