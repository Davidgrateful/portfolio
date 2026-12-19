import { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

export type StickerTone = "butter" | "sage" | "blush" | "sky" | "lilac" | "mustard" | "main";

const toneBg: Record<StickerTone, string> = {
  butter: "bg-butter",
  sage: "bg-sage",
  blush: "bg-blush",
  sky: "bg-sky",
  lilac: "bg-lilac",
  mustard: "bg-mustard",
  main: "bg-main",
};

const tapeBg: Record<StickerTone, string> = {
  butter: "bg-red/90",
  sage: "bg-thr/90",
  blush: "bg-sage/95",
  sky: "bg-mustard/95",
  lilac: "bg-red/90",
  mustard: "bg-thr/90",
  main: "bg-mustard/95",
};

interface StickerCardProps {
  tone?: StickerTone;
  rotate?: number;
  tape?: "left" | "right" | "none";
  torn?: boolean;
  /** Position in a staggered group — later cards land a beat after earlier ones. */
  index?: number;
  className?: string;
  children: ReactNode;
}

/** A taped-down, hand-rotated card — the base unit of the Sticker Book concept. */
export default function StickerCard({ tone = "main", rotate = 0, tape = "left", torn = false, index = 0, className = "", children }: StickerCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const settled = { opacity: 1, y: 0, rotate };

  return (
    <motion.div
      className={`relative ${className}`}
      initial={prefersReducedMotion ? settled : { opacity: 0, y: 30, rotate: rotate * 2.6 }}
      whileInView={settled}
      viewport={{ once: true, margin: "-60px" }}
      whileHover={prefersReducedMotion ? undefined : { y: -6, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 230, damping: 17, delay: prefersReducedMotion ? 0 : index * 0.07 }}
    >
      {tape !== "none" && (
        <span
          aria-hidden="true"
          className={`washi-tape absolute -top-3.5 h-7 w-20 rounded-[2px] shadow-[0_3px_6px_rgba(22,22,26,0.25)] ${tapeBg[tone]} ${
            tape === "left" ? "left-4 -rotate-6" : "right-4 rotate-6"
          }`}
        />
      )}
      <div
        className={`relative border-[3px] border-sec ${toneBg[tone]} ${torn ? "torn-bottom pb-5" : "rounded-[0.6rem]"} shadow-[0_10px_0_-4px_rgba(22,22,26,0.12),0_14px_26px_-10px_rgba(22,22,26,0.35)]`}
      >
        {children}
      </div>
    </motion.div>
  );
}
