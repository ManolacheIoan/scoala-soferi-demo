import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { categorii, nav, site } from "@/content/site";
import { BASE } from "@/lib";
import { Logo } from "./Logo";
import { T } from "./T";

export function Footer() {
  const year = 2026;
  return (
    <footer className="dark asphalt pb-24 text-white/80 sm:pb-0">
      <div className="mx-auto max-w-7xl px-5 pt-16 sm:px-8">
        <div className="road-divider opacity-25" style={{ ["--line" as string]: "#FFC93C" }} />
        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div>
            <Logo dark />
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-white/75">{site.descriere}</p>
            <p className="mt-5 inline-block rounded-lg border border-semnal/40 px-3 py-2 text-sm text-semnal">Site demonstrativ realizat de Manotek — firmă fictivă</p>
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-white">Navigare</h2>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {nav.map((n) => <li key={n.href}><a className="hover:text-semnal" href={`${BASE}/${n.href}`}>{n.label}</a></li>)}
              <li><a className="hover:text-semnal" href={`${BASE}/#inscriere`}>Înscriere</a></li>
            </ul>
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-white">Categorii</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-[15px]">
              {categorii.filter((c) => c.disponibila).map((c) => <li key={c.id}><a className="hover:text-semnal" href={`${BASE}/#categorii`}>Categoria {c.id}</a></li>)}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-white">Contact</h2>
            <ul className="mt-4 space-y-3 text-[15px]">
              <li className="flex gap-3"><MapPin aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-semnal" /><span><T>{site.adresa.afisat}</T></span></li>
              <li className="flex gap-3"><Phone aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-semnal" /><a className="hover:text-semnal" href={site.telefon.href}>{site.telefon.afisat} <span className="tbd">placeholder</span></a></li>
              <li className="flex gap-3"><Mail aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-semnal" /><a className="hover:text-semnal" href={`mailto:${site.email}`}>{site.email}</a></li>
              <li className="flex gap-3"><Clock aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-semnal" /><span>Secretariat: {site.program[0].zile}, {site.program[0].ore} <span className="tbd">exemplu</span></span></li>
            </ul>
          </div>
        </div>
        <div className="grid gap-6 border-t border-white/10 py-8 text-sm md:grid-cols-[1fr_auto] md:items-center">
          <div className="space-y-1.5 text-white/70">
            <p><T>{site.legal.firma}</T> · CUI <T>{site.legal.cui}</T> · Reg. Com. <T>{site.legal.regCom}</T></p>
            <p>Autorizație ARR școală de conducători auto: <T>{site.legal.arr}</T></p>
            <p>© {year} Volan Academy · Demo Manotek · <a className="underline underline-offset-4 hover:text-semnal" href={`${BASE}/confidentialitate/`}>Confidențialitate</a> · <a className="underline underline-offset-4 hover:text-semnal" href={`${BASE}/cookies/`}>Cookies</a></p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="https://anpc.ro/ce-este-sal/" target="_blank" rel="noopener noreferrer" className="rounded-lg border border-white/25 px-3 py-2 font-semibold text-white hover:border-semnal hover:text-semnal">ANPC — SAL</a>
            <a href="https://consumer-redress.ec.europa.eu/" target="_blank" rel="noopener noreferrer" className="rounded-lg border border-white/25 px-3 py-2 font-semibold text-white hover:border-semnal hover:text-semnal">Soluționare online (SOL)</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
