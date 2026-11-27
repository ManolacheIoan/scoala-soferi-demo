import type { Metadata } from "next";
import { BASE } from "@/lib";
import { SignOctagon } from "@/components/Art";

export const metadata: Metadata = { title: "Pagina nu există", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="dark asphalt py-28 text-center text-white">
      <SignOctagon className="mx-auto h-20 w-20 text-semnal" />
      <h1 className="mt-6 font-display text-4xl font-extrabold">Ai ieșit de pe traseu</h1>
      <p className="mt-3 text-white/75">Pagina pe care o cauți nu există.</p>
      <a href={`${BASE}/`} className="btn btn-yellow mt-8">Înapoi la prima pagină</a>
    </section>
  );
}
