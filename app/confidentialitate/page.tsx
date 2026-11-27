import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import { site } from "@/content/site";
import { og } from "@/lib";

const t = "Politica de confidențialitate";
const d = "Cum prelucrează Volan Academy, școală de șoferi Tecuci (firmă fictivă), datele trimise prin formularul de înscriere. Text exemplu.";
export const metadata: Metadata = { title: t, description: d, alternates: { canonical: "./" }, openGraph: og(t, d, "./") };

export default function Page() {
  return (
    <Legal titlu={t}>
      <h2>Ce date colectăm</h2>
      <p>Când completezi formularul de înscriere, primim: numele, vârsta, categoria dorită, programul preferat și numărul de telefon. Nu cerem CNP sau copii după acte prin site.</p>
      <h2>De ce le folosim</h2>
      <ul><li>ca să te sunăm pentru înscriere și programarea orelor;</li><li>ca să îți răspundem la întrebări.</li></ul>
      <p>Temeiul este cererea ta (demersuri înainte de încheierea unui contract) și consimțământul dat prin bifarea acordului.</p>
      <h2>Cine mai vede datele</h2>
      <p>Formularul este trimis prin serviciul Formspree, care acționează ca împuternicit. Dacă alegi WhatsApp, mesajul este transmis prin aplicația WhatsApp, conform politicii acesteia.</p>
      <h2>Cât timp le păstrăm</h2>
      <p>Cererile care nu devin înscrieri se șterg după [de completat] luni.</p>
      <h2>Drepturile tale</h2>
      <p>Ai dreptul de acces, rectificare, ștergere, restricționare, opoziție și portabilitate, precum și dreptul de a depune plângere la ANSPDCP. Ne poți scrie la {site.email}.</p>
    </Legal>
  );
}
