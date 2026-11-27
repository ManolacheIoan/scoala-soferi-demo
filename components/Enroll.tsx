"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, MessageCircle, Pencil, Send, Info } from "lucide-react";
import { categorii, inscriere, site } from "@/content/site";
import { plain } from "./T";

type Data = { categorie: string; nume: string; varsta: string; email: string; program: string; observatii: string; telefon: string; acord: boolean };
const empty: Data = { categorie: "", nume: "", varsta: "", email: "", program: "", observatii: "", telefon: "", acord: false };
const steps = ["Categoria", "Date personale", "Program", "Telefon"] as const;
const disponibile = categorii.filter((c) => c.disponibila);
const phoneOk = (t: string) => /^(\+40|0040|0)[237]\d{8}$/.test(t.replace(/[\s.\-()]/g, ""));

/** Evenimentul trimis de butoanele „Alege categoria” din carduri. */
export const CAT_EVENT = "volan:categorie";

export function Enroll() {
  const [step, setStep] = useState(0); // 0..3 pași, 4 = rezumat
  const [d, setD] = useState<Data>(empty);
  const [err, setErr] = useState<Partial<Record<keyof Data, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "demo" | "error">("idle");
  const form = useRef<HTMLFormElement>(null);
  const title = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const on = (e: Event) => { const c = (e as CustomEvent<string>).detail; setD((x) => ({ ...x, categorie: c })); setStep((s) => (s === 0 ? 0 : s)); };
    window.addEventListener(CAT_EVENT, on);
    return () => window.removeEventListener(CAT_EVENT, on);
  }, []);

  const set = <K extends keyof Data>(k: K, v: Data[K]) => { setD((x) => ({ ...x, [k]: v })); setErr((e) => ({ ...e, [k]: undefined })); };
  const go = (s: number) => { setStep(s); setStatus("idle"); requestAnimationFrame(() => title.current?.focus()); };

  const validate = (s: number) => {
    const e: typeof err = {};
    if (s === 0 && !d.categorie) e.categorie = "Alege categoria de permis.";
    if (s === 1) {
      if (d.nume.trim().length < 3) e.nume = "Scrie numele și prenumele.";
      const v = Number(d.varsta);
      if (!d.varsta || !Number.isInteger(v) || v < 14 || v > 90) e.varsta = "Scrie o vârstă validă (în ani).";
      if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) e.email = "Adresa de email nu pare corectă.";
    }
    if (s === 2 && !d.program) e.program = "Alege programul preferat.";
    if (s === 3) {
      if (!phoneOk(d.telefon)) e.telefon = "Scrie un număr de telefon valid, ex. 0722 123 456.";
      if (!d.acord) e.acord = "Avem nevoie de acordul tău ca să te putem contacta.";
    }
    setErr(e);
    const first = Object.keys(e)[0];
    if (first) requestAnimationFrame(() => (form.current?.querySelector(`[name="${first}"]`) as HTMLElement | null)?.focus());
    return !first;
  };

  const onSubmit = (ev: React.FormEvent) => { ev.preventDefault(); if (validate(step)) go(step + 1); };

  const prog = inscriere.programe.find((p) => p.id === d.program);
  const cat = disponibile.find((c) => c.id === d.categorie);
  const rows: [string, string, number][] = [
    ["Categoria", cat ? `${cat.id} — ${cat.titlu}` : "", 0],
    ["Nume", d.nume, 1], ["Vârsta", d.varsta ? `${d.varsta} ani` : "", 1], ["Email", d.email || "—", 1],
    ["Program", prog ? `${prog.label} (${plain(prog.detaliu)})` : "", 2], ["Observații", d.observatii || "—", 2],
    ["Telefon", d.telefon, 3],
  ];
  const message = `Bună ziua! Vreau să mă înscriu la Volan Academy.\n${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}`;
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

  const send = async () => {
    if (site.formspree.includes("XXXX")) { setStatus("demo"); return; }
    setStatus("sending");
    try {
      const r = await fetch(site.formspree, { method: "POST", headers: { Accept: "application/json", "Content-Type": "application/json" }, body: JSON.stringify({ ...d, _subject: "Înscriere nouă — Volan Academy" }) });
      setStatus(r.ok ? "sent" : "error");
    } catch { setStatus("error"); }
  };

  const errId = (k: keyof Data) => (err[k] ? `${k}-err` : undefined);
  const showErr = (k: keyof Data) => (err[k] ? <p id={`${k}-err`} className="field-err">{err[k]}</p> : null);

  return (
    <div className="rounded-3xl bg-white p-5 text-ink shadow-[0_40px_90px_-40px_rgba(0,0,0,.6)] sm:p-9">
      {/* indicator pași */}
      <ol className="grid grid-cols-4 gap-2" aria-label="Pașii formularului">
        {steps.map((s, k) => (
          <li key={s} aria-current={k === step ? "step" : undefined} className="min-w-0">
            <div className={`h-1.5 rounded-full transition-colors ${k < step || step === 4 ? "bg-navy" : k === step ? "bg-semnal" : "bg-ceata-2"}`} />
            <p className={`mt-2 hidden truncate text-sm font-semibold sm:block ${k === step ? "text-navy" : "text-muted"}`}>{k + 1}. {s}</p>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-sm font-semibold text-navy sm:hidden">{step < 4 ? `Pasul ${step + 1} din 4 · ${steps[step]}` : "Rezumat"}</p>

      <form ref={form} onSubmit={onSubmit} noValidate className="mt-8">
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.28 }}>
            {step === 0 && (
              <fieldset aria-describedby={errId("categorie")}>
                <legend><h3 ref={title} tabIndex={-1} className="font-display text-2xl font-bold text-navy outline-none">Ce permis vrei să obții?</h3></legend>
                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {disponibile.map((c) => (
                    <label key={c.id} className={`relative flex cursor-pointer flex-col rounded-2xl border-2 p-3.5 transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-semnal ${d.categorie === c.id ? "border-navy bg-navy text-white" : "border-ceata-2 hover:border-navy"}`}>
                      <input type="radio" name="categorie" value={c.id} checked={d.categorie === c.id} onChange={() => set("categorie", c.id)} className="sr-only" />
                      <span className="font-display text-2xl font-extrabold">{c.id}</span>
                      <span className={`text-sm ${d.categorie === c.id ? "text-white/85" : "text-muted"}`}>{c.titlu}</span>
                      {d.categorie === c.id && <Check aria-hidden="true" className="absolute top-3 right-3 h-5 w-5 text-semnal" />}
                    </label>
                  ))}
                </div>
                {showErr("categorie")}
              </fieldset>
            )}

            {step === 1 && (
              <div>
                <h3 ref={title} tabIndex={-1} className="font-display text-2xl font-bold text-navy outline-none">Spune-ne cine ești</h3>
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor="nume" className="text-sm font-semibold">Nume și prenume</label>
                    <input id="nume" name="nume" autoComplete="name" className="field mt-1.5" value={d.nume} onChange={(e) => set("nume", e.target.value)} aria-invalid={!!err.nume} aria-describedby={errId("nume")} />
                    {showErr("nume")}
                  </div>
                  <div>
                    <label htmlFor="varsta" className="text-sm font-semibold">Vârsta</label>
                    <input id="varsta" name="varsta" inputMode="numeric" className="field mt-1.5" value={d.varsta} onChange={(e) => set("varsta", e.target.value.replace(/\D/g, "").slice(0, 2))} aria-invalid={!!err.varsta} aria-describedby={errId("varsta")} />
                    {showErr("varsta")}
                  </div>
                  <div>
                    <label htmlFor="email" className="text-sm font-semibold">Email <span className="font-normal text-muted">(opțional)</span></label>
                    <input id="email" name="email" type="email" autoComplete="email" className="field mt-1.5" value={d.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!err.email} aria-describedby={errId("email")} />
                    {showErr("email")}
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <fieldset aria-describedby={errId("program")}>
                <legend><h3 ref={title} tabIndex={-1} className="font-display text-2xl font-bold text-navy outline-none">Când îți e cel mai comod?</h3></legend>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {inscriere.programe.map((p) => (
                    <label key={p.id} className={`flex cursor-pointer flex-col rounded-2xl border-2 p-4 transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-semnal ${d.program === p.id ? "border-navy bg-navy text-white" : "border-ceata-2 hover:border-navy"}`}>
                      <input type="radio" name="program" value={p.id} checked={d.program === p.id} onChange={() => set("program", p.id)} className="sr-only" />
                      <span className="font-display text-lg font-bold">{p.label}</span>
                      <span className={`text-sm ${d.program === p.id ? "text-white/85" : "text-muted"}`}>{plain(p.detaliu)}</span>
                    </label>
                  ))}
                </div>
                {showErr("program")}
                <label htmlFor="observatii" className="mt-6 block text-sm font-semibold">Observații <span className="font-normal text-muted">(opțional)</span></label>
                <textarea id="observatii" name="observatii" rows={3} className="field mt-1.5" value={d.observatii} onChange={(e) => set("observatii", e.target.value)} placeholder="Ex.: pot doar marțea și joia după ora 15:00" />
              </fieldset>
            )}

            {step === 3 && (
              <div>
                <h3 ref={title} tabIndex={-1} className="font-display text-2xl font-bold text-navy outline-none">Unde te putem suna?</h3>
                <label htmlFor="telefon" className="mt-5 block text-sm font-semibold">Telefon</label>
                <input id="telefon" name="telefon" type="tel" autoComplete="tel" inputMode="tel" placeholder="07xx xxx xxx" className="field mt-1.5" value={d.telefon} onChange={(e) => set("telefon", e.target.value)} aria-invalid={!!err.telefon} aria-describedby={errId("telefon")} />
                {showErr("telefon")}
                <label className="mt-5 flex cursor-pointer items-start gap-3 text-[15px] leading-snug">
                  <input type="checkbox" name="acord" checked={d.acord} onChange={(e) => set("acord", e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-navy" aria-invalid={!!err.acord} aria-describedby={errId("acord")} />
                  <span>Sunt de acord să fiu contactat pentru înscriere, conform <a className="font-semibold underline underline-offset-4" href="confidentialitate/">politicii de confidențialitate</a>.</span>
                </label>
                {showErr("acord")}
              </div>
            )}

            {step === 4 && (
              <div>
                <h3 ref={title} tabIndex={-1} className="font-display text-2xl font-bold text-navy outline-none">Verifică și trimite</h3>
                <dl className="mt-5 divide-y divide-ceata-2 rounded-2xl border border-ceata-2">
                  {rows.map(([k, v, s]) => (
                    <div key={k} className="flex items-start gap-3 px-4 py-3">
                      <dt className="w-24 shrink-0 text-sm font-semibold text-muted">{k}</dt>
                      <dd className="min-w-0 flex-1 break-words">{v}</dd>
                      {(k === "Categoria" || k === "Nume" || k === "Program" || k === "Telefon") && (
                        <button type="button" onClick={() => go(s)} aria-label={`Modifică: ${k}`} className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-navy hover:bg-ceata"><Pencil aria-hidden="true" className="h-4 w-4" /></button>
                      )}
                    </div>
                  ))}
                </dl>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <button type="button" onClick={send} disabled={status === "sending" || status === "sent"} className="btn btn-navy disabled:opacity-60"><Send aria-hidden="true" className="h-4 w-4" /> {status === "sending" ? "Se trimite…" : "Trimite înscrierea"}</button>
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="btn bg-wa text-white hover:brightness-110"><MessageCircle aria-hidden="true" className="h-4 w-4" /> Trimite pe WhatsApp</a>
                </div>
                <div aria-live="polite">
                  {status === "demo" && <p className="note-demo mt-4 flex gap-2.5 rounded-xl bg-semnal/25 p-4 text-[15px]"><Info aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-navy" /><span>Acesta e un site demonstrativ: formularul nu trimite date reale (endpoint Formspree de completat). Poți încerca butonul WhatsApp, care deschide mesajul precompletat.</span></p>}
                  {status === "sent" && <p className="mt-4 rounded-xl bg-ok/10 p-4 font-semibold text-ok">Mulțumim! Te sunăm în cel mai scurt timp.</p>}
                  {status === "error" && <p className="mt-4 rounded-xl bg-err/10 p-4 font-semibold text-err">Nu am putut trimite. Încearcă pe WhatsApp sau sună-ne.</p>}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {step < 4 && (
          <div className="mt-8 flex items-center justify-between gap-3">
            {step > 0 ? <button type="button" onClick={() => go(step - 1)} className="btn btn-outline"><ArrowLeft aria-hidden="true" className="h-4 w-4" /> Înapoi</button> : <span />}
            <button type="submit" className="btn btn-yellow">{step === 3 ? "Vezi rezumatul" : "Continuă"} <ArrowRight aria-hidden="true" className="h-4 w-4" /></button>
          </div>
        )}
      </form>
    </div>
  );
}

/** Buton din cardul de categorie: preselectează categoria în formular și duce la #inscriere. */
export function PickCategory({ id, label }: { id: string; label: string }) {
  return (
    <a href="#inscriere" onClick={() => window.dispatchEvent(new CustomEvent(CAT_EVENT, { detail: id }))} className="inline-flex items-center gap-1.5 text-[15px] font-bold text-navy underline-offset-4 hover:underline">
      {label} <ArrowRight aria-hidden="true" className="h-4 w-4" />
    </a>
  );
}
