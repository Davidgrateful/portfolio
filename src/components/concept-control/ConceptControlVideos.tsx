import { motion, useReducedMotion } from "motion/react";
import { videos, videoUrl, videoPoster, videoPlatformLabel } from "../../data/videos";
import { Viewfinder } from "./ControlPanel";

export default function ConceptControlVideos() {
  const recent = videos.slice(0, 6);
  const prefersReducedMotion = useReducedMotion();
  return (
    <section className="bg-sec text-main px-5 sm:px-10 py-16 sm:py-24">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display font-black tracking-tighter text-3xl sm:text-5xl mb-2">Yes, another video.</h2>
        <p className="text-sm sm:text-base text-main/55 mb-12 sm:mb-16 max-w-lg">
          Six recent posts, framed like footage pulled off a feed. TikTok posts will read here the
          same way once the links are in.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
          {recent.map((video, i) => (
            <motion.a
              key={video.id}
              href={videoUrl(video)}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
              transition={{ type: "spring", stiffness: 260, damping: 20, delay: prefersReducedMotion ? 0 : (i % 3) * 0.08 }}
            >
              <div className="relative aspect-[3/4] rounded-lg overflow-hidden border border-main/15 bg-main/5 group-hover:border-thr transition-colors duration-200">
                <img
                  src={videoPoster(video)}
                  alt={video.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-sec/80 via-sec/5 to-transparent" />
                <Viewfinder dark />
                <span className="absolute top-3 left-3 text-[9px] font-black tabular-nums tracking-[0.1em] text-thr">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <h3 className="text-[12px] font-bold leading-snug line-clamp-2">{video.title}</h3>
                  <p className="mt-1 text-[9px] font-black uppercase tracking-[0.12em] text-main/50">
                    {videoPlatformLabel(video)}
                  </p>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
