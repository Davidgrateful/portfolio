import { RevealLine } from "./Animations";
import AttentionMachine from "./chapter-one/AttentionMachine";
import CareProjects from "./chapter-one/CareProjects";

export default function ChapterOne() {
  return (
    <section id="care" className="relative bg-main text-sec py-24 px-6 md:px-12 lg:px-24 overflow-hidden">
      <div className="grain-overlay" />

      <div className="relative max-w-7xl mx-auto">
        <div className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none select-none absolute -top-16 md:-top-24 -left-2 md:-left-4 font-display font-black text-[7rem] md:text-[11rem] leading-none text-sec/[0.06]"
          >
            01
          </span>
          <RevealLine>
            <h2 className="relative text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-[0.95] max-w-4xl">
              I make people care.
            </h2>
          </RevealLine>
        </div>
        <p className="text-lg md:text-2xl text-muted max-w-2xl mt-6 leading-relaxed">
          Ideas are easy. Getting someone to stop scrolling and actually care &mdash; that&rsquo;s the interesting part.
        </p>

        <AttentionMachine />

        <p className="text-center text-sm md:text-base text-muted italic mb-4">
          Getting people to care. Surprisingly difficult.
        </p>

        <CareProjects />
      </div>
    </section>
  );
}
