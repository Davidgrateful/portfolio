import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { RevealLine } from "./Animations";
import FannedBuilds from "./chapter-two/FannedBuilds";
import VideoCard from "./board/VideoCard";
import ManifestRow from "./dispatch/ManifestRow";
import { builds, disciplines } from "../data/builds";
import { videos } from "../data/videos";

export default function ChapterTwo() {
  return (
    <section id="building" className="relative bg-sec text-main py-28 px-6 md:px-12 lg:px-24 overflow-hidden rounded-[2.5rem] md:rounded-[4rem] mx-0">
      <div className="relative max-w-7xl mx-auto lg:pl-16">
        <RevealLine>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-[0.95] max-w-4xl">
            Then I started building the things too.
          </h2>
        </RevealLine>
        <p className="text-lg md:text-2xl text-main/55 max-w-2xl mt-6 leading-relaxed">
          Getting people to care is half of it. The other half is making something worth caring about.
        </p>

        <div className="mt-16">
          {disciplines.map((d, i) => {
            const projects = builds.filter((b) => b.discipline === d.name).length;
            const clips = d.name === "Content & Video" ? videos.length : 0;
            const tagRight = [
              projects > 0 && `${projects} ${projects === 1 ? "project" : "projects"}`,
              clips > 0 && `${clips} videos`,
            ].filter(Boolean).join(" / ");
            return (
              <ManifestRow
                key={d.name}
                index={i + 1}
                title={d.name}
                meta={d.line}
                description={d.formats.join(", ")}
                href={`/works?d=${encodeURIComponent(d.name)}`}
                tagRight={tagRight || undefined}
                inverted
              />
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
                className="inline-flex items-center gap-2 font-bold text-main/70 hover:text-main transition-colors group"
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
