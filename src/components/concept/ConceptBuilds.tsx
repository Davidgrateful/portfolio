import { builds } from "../../data/builds";
import { seedOf } from "../board/PinCover";
import StickerCard, { type StickerTone } from "./StickerCard";

const tones: StickerTone[] = ["sky", "butter", "blush", "sage", "lilac", "mustard"];
const rotations = [-3, 4, -5, 2, -2, 5, -4];
const tapes: Array<"left" | "right"> = ["left", "right", "left", "right", "left", "right", "left"];

export default function ConceptBuilds() {
  return (
    <section className="px-5 sm:px-10 py-14 sm:py-20 max-w-6xl mx-auto">
      <h2 className="font-display font-black tracking-tighter text-3xl sm:text-5xl mb-2">Then I started building.</h2>
      <p className="text-sm sm:text-base text-sec/60 mb-10 sm:mb-14 max-w-lg">
        The same builds from Chapter 2 — taped up like photos pulled off a corkboard instead of
        fanned out in a deck.
      </p>

      <div className="flex flex-wrap gap-x-6 gap-y-12 sm:gap-x-10 sm:gap-y-16">
        {builds.map((build, i) => {
          const tone = tones[seedOf(build.name) % tones.length];
          return (
            <StickerCard
              key={build.name}
              tone={tone}
              rotate={rotations[i % rotations.length]}
              tape={tapes[i % tapes.length]}
              index={i}
              className="w-[16rem] sm:w-[18rem]"
            >
              <div className="p-3 sm:p-3.5">
                <div className="torn-bottom relative overflow-hidden aspect-[4/3] bg-sec/5">
                  {build.image ? (
                    <img src={build.image} alt={build.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                  ) : (
                    <div className="absolute inset-0 flex items-end p-3">
                      <span className="font-display font-black text-2xl tracking-tighter leading-[0.9]">{build.name}</span>
                    </div>
                  )}
                </div>
                <div className="pt-3 pb-1.5 px-1">
                  <p className="text-[10px] font-black uppercase tracking-[0.14em] text-sec/50 mb-1">{build.discipline}</p>
                  <h3 className="font-display font-black text-lg tracking-tight leading-snug">{build.name}</h3>
                  <p className="mt-1 text-xs text-sec/70 line-clamp-2">{build.role}</p>
                </div>
              </div>
            </StickerCard>
          );
        })}
      </div>
    </section>
  );
}
