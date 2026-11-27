import {
  ArrowRight, Calendar, Car, Caravan, Check, Clock, Container, FileCheck2, FileText, HeartHandshake,
  Mail, MapPin, Motorbike, Phone, Scooter, Star, Truck, Users, Wallet, CalendarClock, Cake, ExternalLink, BadgeCheck,
} from "lucide-react";
import { acte, categorii, contoare, deCeNoi, flota, hero, instructori, intrebari, pachete, site } from "@/content/site";
import { Photo } from "@/components/Photo";
import { T } from "@/components/T";
import { RoadDivider, SectionHead } from "@/components/Section";
import { Reveal } from "@/components/ui";
import { Counter } from "@/components/Counter";
import { Steps } from "@/components/Steps";
import { Quiz } from "@/components/Quiz";
import { Enroll, PickCategory } from "@/components/Enroll";
import { MapEmbed } from "@/components/MapEmbed";
import { SignCurve, SignDiamond, SignRound, Silhouette } from "@/components/Art";

const vehicleIcon = { moped: Scooter, moto: Motorbike, car: Car, trailer: Caravan, truck: Truck, truckTrailer: Container } as const;
const whyIcon = { patience: HeartHandshake, calendar: Calendar, car: Car, docs: FileCheck2 } as const;

export default function Home() {
  const cats = categorii.filter((c) => c.disponibila).sort((a, b) => (a.id === "B" ? -1 : b.id === "B" ? 1 : 0));
  return (
    <>
      {/* 1. HERO */}
      <section id="top" className="dark asphalt relative overflow-hidden text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pt-14 pb-16 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:pt-20 lg:pb-24">
          <div className="relative z-10">
            <p className="eyebrow text-semnal">{hero.eticheta}</p>
            <h1 className="mt-5 font-display text-[3.45rem] leading-[.95] font-extrabold tracking-tight text-balance sm:text-7xl xl:text-[5.4rem]">
              Permisul tău, <span className="relative inline-block text-semnal">fără stres<svg aria-hidden="true" viewBox="0 0 300 16" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full"><path d="M2 10 Q150 0 298 8" fill="none" stroke="#FFC93C" strokeWidth="4" strokeLinecap="round" strokeDasharray="22 12" /></svg></span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">{hero.subtitlu}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#inscriere" className="btn btn-yellow text-lg">Înscrie-te <ArrowRight aria-hidden="true" className="h-5 w-5" /></a>
              <a href="#preturi" className="btn btn-ghost text-lg">Vezi prețurile</a>
            </div>
            <ul className="mt-8 grid gap-2.5 text-[15px] text-white/85 sm:grid-cols-3 sm:gap-4">
              {hero.puncte.map((p) => (
                <li key={p} className="flex items-start gap-2"><Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-semnal" strokeWidth={3} /><span><T>{p}</T></span></li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="relative overflow-hidden rounded-[2rem] shadow-[0_40px_100px_-30px_rgba(0,0,0,.7)] ring-1 ring-white/10">
              <Photo name="hero" priority sizes="(min-width:1024px) 46vw, 100vw" className="aspect-[4/3.4] sm:aspect-[4/3] [&_.photo-badge]:top-3 [&_.photo-badge]:bottom-auto [&_.photo-badge]:left-3 [&_.photo-badge]:right-auto" />
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy/70 to-transparent" />
            </div>
            <div className="absolute -top-6 -right-3 hidden rotate-6 text-semnal/80 sm:block"><SignCurve className="h-20 w-20" /></div>
            <div className="relative z-10 -mt-12 mx-3 grid grid-cols-3 gap-2 rounded-2xl bg-white p-3 text-navy shadow-2xl sm:mx-8 sm:gap-4 sm:p-5">
              {contoare.map((c) => (
                <div key={c.eticheta} className="text-center">
                  <p className="font-display text-2xl font-extrabold sm:text-4xl"><Counter value={c.valoare} suffix={c.sufix} /></p>
                  <p className="mt-1 text-[11px] leading-tight text-muted sm:text-[13px]"><T>{c.eticheta}</T></p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="h-3 bg-[repeating-linear-gradient(90deg,#FFC93C_0_44px,#14213d_44px_80px)]" />
      </section>

      {/* 2. CATEGORII */}
      <section id="categorii" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead eyebrow="Categorii de permis" title="Alege ce vrei să conduci" intro="De la motocicletă la camion. Fiecare categorie are vârsta ei minimă și un curs pe măsură." />
            <SignRound className="hidden h-20 w-20 text-ceata-2 md:block" />
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {cats.map((c, i) => {
              const I = vehicleIcon[c.icon];
              const star = c.id === "B";
              return (
                <Reveal as="li" key={c.id} delay={(i % 4) * 0.06} className={`h-full ${star ? "sm:col-span-2" : ""}`}>
                  <article className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border p-6 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(20,33,61,.5)] ${star ? "border-navy bg-navy text-white" : "border-ceata-2 bg-ceata/60 hover:border-navy/40 hover:bg-white"}`}>
                    <div aria-hidden="true" className={`absolute inset-x-0 top-0 h-1.5 origin-left scale-x-0 bg-[repeating-linear-gradient(90deg,#FFC93C_0_18px,transparent_18px_28px)] transition-transform duration-500 group-hover:scale-x-100 ${star ? "scale-x-100" : ""}`} />
                    <div className="flex items-start justify-between">
                      <span className={`font-display text-5xl font-extrabold tracking-tight ${star ? "text-semnal" : "text-navy"}`}>{c.id}</span>
                      <span className={`grid h-12 w-12 place-items-center rounded-2xl transition group-hover:rotate-[-6deg] ${star ? "bg-white/10 text-semnal" : "bg-white text-navy shadow-sm"}`}><I aria-hidden="true" className="h-6 w-6" strokeWidth={1.8} /></span>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold">{c.titlu}{star && <span className="ml-2 rounded-full bg-semnal px-2 py-0.5 align-middle text-xs font-bold text-navy">cel mai căutat</span>}</h3>
                    <p className={`mt-2 text-[15px] leading-relaxed ${star ? "max-w-md text-white/80" : "text-muted"}`}>{c.ce}{star && " Cea mai cerută categorie: curs teoretic, ore de condus în trafic real și pregătire pentru traseele de examen."}</p>
                    <ul className={`mt-5 space-y-2 border-t pt-4 text-[14px] ${star ? "border-white/15" : "border-ceata-2"}`}>
                      <li className="flex gap-2"><Cake aria-hidden="true" className={`h-4 w-4 shrink-0 ${star ? "text-semnal" : "text-navy"}`} /><span><span className="sr-only">Vârsta minimă: </span><span className="font-semibold">De la {c.varsta}</span></span></li>
                      <li className="flex gap-2"><Clock aria-hidden="true" className={`h-4 w-4 shrink-0 ${star ? "text-semnal" : "text-navy"}`} /><span><span className="sr-only">Durata cursului: </span><T>{c.durata}</T></span></li>
                      <li className="flex gap-2"><Wallet aria-hidden="true" className={`h-4 w-4 shrink-0 ${star ? "text-semnal" : "text-navy"}`} /><span className="font-semibold"><span className="sr-only">Preț: </span><T>{c.pret}</T></span></li>
                    </ul>
                    <div className={`mt-auto pt-5 ${star ? "[&_a]:text-semnal" : ""}`}><PickCategory id={c.id} label={`Înscrie-te la ${c.id}`} /></div>
                  </article>
                </Reveal>
              );
            })}
          </ul>
          <p className="mt-6 text-sm text-muted">Vârstele minime sunt generale. Verificați cerințele actuale la DRPCIV / la secretariat.</p>
        </div>
      </section>

      <RoadDivider />

      {/* 3. PREȚURI */}
      <section id="preturi" className="bg-white pt-14 pb-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead eyebrow="Prețuri și pachete" title="Un pachet pentru fiecare ritm" intro={pachete.nota} />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {pachete.lista.map((p, i) => (
              <Reveal key={p.nume} delay={i * 0.08}>
                <article className={`relative flex h-full flex-col rounded-3xl p-7 sm:p-8 ${p.recomandat ? "dark asphalt text-white shadow-[0_40px_80px_-35px_rgba(20,33,61,.8)] lg:-my-4 lg:py-12" : "border border-ceata-2 bg-white"}`}>
                  {p.recomandat && <span className="absolute -top-3.5 left-7 rounded-full bg-semnal px-3 py-1 font-display text-sm font-bold text-navy">Recomandat</span>}
                  <h3 className={`font-display text-2xl font-extrabold ${p.recomandat ? "text-white" : "text-navy"}`}>{p.nume}</h3>
                  <p className={`mt-2 text-[15px] ${p.recomandat ? "text-white/80" : "text-muted"}`}>{p.pentru}</p>
                  <p className={`mt-6 font-display text-4xl font-extrabold tracking-tight [&_.tbd]:text-[13px] [&_.tbd]:align-middle ${p.recomandat ? "text-semnal" : "text-navy"}`}><T>{p.pret}</T></p>
                  <p className={`text-sm ${p.recomandat ? "text-white/70" : "text-muted"}`}>categoria B, curs complet</p>
                  <ul className="mt-6 space-y-3 text-[15px]">
                    {p.include.map((x) => (
                      <li key={x} className="flex gap-3"><span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${p.recomandat ? "bg-semnal text-navy" : "bg-navy text-white"}`}><Check aria-hidden="true" className="h-3 w-3" strokeWidth={3.5} /></span><span><T>{x}</T></span></li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-8">
                    <a href="#inscriere" className={`btn w-full ${p.recomandat ? "btn-yellow" : "btn-outline"}`}>Alege {p.nume}</a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 flex flex-col gap-4 rounded-3xl bg-ceata p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <p className="flex items-center gap-3 font-display text-lg font-bold text-navy"><Wallet aria-hidden="true" className="h-6 w-6 shrink-0" /> <span><T>{pachete.rate}</T></span></p>
            <p className="text-[15px] text-muted">Categoriile A: 2.500–3.000 lei <span className="tbd">exemplu</span> · C și CE: la cerere</p>
          </div>
        </div>
      </section>

      {/* 4. PAȘI */}
      <section id="pasi" className="dark asphalt relative overflow-hidden py-20 text-white sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead dark eyebrow="Cum obții permisul" title="7 pași, de la înscriere la permis" intro="Îți arătăm drumul complet de la început. Știi mereu unde ești și ce urmează." />
            <div className="relative mt-10 hidden overflow-hidden rounded-3xl lg:block">
              <Photo name="drum" sizes="40vw" className="aspect-[4/3]" />
            </div>
            <p className="mt-6 text-sm text-white/70">Informații generale. Verificați cerințele actuale la DRPCIV / la secretariat.</p>
          </div>
          <Steps />
        </div>
      </section>

      {/* 5. ACTE */}
      <section id="acte" className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHead eyebrow="Acte necesare" title="Dosarul, fără bătăi de cap" intro="Ce pregătești pentru înscriere și pentru examen. Te ajutăm să nu uiți nimic." />
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-dashed border-navy/40 px-4 py-2 text-sm font-semibold text-navy"><FileText aria-hidden="true" className="h-4 w-4" /> Orientativ — {acte.nota.split(". ")[1]}</p>
            <div className="mt-8 hidden overflow-hidden rounded-3xl lg:block"><Photo name="sala" sizes="45vw" className="aspect-[16/9]" /></div>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2">
            {acte.lista.map((a, i) => (
              <Reveal as="li" key={a.titlu} delay={i * 0.05}>
                <div className="flex h-full gap-4 rounded-2xl border border-ceata-2 bg-ceata/50 p-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-navy font-display font-bold text-semnal">{i + 1}</span>
                  <div><h3 className="font-display text-lg font-bold text-navy">{a.titlu}</h3><p className="mt-1 text-[15px] leading-relaxed text-muted">{a.detaliu}</p></div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <RoadDivider />

      {/* 6. TESTE */}
      <section id="teste" className="relative overflow-hidden bg-white pt-14 pb-20 sm:pb-28">
        <SignDiamond className="pointer-events-none absolute top-24 -left-10 hidden h-48 w-48 text-ceata xl:block" />
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <SectionHead center eyebrow="Teste online" title="Ești pregătit? Încearcă 10 întrebări" intro="Alege un răspuns și vezi imediat dacă ai nimerit. La final primești scorul." />
          <p className="mx-auto mt-6 w-fit rounded-xl bg-semnal/30 px-4 py-2 text-center text-sm font-semibold text-navy">Exemplu de exercițiu — nu sunt întrebările oficiale DRPCIV</p>
          <div className="mt-10"><Quiz /></div>
        </div>
      </section>

      {/* 7. FLOTA */}
      <section id="flota" className="bg-ceata py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead eyebrow="Flota" title="Vehicule îngrijite, pentru siguranța ta" intro="Modelele de mai jos sunt generice, ca exemplu [exemplu]." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {flota.map((f, i) => (
              <Reveal key={f.tip} delay={i * 0.08}>
                <article className="group h-full overflow-hidden rounded-3xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <Photo name={f.poza} sizes="(min-width:768px) 31vw, 100vw" className="aspect-[16/10]" imgClassName="transition duration-700 group-hover:scale-105" />
                  <div className="p-6">
                    <p className="text-sm font-bold tracking-wide text-muted uppercase">Categoria {f.categorie}</p>
                    <h3 className="mt-1 font-display text-xl font-bold text-navy">{f.tip}</h3>
                    <p className="mt-1 text-[15px] text-muted"><T>{f.model}</T></p>
                    <ul className="mt-4 space-y-2 text-[15px]">
                      {f.detalii.map((x) => <li key={x} className="flex gap-2.5"><Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-navy" strokeWidth={3} /><span><T>{x}</T></span></li>)}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. INSTRUCTORI */}
      <section id="instructori" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead eyebrow="Instructori" title="Oameni calmi lângă tine, pe scaunul din dreapta" intro="Echipa se completează cu instructorii reali ai școlii [de completat]." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {instructori.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <article className="h-full overflow-hidden rounded-3xl border border-ceata-2">
                  <div className="dark asphalt relative grid aspect-[5/4] place-items-center text-white/80">
                    <Silhouette className="h-3/4 w-3/4" />
                    <span className="absolute top-4 left-4 rounded-full bg-semnal px-2.5 py-0.5 text-xs font-bold text-navy">exemplu</span>
                    <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2 bg-[repeating-linear-gradient(90deg,#FFC93C_0_30px,transparent_30px_52px)] opacity-80" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-lg font-bold text-navy"><T>{p.nume}</T></h3>
                    <p className="mt-1 text-[15px] font-semibold text-asfalt"><T>{p.rol}</T></p>
                    <p className="mt-2 text-[15px] text-muted"><T>{p.text}</T></p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. DE CE NOI */}
      <section id="de-ce-noi" className="relative overflow-hidden bg-semnal py-20 sm:py-24">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-3 bg-[repeating-linear-gradient(90deg,#14213d_0_44px,transparent_44px_80px)]" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead eyebrow="De ce Volan Academy" title="Înveți cu încredere. Părinții dorm liniștiți." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {deCeNoi.map((w, i) => {
              const I = whyIcon[w.icon as keyof typeof whyIcon];
              return (
                <Reveal key={w.titlu} delay={i * 0.07}>
                  <div className="h-full rounded-3xl bg-white/70 p-6 backdrop-blur transition hover:bg-white">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-navy text-semnal"><I aria-hidden="true" className="h-6 w-6" strokeWidth={1.8} /></span>
                    <h3 className="mt-5 font-display text-xl font-bold text-navy">{w.titlu}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink/80">{w.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. ÎNTREBĂRI */}
      <section id="intrebari" className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <SectionHead eyebrow="Întrebări frecvente" title="Ce ne întreabă toată lumea" intro="Nu găsești răspunsul? Sună-ne sau scrie-ne pe WhatsApp." />
            <div className="mt-8 hidden overflow-hidden rounded-3xl lg:block"><Photo name="volan" sizes="35vw" className="aspect-[4/3]" /></div>
          </div>
          <div className="divide-y divide-ceata-2 border-y border-ceata-2">
            {intrebari.map((f) => (
              <details key={f.q} className="group py-1">
                <summary className="flex items-center justify-between gap-4 rounded-lg py-4 font-display text-lg font-bold text-navy">
                  {f.q}
                  <span className="chev grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ceata transition-transform duration-300 group-open:bg-semnal" aria-hidden="true">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m6 9 6 6 6-6" /></svg>
                  </span>
                </summary>
                <p className="pr-12 pb-5 text-[16px] leading-relaxed text-muted"><T>{f.a}</T></p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 11. ÎNSCRIERE */}
      <section id="inscriere" className="dark asphalt relative overflow-hidden py-20 text-white sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
          <div>
            <SectionHead dark eyebrow="Înscriere online" title="Rezervă-ți locul în 1 minut" intro="Patru pași scurți. Te sunăm noi pentru detalii, fără nicio obligație." />
            <ul className="mt-8 space-y-4 text-[16px] text-white/85">
              <li className="flex gap-3"><BadgeCheck aria-hidden="true" className="h-5 w-5 shrink-0 text-semnal" /> Nu plătești nimic online</li>
              <li className="flex gap-3"><CalendarClock aria-hidden="true" className="h-5 w-5 shrink-0 text-semnal" /> Alegi programul care ți se potrivește</li>
              <li className="flex gap-3"><Users aria-hidden="true" className="h-5 w-5 shrink-0 text-semnal" /> Părinții pot completa în numele tău</li>
            </ul>
            <div className="mt-10 hidden overflow-hidden rounded-3xl ring-1 ring-white/10 lg:block"><Photo name="oras" sizes="35vw" className="aspect-[4/3]" /></div>
          </div>
          <Enroll />
        </div>
      </section>

      {/* 12. RECENZII */}
      <section id="recenzii" className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="flex flex-col items-center gap-8 rounded-[2rem] border border-ceata-2 bg-ceata/60 p-8 text-center sm:flex-row sm:p-10 sm:text-left">
            <div className="shrink-0">
              <p className="font-display text-6xl font-extrabold text-navy [&_.tbd]:text-[13px] [&_.tbd]:align-middle"><T>{site.google.nota}</T></p>
              <div className="mt-2 flex justify-center gap-1 text-navy sm:justify-start" role="img" aria-label="Cinci stele (notă exemplu, nu reală)">
                {[0, 1, 2, 3, 4].map((s) => <Star key={s} aria-hidden="true" className="h-5 w-5 fill-semnal" strokeWidth={1.5} />)}
              </div>
            </div>
            <div className="flex-1">
              <h2 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Ce spun cursanții pe Google</h2>
              <p className="mt-2 text-[15px] text-muted">Nota și numărul de recenzii se completează cu datele reale ale școlii. <T>{site.google.recenzii}</T></p>
              <a href={site.google.link} target="_blank" rel="noopener noreferrer" className="btn btn-navy mt-5">Vezi recenziile pe Google <ExternalLink aria-hidden="true" className="h-4 w-4" /></a>
            </div>
          </div>
        </div>
      </section>

      <RoadDivider />

      {/* 13. CONTACT */}
      <section id="contact" className="bg-white pt-14 pb-20 sm:pb-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-2">
          <div>
            <SectionHead eyebrow="Contact" title="Treci pe la noi sau sună-ne" />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              <li className="rounded-2xl border border-ceata-2 p-5"><MapPin aria-hidden="true" className="h-6 w-6 text-navy" /><h3 className="mt-3 font-display font-bold text-navy">Adresă</h3><p className="mt-1 text-[15px] text-muted"><T>{site.adresa.afisat}</T></p></li>
              <li className="rounded-2xl border border-ceata-2 p-5"><Phone aria-hidden="true" className="h-6 w-6 text-navy" /><h3 className="mt-3 font-display font-bold text-navy">Telefon</h3><p className="mt-1 text-[15px]"><a href={site.telefon.href} className="font-semibold text-navy underline-offset-4 hover:underline">{site.telefon.afisat}</a> <span className="tbd text-muted">placeholder</span></p></li>
              <li className="rounded-2xl border border-ceata-2 p-5"><Mail aria-hidden="true" className="h-6 w-6 text-navy" /><h3 className="mt-3 font-display font-bold text-navy">Email</h3><p className="mt-1 text-[15px]"><a href={`mailto:${site.email}`} className="font-semibold text-navy underline-offset-4 hover:underline">{site.email}</a></p></li>
              <li className="rounded-2xl border border-ceata-2 p-5"><Clock aria-hidden="true" className="h-6 w-6 text-navy" /><h3 className="mt-3 font-display font-bold text-navy">Program</h3>
                <ul className="mt-1 space-y-1 text-[15px] text-muted">{site.program.map((p) => <li key={p.zile}><span className="font-semibold text-ink">{p.zile}: </span>{p.ore}<span className="block text-[13px]"><T>{p.nota}</T></span></li>)}</ul>
              </li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={site.telefon.href} className="btn btn-navy"><Phone aria-hidden="true" className="h-4 w-4" /> Sună acum</a>
              <a href={site.harta.link} target="_blank" rel="noopener noreferrer" className="btn btn-outline"><MapPin aria-hidden="true" className="h-4 w-4" /> Deschide în Google Maps</a>
            </div>
          </div>
          <MapEmbed />
        </div>
      </section>
    </>
  );
}
