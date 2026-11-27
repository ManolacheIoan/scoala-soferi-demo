"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, Phone, X, PenLine } from "lucide-react";
import { nav, site } from "@/content/site";
import { BASE } from "@/lib";
import { Logo } from "./Logo";

export function DemoBand() {
  return (
    <div className="relative z-50 bg-semnal px-4 py-2 text-center text-[13px] font-semibold text-navy sm:text-sm">
      Site demonstrativ realizat de Manotek — firmă fictivă
    </div>
  );
}

export function Header() {
  const path = usePathname();
  const home = path === "/" || path === "";
  const pre = home ? "" : `${BASE}/`;
  const [small, setSmall] = useState(false);
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const on = () => setSmall(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const close = () => menu.current?.removeAttribute("open");

  return (
    <header className={`sticky top-0 z-40 border-b transition-colors duration-300 ${small ? "border-ceata-2 bg-white/95 shadow-[0_10px_30px_-20px_rgba(20,33,61,.45)] backdrop-blur" : "border-transparent bg-white"}`}>
      <a href="#continut" className="skip">Sari la conținut</a>
      <div className={`bar mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 transition-[height] duration-300 sm:px-8 ${small ? "h-16" : "h-20"}`}>
        <a href={home ? "#top" : `${BASE}/`} aria-label="Volan Academy — prima pagină"><Logo /></a>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={pre + n.href} className="rounded-full px-3.5 py-2 text-[15px] font-medium text-asfalt transition hover:bg-ceata hover:text-navy">{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a href={site.telefon.href} className="hidden items-center gap-2 rounded-full px-3 py-2 text-[15px] font-semibold text-navy hover:bg-ceata xl:flex">
            <Phone aria-hidden="true" className="h-4 w-4" /> {site.telefon.afisat}
          </a>
          <a href={pre + "#inscriere"} className="btn btn-navy hidden !min-h-11 !py-2 sm:inline-flex">Înscrie-te</a>
          <details ref={menu} className="group lg:hidden">
            <summary aria-controls="meniu-mobil" aria-label="Meniu" className="grid h-11 w-11 place-items-center rounded-full border border-ceata-2 text-navy">
              <Menu aria-hidden="true" className="h-5 w-5 group-open:hidden" />
              <X aria-hidden="true" className="hidden h-5 w-5 group-open:block" />
            </summary>
            <nav id="meniu-mobil" aria-label="Mobil" className="absolute inset-x-0 top-full border-b border-ceata-2 bg-white px-5 pt-2 pb-6 shadow-xl">
              <ul className="divide-y divide-ceata-2">
                {nav.map((n) => (
                  <li key={n.href}><a onClick={close} href={pre + n.href} className="block py-3.5 font-display text-lg font-semibold text-navy">{n.label}</a></li>
                ))}
              </ul>
              <a onClick={close} href={pre + "#inscriere"} className="btn btn-yellow mt-4 w-full">Înscrie-te</a>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}

export function MobileBar() {
  const path = usePathname();
  const pre = path === "/" || path === "" ? "" : `${BASE}/`;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-white/10 bg-navy/95 p-2.5 pb-[max(.625rem,env(safe-area-inset-bottom))] backdrop-blur sm:hidden">
      <a href={site.telefon.href} className="btn btn-ghost !min-h-12"><Phone aria-hidden="true" className="h-4 w-4" /> Sună</a>
      <a href={pre + "#inscriere"} className="btn btn-yellow !min-h-12"><PenLine aria-hidden="true" className="h-4 w-4" /> Înscrie-te</a>
    </div>
  );
}
