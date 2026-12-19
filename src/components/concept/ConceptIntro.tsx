import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import DavidCharacter from "../DavidCharacter";
import StickerCard from "./StickerCard";

export default function ConceptIntro() {
  const prefersReducedMotion = useReducedMotion();
  return (
    <header className="px-5 sm:px-10 pt-10 sm:pt-14 pb-16 sm:pb-24 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:gap-4 mb-10 sm:mb-16">
        <Link to="/" className="text-sm font-bold tracking-tight underline underline-offset-4 decoration-2 whitespace-nowrap">
          ← Back to the live site
        </Link>
        <StickerCard tone="mustard" rotate={-3} tape="right" className="shrink-0 self-start sm:self-auto">
          <span className="block px-3 py-1.5 text-[10px] sm:text-xs font-black tracking-tight">
            Concept demo · not linked anywhere on the real site
          </span>
        </StickerCard>
      </div>

      <div className="grid lg:grid-cols-[1fr_auto] gap-8 sm:gap-12 items-end">
        <div>
          <motion.h1
            className="font-display font-black tracking-tighter leading-[0.92] text-[2.6rem] sm:text-6xl lg:text-7xl"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.18, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 16 }}
          >
            Same David.
            <br />
            Messier desk.
          </motion.h1>
          <motion.p
            className="mt-5 max-w-md text-sm sm:text-base text-sec/70 leading-relaxed"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            Everything below is a what-if: the chapters you already know, taped down like a
            scrapbook instead of laid out like a deck. Same real work, same mascot — just
            louder about it for one page.
          </motion.p>
        </div>

        <div className="relative w-36 h-44 sm:w-48 sm:h-56 justify-self-center lg:justify-self-end">
          <DavidCharacter className="w-full h-full" />
          <StickerCard tone="sky" rotate={4} tape="left" index={2} className="absolute -left-14 top-2 hidden sm:block">
            <span className="block px-3 py-1.5 text-xs font-bold whitespace-nowrap">Hi, it's still me.</span>
          </StickerCard>
        </div>
      </div>
    </header>
  );
}
