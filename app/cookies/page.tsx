import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import { og } from "@/lib";

const t = "Politica de cookies";
const d = "Ce cookie-uri folosește site-ul Volan Academy, școală de șoferi Tecuci (firmă fictivă). Text exemplu.";
export const metadata: Metadata = { title: t, description: d, alternates: { canonical: "./" }, openGraph: og(t, d, "./") };

export default function Page() {
  return (
    <Legal titlu={t}>
      <h2>Pe scurt</h2>
      <p>Site-ul nu folosește cookie-uri de analiză sau de publicitate. Testul online și formularul funcționează în browserul tău, fără să salveze cookie-uri.</p>
      <h2>Harta Google</h2>
      <p>Harta din secțiunea Contact se încarcă doar dacă apeși „Afișează harta”. Abia atunci Google poate seta cookie-uri proprii, conform politicii Google.</p>
      <h2>Cum le controlezi</h2>
      <p>Poți șterge sau bloca cookie-urile din setările browserului oricând.</p>
    </Legal>
  );
}
