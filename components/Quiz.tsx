"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, XCircle, RotateCcw, ArrowRight, Trophy } from "lucide-react";
import { test } from "@/content/site";

/** Chestionar-exemplu: răspuns la alegere, feedback imediat, scor la final. NU sunt întrebările oficiale DRPCIV. */
export function Quiz() {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const head = useRef<HTMLHeadingElement>(null);
  const q = test[i];
  const answered = pick !== null;

  const choose = (k: number) => {
    if (answered) return;
    setPick(k);
    if (k === q.c) setScore((s) => s + 1);
  };
  const next = () => {
    if (i + 1 >= test.length) setDone(true);
    else { setI(i + 1); setPick(null); }
    requestAnimationFrame(() => head.current?.focus());
  };
  const reset = () => { setI(0); setPick(null); setScore(0); setDone(false); requestAnimationFrame(() => head.current?.focus()); };

  const pct = Math.round(((i + (answered || done ? 1 : 0)) / test.length) * 100);

  return (
    <div className="rounded-3xl border border-ceata-2 bg-white p-5 shadow-[0_30px_80px_-40px_rgba(20,33,61,.45)] sm:p-9">
      <div className="flex items-center justify-between gap-4 text-sm font-semibold text-muted">
        <span>{done ? "Rezultat" : `Întrebarea ${i + 1} din ${test.length}`}</span>
        <span aria-live="polite">Scor: {score}</span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-ceata" role="progressbar" aria-label="Progres test" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <motion.div className="h-full rounded-full bg-navy" animate={{ width: `${pct}%` }} transition={{ duration: 0.4 }} />
      </div>

      <AnimatePresence mode="wait">
        {done ? (
          <motion.div key="end" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="py-8 text-center">
            <Trophy aria-hidden="true" className="mx-auto h-14 w-14 text-navy" strokeWidth={1.6} />
            <h3 ref={head} tabIndex={-1} className="mt-4 font-display text-3xl font-extrabold text-navy outline-none">Ai răspuns corect la {score} din {test.length}</h3>
            <p className="mx-auto mt-3 max-w-md text-muted">
              {score >= 9 ? "Excelent! Ești pe drumul cel bun." : score >= 6 ? "Bun început. Mai exersează puțin și ești gata." : "Nicio grijă — de aceea există cursurile. Te ajutăm să înțelegi fiecare regulă."}
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={reset} className="btn btn-outline"><RotateCcw aria-hidden="true" className="h-4 w-4" /> Reia testul</button>
              <a href="#inscriere" className="btn btn-navy">Înscrie-te la curs <ArrowRight aria-hidden="true" className="h-4 w-4" /></a>
            </div>
          </motion.div>
        ) : (
          <motion.fieldset key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }} className="mt-7">
            <legend className="contents">
              <h3 ref={head} tabIndex={-1} className="font-display text-xl leading-snug font-bold text-navy outline-none sm:text-2xl">{q.q}</h3>
            </legend>
            <div className="mt-6 grid gap-3">
              {q.a.map((a, k) => {
                const correct = answered && k === q.c;
                const wrong = answered && k === pick && k !== q.c;
                return (
                  <button
                    key={a} type="button" onClick={() => choose(k)} aria-disabled={answered}
                    aria-label={`${String.fromCharCode(65 + k)}. ${a}${correct ? " — răspuns corect" : wrong ? " — răspuns greșit" : ""}`}
                    className={`flex min-h-14 items-center gap-4 rounded-2xl border-2 px-4 py-3 text-left text-[16px] font-medium transition ${
                      correct ? "border-ok bg-ok/10 text-ink" : wrong ? "border-err bg-err/10 text-ink" : answered ? "border-ceata-2 text-muted" : "border-ceata-2 text-ink hover:-translate-y-0.5 hover:border-navy hover:shadow-md"
                    }`}
                  >
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full font-display font-bold ${correct ? "bg-ok text-white" : wrong ? "bg-err text-white" : "bg-ceata text-navy"}`}>
                      {String.fromCharCode(65 + k)}
                    </span>
                    <span className="flex-1">{a}</span>
                    {correct && <CheckCircle2 aria-hidden="true" className="h-6 w-6 text-ok" />}
                    {wrong && <XCircle aria-hidden="true" className="h-6 w-6 text-err" />}
                  </button>
                );
              })}
            </div>
            <div aria-live="polite">
              {answered && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`mt-5 rounded-2xl p-4 text-[15px] leading-relaxed ${pick === q.c ? "bg-ok/10 text-ink" : "bg-err/10 text-ink"}`}>
                  <strong className={pick === q.c ? "text-ok" : "text-err"}>{pick === q.c ? "Corect! " : "Nu chiar. "}</strong>{q.e}
                </motion.div>
              )}
            </div>
            <div className="mt-6 flex justify-end">
              <button type="button" onClick={next} disabled={!answered} className="btn btn-navy disabled:cursor-not-allowed disabled:opacity-40">
                {i + 1 >= test.length ? "Vezi scorul" : "Următoarea"} <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>
          </motion.fieldset>
        )}
      </AnimatePresence>
    </div>
  );
}
