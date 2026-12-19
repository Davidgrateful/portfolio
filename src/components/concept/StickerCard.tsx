import { ReactNode } from "react";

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
  className?: string;
  children: ReactNode;
}

/** A taped-down, hand-rotated card — the base unit of the Sticker Book concept. */
export default function StickerCard({ tone = "main", rotate = 0, tape = "left", torn = false, className = "", children }: StickerCardProps) {
  return (
    <div className={`relative ${className}`} style={{ transform: `rotate(${rotate}deg)` }}>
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
    </div>
  );
}
