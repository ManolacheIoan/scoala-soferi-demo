"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ClipboardList, Stethoscope, BookOpen, SteeringWheel, MonitorCheck, Route, Award } from "lucide-react";
import { pasi } from "@/content/site";

const icons = [ClipboardList, Stethoscope, BookOpen, SteeringWheel, MonitorCheck, Route, Award];

/** Timeline-ul pașilor: o bandă de drum care se „desenează” (galben) pe măsură ce derulezi. */
export function Steps() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return (
    <ol ref={ref} className="relative mt-14 space-y-6 sm:space-y-8">
      {/* drumul: asfalt + marcaj întrerupt + progres galben */}
      <div aria-hidden="true" className="absolute top-2 bottom-2 left-[23px] w-[10px] rounded-full bg-navy-2 sm:left-[31px] sm:w-3">
        <div className="absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-[repeating-linear-gradient(180deg,rgba(255,255,255,.55)_0_14px,transparent_14px_26px)]" />
        <motion.div style={{ scaleY }} className="absolute inset-0 origin-top rounded-full bg-semnal" />
      </div>
      {pasi.map((p, i) => {
        const I = icons[i];
        return (
          <li key={p.titlu} className="relative flex gap-5 sm:gap-8">
            <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full border-4 border-navy bg-white font-display text-lg font-extrabold text-navy shadow-lg sm:h-[4.5rem] sm:w-[4.5rem] sm:text-xl">
              {i + 1}
            </span>
            <motion.div
              initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "0px 0px -80px 0px" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex-1 rounded-2xl border border-white/10 bg-white/[.06] p-5 backdrop-blur-sm sm:p-6"
            >
              <div className="flex items-center gap-3">
                <I aria-hidden="true" className="h-5 w-5 text-semnal" strokeWidth={2} />
                <h3 className="font-display text-xl font-bold text-white">{p.titlu}</h3>
              </div>
              <p className="mt-2 text-[16px] leading-relaxed text-white/80">{p.text}</p>
            </motion.div>
          </li>
        );
      })}
    </ol>
  );
}
