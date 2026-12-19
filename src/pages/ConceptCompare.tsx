import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import ConceptIntro from "../components/concept/ConceptIntro";
import ConceptAttention from "../components/concept/ConceptAttention";
import ConceptBuilds from "../components/concept/ConceptBuilds";
import ConceptVideos from "../components/concept/ConceptVideos";
import ConceptControlIntro from "../components/concept-control/ConceptControlIntro";
import ConceptControlAttention from "../components/concept-control/ConceptControlAttention";
import ConceptControlBuilds from "../components/concept-control/ConceptControlBuilds";
import ConceptControlVideos from "../components/concept-control/ConceptControlVideos";

type Mode = "sticker" | "control";

export default function ConceptCompare() {
  const [mode, setMode] = useState<Mode>("sticker");

  return (
    <div className={mode === "sticker" ? "concept-page min-h-screen" : "min-h-screen bg-main"}>
      <div className="sticky top-0 z-50 flex items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-sec text-main shadow-[0_4px_16px_rgba(0,0,0,0.25)]">
        <Link to="/" className="hidden sm:inline text-xs font-bold underline underline-offset-4 decoration-thr whitespace-nowrap">
          ← Live site
        </Link>
        <div className="flex gap-1.5 mx-auto sm:mx-0 bg-main/10 rounded-full p-1">
          <button
            onClick={() => setMode("sticker")}
            className={`px-4 py-1.5 rounded-full text-xs font-black transition-colors ${
              mode === "sticker" ? "bg-main text-sec" : "text-main/55 hover:text-main"
            }`}
          >
            Sticker Book
          </button>
          <button
            onClick={() => setMode("control")}
            className={`px-4 py-1.5 rounded-full text-xs font-black transition-colors ${
              mode === "control" ? "bg-thr text-main" : "text-main/55 hover:text-main"
            }`}
          >
            Control Deck
          </button>
        </div>
        <span className="hidden sm:inline text-[10px] font-bold text-main/40 whitespace-nowrap">Compare mode</span>
      </div>

      <AnimatePresence mode="wait">
        {mode === "sticker" ? (
          <motion.div key="sticker" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <ConceptIntro />
            <ConceptAttention />
            <ConceptBuilds />
            <ConceptVideos />
          </motion.div>
        ) : (
          <motion.div key="control" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <ConceptControlIntro />
            <ConceptControlAttention />
            <ConceptControlBuilds />
            <ConceptControlVideos />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
