import { motion, useReducedMotion } from "motion/react";
import { attentionStages } from "../../data/chapterOne";
import ControlPanel from "./ControlPanel";

const RADIUS = 224;

export default function ConceptControlAttention() {
  const prefersReducedMotion = useReducedMotion();
  return (
    <section className="bg-sec text-main px-5 sm:px-10 py-16 sm:py-24">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display font-black tracking-tighter text-3xl sm:text-5xl mb-2">I make people care.</h2>
        <p className="text-sm sm:text-base text-main/55 mb-12 sm:mb-16 max-w-lg">
          The same six stages from the attention machine, read as a dial instead of a progress line.
        </p>

        {/* Desktop: radial dial */}
        <div className="relative mx-auto hidden md:block" style={{ width: RADIUS * 2 + 160, height: RADIUS * 2 + 60 }}>
          <motion.div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-main/12"
            style={{ width: RADIUS * 2, height: RADIUS * 2 }}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.7 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
          <motion.div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 rounded-full bg-thr flex flex-col items-center justify-center text-main"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.4 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
          >
            <span className="text-[9px] font-black tracking-[0.18em]">STAGES</span>
            <span className="font-display font-black text-2xl tabular-nums leading-none mt-0.5">06</span>
          </motion.div>
          {attentionStages.map((stage, i) => {
            const angle = i * 60 - 90;
            return (
              <div
                key={stage.key}
                className="absolute left-1/2 top-1/2 w-44"
                style={{ transform: `translate(-50%,-50%) rotate(${angle}deg) translate(${RADIUS}px) rotate(${-angle}deg)` }}
              >
                <ControlPanel dark index={i} className="px-4 py-3.5">
                  <span className="block text-[10px] font-black tracking-[0.16em] text-thr mb-1.5 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display font-black text-base leading-tight mb-1">{stage.label}</h3>
                  <p className="text-[11px] leading-snug text-main/55">{stage.caption}</p>
                  {stage.note && <p className="mt-1.5 text-[10px] leading-snug text-main/40">{stage.note}</p>}
                </ControlPanel>
              </div>
            );
          })}
        </div>

        {/* Mobile: readout list */}
        <div className="md:hidden divide-y divide-main/10 border-y border-main/10">
          {attentionStages.map((stage, i) => (
            <div key={stage.key} className="flex gap-4 py-4">
              <span className="text-thr font-black text-xs tabular-nums shrink-0 pt-0.5">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="font-display font-black text-base leading-tight mb-1">{stage.label}</h3>
                <p className="text-[12px] leading-snug text-main/55">{stage.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
