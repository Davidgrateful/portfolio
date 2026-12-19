import { attentionStages } from "../../data/chapterOne";
import StickerCard, { type StickerTone } from "./StickerCard";

const tones: StickerTone[] = ["butter", "sky", "blush", "sage", "lilac", "mustard"];
const rotations = [-4, 3, -3, 5, -2, 4];
const tapes: Array<"left" | "right"> = ["left", "right", "left", "right", "left", "right"];

export default function ConceptAttention() {
  return (
    <section className="px-5 sm:px-10 py-14 sm:py-20 max-w-6xl mx-auto">
      <h2 className="font-display font-black tracking-tighter text-3xl sm:text-5xl mb-2">I make people care.</h2>
      <p className="text-sm sm:text-base text-sec/60 mb-10 sm:mb-14 max-w-lg">
        Same six stages from the attention machine — pinned to the board instead of riding a
        progress line.
      </p>

      <div className="flex flex-wrap gap-x-6 gap-y-10 sm:gap-x-10 sm:gap-y-14">
        {attentionStages.map((stage, i) => (
          <StickerCard
            key={stage.key}
            tone={tones[i % tones.length]}
            rotate={rotations[i % rotations.length]}
            tape={tapes[i % tapes.length]}
            index={i}
            className="w-[15rem] sm:w-[17rem]"
          >
            <div className="p-5 sm:p-6">
              <span className="block text-[10px] font-black tracking-[0.18em] text-sec/50 mb-2">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display font-black text-xl sm:text-2xl tracking-tight mb-2">{stage.label}</h3>
              <p className="text-xs sm:text-sm leading-snug text-sec/75">{stage.caption}</p>
              {stage.note && <p className="mt-2 text-[11px] leading-snug text-sec/50">{stage.note}</p>}
            </div>
          </StickerCard>
        ))}
      </div>
    </section>
  );
}
