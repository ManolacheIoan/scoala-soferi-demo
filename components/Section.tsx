import { T } from "./T";

export function SectionHead({ eyebrow, title, intro, dark = false, center = false }: { eyebrow: string; title: string; intro?: string; dark?: boolean; center?: boolean }) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <p className={`eyebrow ${dark ? "text-semnal" : "text-navy"}`}>{eyebrow}</p>
      <h2 className={`mt-4 font-display text-[2.1rem] leading-[1.08] font-extrabold tracking-tight text-balance sm:text-5xl ${dark ? "text-white" : "text-navy"}`}>{title}</h2>
      {intro && <p className={`mt-5 text-[17px] leading-relaxed ${dark ? "text-white/80" : "text-muted"}`}><T>{intro}</T></p>}
    </div>
  );
}

/** Separator între secțiuni: marcaj rutier întrerupt pe o bandă de asfalt. */
export function RoadDivider({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <div aria-hidden="true" className={tone === "dark" ? "bg-navy py-5" : "bg-white py-5"}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="road-divider" style={{ ["--line" as string]: tone === "dark" ? "#FFC93C" : "#d7dbe2" }} />
      </div>
    </div>
  );
}
