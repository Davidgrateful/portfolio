import { AppWindow, ArrowUpRight, Clapperboard, Code2, Gamepad2 } from "lucide-react";
import { Link } from "react-router-dom";
import { RevealLine } from "./Animations";
import FannedBuilds from "./chapter-two/FannedBuilds";
import VideoCard from "./board/VideoCard";
import { builds, disciplines } from "../data/builds";
import { videos } from "../data/videos";

const icons = [Code2, AppWindow, Gamepad2, Clapperboard];
const tones = ["bg-sky", "bg-butter", "bg-blush", "bg-sage"];
// Offset heights so the four tiles read as a pinboard, not a row of equal boxes
const heights = ["md:min-h-[26rem]", "md:min-h-[22rem] md:mt-16", "md:min-h-[24rem] md:mt-6", "md:min-h-[21rem] md:mt-24"];
const radii = ["rounded-[2.5rem]", "rounded-[1rem]", "rounded-[2.5rem]", "rounded-[1rem]"];

export default function ChapterTwo() {
  return (
    <section id="build" className="relative bg-sec text-main py-24 px-6 md:px-12 lg:px-24 overflow-hidden rounded-[2.5rem] md:rounded-[4rem] mx-0">
      <div className="relative max-w-7xl mx-auto">
        <div className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none select-none absolute -top-16 md:-top-24 -left-2 md:-left-4 font-display font-black text-[7rem] md:text-[11rem] leading-none text-main/[0.05]"
          >
            02
          </span>
          <RevealLine>
            <h2 className="relative text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-[0.95] max-w-4xl">
              Then I started building the things too.
            </h2>
          </RevealLine>
        </div>
        <p className="text-lg md:text-2xl text-main/55 max-w-2xl mt-6 leading-relaxed">
          Getting people to care is half of it. The other half is making something worth caring about.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 mt-16 items-start">
          {disciplines.map((d, i) => {
            const Icon = icons[i];
            const projects = builds.filter((b) => b.discipline === d.name).length;
            const clips = d.name === "Content & Video" ? videos.length : 0;
            return (
              <Link
                key={d.name}
                to={`/works?d=${encodeURIComponent(d.name)}`}
                className={`group relative flex flex-col justify-between overflow-hidden ${radii[i]} ${tones[i]} text-sec p-7 min-h-[18rem] ${heights[i]} hover:-translate-y-1.5 transition-transform duration-300`}
              >
                <Icon
                  aria-hidden="true"
                  strokeWidth={1.25}
                  className="absolute -right-6 -bottom-8 w-40 h-40 text-sec/[0.08] group-hover:text-sec/[0.14] group-hover:rotate-6 transition-all duration-500"
                />
                <div className="relative flex items-start justify-between">
                  <span className="font-display font-black text-sm text-sec/35 tabular-nums">0{i + 1}</span>
                  <ArrowUpRight className="w-5 h-5 text-sec/40 group-hover:text-sec group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <div className="relative">
                  <h3 className="font-display text-4xl md:text-5xl font-black tracking-tighter leading-[0.9] mb-4">{d.name}</h3>
                  <p className="text-sec/70 leading-relaxed mb-5">{d.line}</p>
                  <p className="text-xs font-bold text-sec/50">
                    {d.formats.join(" / ")}
                  </p>
                  {(projects > 0 || clips > 0) && (
                    <p className="mt-5 text-[10px] font-black uppercase tracking-[0.2em] text-sec/50">
                      {[
                        projects > 0 && `${projects} ${projects === 1 ? "project" : "projects"}`,
                        clips > 0 && `${clips} videos`,
                      ].filter(Boolean).join(" · ")}
                    </p>
                  )}
                </div>
              </Link>
            );
          })}
        </div>

        {builds.length > 0 && (
          <div className="mt-20">
            <RevealLine>
              <h3 className="text-3xl md:text-5xl font-black tracking-tighter mb-10">Recent builds.</h3>
            </RevealLine>
            <FannedBuilds builds={builds} />
          </div>
        )}

        {videos.length > 0 && (
          <div className="mt-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <RevealLine>
                <h3 className="text-3xl md:text-5xl font-black tracking-tighter">Yes, I made another video.</h3>
              </RevealLine>
              <Link
                to="/works?d=Content%20%26%20Video"
                className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-main/70 hover:text-main transition-colors group"
              >
                All {videos.length} videos
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 items-start">
              {videos
                .filter((v) => v.orientation === "portrait")
                .slice(0, 4)
                .map((video) => (
                  <VideoCard key={video.id} video={video} compact />
                ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
