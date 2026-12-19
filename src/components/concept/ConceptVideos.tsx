import { videos, videoUrl, videoPoster, videoPlatformLabel } from "../../data/videos";
import { seedOf } from "../board/PinCover";
import StickerCard, { type StickerTone } from "./StickerCard";

const tones: StickerTone[] = ["blush", "sage", "sky", "butter", "lilac"];
const rotations = [-4, 3, -2, 5, -3];
const tapes: Array<"left" | "right"> = ["left", "right", "left", "right", "left"];

export default function ConceptVideos() {
  const recent = videos.slice(0, 6);
  return (
    <section className="px-5 sm:px-10 py-14 sm:py-20 max-w-6xl mx-auto">
      <h2 className="font-display font-black tracking-tighter text-3xl sm:text-5xl mb-2">Yes, another video.</h2>
      <p className="text-sm sm:text-base text-sec/60 mb-10 sm:mb-14 max-w-lg">
        Six recent posts, snapshotted like Polaroids. TikTok posts will show up here the same way
        once the links are in.
      </p>

      <div className="flex flex-wrap gap-x-6 gap-y-12 sm:gap-x-8 sm:gap-y-14">
        {recent.map((video, i) => (
          <a key={video.id} href={videoUrl(video)} target="_blank" rel="noopener noreferrer" className="block">
            <StickerCard
              tone={tones[seedOf(video.id) % tones.length]}
              rotate={rotations[i % rotations.length]}
              tape={tapes[i % tapes.length]}
              index={i}
              className="w-[12.5rem] sm:w-[13.5rem]"
            >
              <div className="p-3">
                <div className="torn-bottom relative overflow-hidden aspect-[3/4] bg-sec/10">
                  <img src={videoPoster(video)} alt={video.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                </div>
                <div className="pt-2.5 pb-1 px-0.5">
                  <h3 className="text-[13px] font-bold tracking-tight leading-snug line-clamp-2">{video.title}</h3>
                  <p className="mt-1 text-[10px] font-black uppercase tracking-[0.12em] text-sec/45">
                    on {videoPlatformLabel(video)}
                  </p>
                </div>
              </div>
            </StickerCard>
          </a>
        ))}
      </div>
    </section>
  );
}
