import { motion, useReducedMotion } from "motion/react";
import { builds } from "../../data/builds";
import ControlPanel from "./ControlPanel";

const RADIUS = 340;
const SPREAD = 190; // degrees, arc spans -SPREAD/2..SPREAD/2

export default function ConceptControlBuilds() {
  const step = SPREAD / (builds.length - 1);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="bg-main text-sec px-5 sm:px-10 py-16 sm:py-24">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display font-black tracking-tighter text-3xl sm:text-5xl mb-2">Then I started building.</h2>
        <p className="text-sm sm:text-base text-sec/55 mb-12 sm:mb-16 max-w-lg">
          The same builds from Chapter 2, arced around a live status readout instead of fanned in a deck.
        </p>

        {/* Desktop: orbit arc */}
        <div className="relative mx-auto hidden lg:block" style={{ width: RADIUS * 2 + 200, height: RADIUS + 160 }}>
          <motion.div
            className="absolute left-1/2 bottom-0 -translate-x-1/2 rounded-full border border-sec/12"
            style={{ width: RADIUS * 2, height: RADIUS * 2 }}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.7 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
          <motion.div
            className="absolute left-1/2 bottom-0 -translate-x-1/2 w-28 h-28 rounded-full bg-sec text-main flex flex-col items-center justify-center"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.4 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-thr animate-pulse mb-1.5" />
            <span className="font-display font-black text-2xl tabular-nums leading-none">{String(builds.length).padStart(2, "0")}</span>
            <span className="text-[9px] font-black tracking-[0.18em] mt-0.5">BUILDS</span>
          </motion.div>
          {builds.map((build, i) => {
            const angle = -SPREAD / 2 + i * step - 90;
            return (
              <div
                key={build.name}
                className="absolute left-1/2 bottom-0 w-40"
                style={{ transform: `translate(-50%,0) rotate(${angle}deg) translate(${RADIUS}px) rotate(${-angle}deg) translate(-50%, -50%)` }}
              >
                <ControlPanel index={i} className="px-3 py-3">
                  <span className="block text-[9px] font-black tracking-[0.12em] text-sec/45 mb-1">{build.discipline}</span>
                  <h3 className="font-display font-black text-sm leading-tight mb-1">{build.name}</h3>
                  <p className="text-[10px] leading-snug text-sec/60 line-clamp-2">{build.role}</p>
                </ControlPanel>
              </div>
            );
          })}
        </div>

        {/* Mobile / tablet: readout rows */}
        <div className="lg:hidden divide-y divide-sec/10 border-y border-sec/10">
          {builds.map((build, i) => (
            <div key={build.name} className="flex gap-4 py-4">
              <span className="text-sec/40 font-black text-xs tabular-nums shrink-0 pt-0.5">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <span className="block text-[10px] font-black tracking-[0.14em] text-sec/45 mb-1">{build.discipline}</span>
                <h3 className="font-display font-black text-base leading-tight mb-1">{build.name}</h3>
                <p className="text-[12px] leading-snug text-sec/60">{build.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
