import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { RevealLine } from "../Animations";
import MagneticButton from "../MagneticButton";
import { careProjects } from "../../data/chapterOne";
import Swatch, { seedOf } from "../dispatch/Swatch";

export default function CareProjects() {
  return (
    <div className="pt-20 border-t border-sec/10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <RevealLine>
            <h3 className="text-3xl md:text-5xl font-black tracking-tighter">
              Things I&rsquo;ve helped people care about.
            </h3>
          </RevealLine>
        </div>
        <p className="text-sm text-muted">Drag to explore →</p>
      </div>

      <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-6 -mx-6 px-6 md:-mx-12 md:px-12 lg:-mx-24 lg:px-24">
        {careProjects.map((project) => (
          <article
            key={project.slug}
            className="shrink-0 snap-start w-[280px] sm:w-[320px] h-full flex flex-col"
          >
            <Swatch seed={seedOf(project.name)} className="aspect-[4/5] rounded-md" />
            <div className="pt-5 flex flex-col flex-1">
              <h4 className="font-display text-xl font-bold tracking-tight">{project.name}</h4>
              <p className="text-sm font-semibold text-thr mt-1">{project.role}</p>
              <p className="text-sec/65 leading-relaxed text-sm mt-2">{project.description}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-4">
        <MagneticButton>
          <Link
            to="/works?d=Marketing%20%26%20Community"
            className="inline-flex items-center gap-2 font-bold text-sec hover:text-thr transition-colors group"
          >
            See the rest of the brand work
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
        </MagneticButton>
      </div>
    </div>
  );
}
