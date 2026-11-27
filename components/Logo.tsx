/** Sigla Volan Academy: volan stilizat cu o bandă de drum și marcaj galben. SVG propriu. */
export function LogoMark({ className = "h-10 w-10", dark = false }: { className?: string; dark?: boolean }) {
  const ring = dark ? "#fff" : "#14213D";
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="22" fill="none" stroke={ring} strokeWidth="5.5" />
      <path d="M11 29c6.5-3.2 13-4.5 21-4.5S46.5 25.8 53 29" fill="none" stroke={ring} strokeWidth="5.5" strokeLinecap="round" />
      <path d="M26.5 54l3.2-19h4.6l3.2 19z" fill="#FFC93C" />
      <path d="M32 38.5v3.2M32 45.5v3.4" stroke={dark ? "#14213D" : "#fff"} strokeWidth="2" strokeLinecap="round" />
      <circle cx="32" cy="32" r="4.5" fill="#FFC93C" />
    </svg>
  );
}

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark dark={dark} className="h-10 w-10 shrink-0" />
      <span className="leading-none">
        <span className={`block font-display text-[1.3rem] font-extrabold tracking-tight ${dark ? "text-white" : "text-navy"}`}>
          Volan<span className={dark ? "text-semnal" : "text-navy"}> Academy</span>
        </span>
        <span className={`mt-1 block text-[.68rem] font-semibold tracking-[.16em] uppercase ${dark ? "text-white/70" : "text-muted"}`}>Școală de șoferi · Tecuci</span>
      </span>
    </span>
  );
}
