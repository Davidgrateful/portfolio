import { ArrowUpRight } from "lucide-react";
import { RevealLine } from "./Animations";
import { Link } from "react-router-dom";

export default function AboutPreview() {
  return (
    <section
      id="about"
      className="relative z-20 -mt-10 md:-mt-16 rounded-t-[2.5rem] md:rounded-t-[4rem] py-28 px-6 md:px-12 lg:px-24 bg-sec text-white shadow-[0_-30px_60px_-30px_rgba(0,0,0,0.25)]"
    >
      <div className="max-w-3xl mx-auto lg:ml-32 lg:mr-auto">
        <RevealLine>
          <p className="text-2xl md:text-4xl font-bold tracking-tight leading-tight">
            I started in marketing — content, community, campaigns. Turns out getting people to care about something is basically the whole game.
          </p>
        </RevealLine>
        <p className="text-lg md:text-xl text-thr font-bold mt-8">
          Then I started building the things too.
        </p>
        <p className="text-lg md:text-xl text-white/70 leading-relaxed mt-6">
          Mass Communication degree. A few years deep in crypto marketing — wallets, games, protocols, communities that actually show up. Somewhere along the way I picked up code, design, and a habit of shipping things nobody asked for.
        </p>
        <Link
          to="/about"
          className="inline-flex items-center gap-2 mt-10 font-bold text-white hover:text-thr transition-colors group"
        >
          Read the full story
          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </Link>
      </div>
    </section>
  );
}
