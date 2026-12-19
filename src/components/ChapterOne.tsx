import { RevealLine } from "./Animations";
import AttentionMachine from "./chapter-one/AttentionMachine";
import CareProjects from "./chapter-one/CareProjects";

export default function ChapterOne() {
  return (
    <section id="attention" className="relative bg-main text-sec py-28 px-6 md:px-12 lg:px-24 overflow-hidden">
      <div className="grain-overlay" />

      <div className="relative max-w-7xl mx-auto lg:pl-16">
        <RevealLine>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-[0.95] max-w-4xl">
            I make people care.
          </h2>
        </RevealLine>
        <p className="text-lg md:text-2xl text-muted max-w-2xl mt-6 leading-relaxed">
          Ideas are easy. Getting someone to stop scrolling and actually care — that's the interesting part.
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
