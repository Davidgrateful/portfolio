import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import DavidCharacter from "../DavidCharacter";
import ControlPanel from "./ControlPanel";

export default function ConceptControlIntro() {
  const prefersReducedMotion = useReducedMotion();
  return (
    <header className="bg-sec text-main px-5 sm:px-10 pt-10 sm:pt-14 pb-16 sm:pb-24">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:gap-4 mb-10 sm:mb-16">
          <Link to="/" className="text-sm font-bold tracking-tight underline underline-offset-4 decoration-2 decoration-thr whitespace-nowrap">
            ← Back to the live site
          </Link>
          <ControlPanel dark className="px-3 py-1.5 self-start sm:self-auto">
            <span className="text-[10px] sm:text-xs font-black tracking-tight">Concept demo · Control Deck</span>
          </ControlPanel>
        </div>

        <div className="grid lg:grid-cols-[1fr_auto] gap-10 sm:gap-14 items-center">
          <div>
            <motion.h1
              className="font-display font-black tracking-tighter leading-[0.92] text-[2.6rem] sm:text-6xl lg:text-7xl"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
            >
              Same work.
              <br />
              Read as a system.
            </motion.h1>
            <motion.p
              className="mt-5 max-w-md text-sm sm:text-base text-main/60 leading-relaxed"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              Everything below is a what-if: the chapters you already know, instrumented like a
              dashboard instead of a deck. Same real work, same mascot — just dialed in as one
              console.
            </motion.p>
          </div>

          <div className="justify-self-center lg:justify-self-end">
            <motion.div
              className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-full p-[10px]"
              style={{ background: "repeating-conic-gradient(var(--color-thr) 0deg 2.2deg, transparent 2.2deg 30deg)" }}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.8, rotate: -50 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 140, damping: 16, delay: 0.1 }}
            >
              <div className="absolute inset-[10px] rounded-full bg-sec" />
              <div className="absolute inset-[20px] rounded-full border border-main/15 flex items-center justify-center">
                <DavidCharacter className="w-24 h-28 sm:w-28 sm:h-32" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </header>
  );
}
