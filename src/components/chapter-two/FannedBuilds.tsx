import { useRef } from "react";
import { motion, useScroll, useTransform, useVelocity, MotionValue } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import PinCover, { seedOf } from "../board/PinCover";
import type { Build } from "../../data/builds";

interface CardProps {
  build: Build;
  index: number;
  total: number;
  progress: MotionValue<number>;
  velocity: MotionValue<number>;
}

// One card in the fan. Its tilt, scale, lift and stacking order are all
// derived from how far its "home" position sits from the current scroll
// progress — the card nearest the center reads as the focused one. A flick
// adds its own extra tilt on top, proportional to how fast you dragged.
function FannedCard({ build, index, total, progress, velocity }: CardProps) {
  const center = total <= 1 ? 0 : index / (total - 1);
  const distance = useTransform(progress, (p) => p - center);
  const velocityTilt = useTransform(velocity, [-3, 0, 3], [14, 0, -14]);
  const rotate = useTransform([distance, velocityTilt], (latest) => {
    const [d, vt] = latest as [number, number];
    const base = Math.max(-16, Math.min(16, d * 32));
    return base + vt;
  });
  const scale = useTransform(distance, [-0.5, 0, 0.5], [0.84, 1, 0.84]);
  const y = useTransform(distance, [-0.5, 0, 0.5], [22, 0, 22]);
  const imageOpacity = useTransform(distance, [-0.6, 0, 0.6], [0.55, 1, 0.55]);
  const zIndex = useTransform(distance, (d) => Math.round((1 - Math.abs(d)) * 100));
  // Only the card nearest the center shows its label — a receding card's
  // text would otherwise land underneath the focused card's image.
  const textOpacity = useTransform(distance, [-0.3, -0.12, 0, 0.12, 0.3], [0, 0, 1, 0, 0]);

  const body = (
    <>
      <motion.div style={{ opacity: imageOpacity }}>
        {build.image ? (
          <div className="relative overflow-hidden rounded-[1.25rem] bg-main/5 aspect-[16/10]">
            <img src={build.image} alt={build.name} loading="lazy" className="w-full h-full object-cover" />
            <span className="absolute top-3 left-3 rounded-full bg-main/85 backdrop-blur px-3 py-1 text-[9px] font-black uppercase tracking-[0.18em] text-sec">
              {build.discipline}
            </span>
          </div>
        ) : (
          <PinCover seed={seedOf(build.name)} title={build.name} badge={build.discipline} compact />
        )}
      </motion.div>
      <motion.div style={{ opacity: textOpacity }} className="pt-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg sm:text-xl font-black tracking-tight leading-tight">{build.name}</h3>
          {build.link && <ArrowUpRight className="w-4 h-4 shrink-0 mt-1 text-main/40" />}
        </div>
        <p className="text-[10px] sm:text-[11px] font-black uppercase tracking-[0.14em] text-sky-300 mt-1">
          {build.role}
        </p>
      </motion.div>
    </>
  );

  return (
    <motion.div
      style={{ rotate, scale, y, zIndex }}
      className="snap-center shrink-0 w-[230px] sm:w-[290px] first:ml-0 -ml-16 sm:-ml-24 bg-sec"
    >
      {build.link ? (
        <a href={build.link} target="_blank" rel="noopener noreferrer" className="block">
          {body}
        </a>
      ) : (
        <div>{body}</div>
      )}
    </motion.div>
  );
}

export default function FannedBuilds({ builds }: { builds: Build[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollXProgress } = useScroll({ container: trackRef });
  const scrollVelocity = useVelocity(scrollXProgress);
  const fillWidth = useTransform(scrollXProgress, (p) => `${p * 100}%`);

  return (
    <div>
      <div
        ref={trackRef}
        className="flex items-center overflow-x-auto overflow-y-visible snap-x snap-mandatory pb-8 pt-6 px-[32vw] sm:px-[26vw] lg:px-[22vw]"
      >
        {builds.map((build, i) => (
          <FannedCard
            key={build.name}
            build={build}
            index={i}
            total={builds.length}
            progress={scrollXProgress}
            velocity={scrollVelocity}
          />
        ))}
      </div>

      <div className="flex items-center gap-3 max-w-xs mx-auto mt-2">
        <div className="relative flex-1 h-[2px] rounded-full bg-main/10 overflow-hidden">
          <motion.div className="absolute inset-y-0 left-0 bg-red" style={{ width: fillWidth }} />
        </div>
        <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-main/40 whitespace-nowrap">
          Drag to explore
        </p>
      </div>
    </div>
  );
}
