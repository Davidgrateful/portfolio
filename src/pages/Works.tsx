import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { RevealLine } from "../components/Animations";
import ManifestRow from "../components/dispatch/ManifestRow";
import { brandFilters, contact, supportedBrands } from "../data/davidPortfolio";
import { builds, disciplines } from "../data/builds";
import { videos, videoUrl, videoPoster, videoPlatformLabel } from "../data/videos";

const MARKETING = "Marketing & Community";
const VIDEO = "Content & Video";
const videoTopics = ["All", ...Array.from(new Set(videos.map((v) => v.topic)))];
const sections = ["Everything", MARKETING, ...disciplines.map((d) => d.name)];

function shortDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

export default function Works() {
  const [params, setParams] = useSearchParams();
  const section = sections.includes(params.get("d") ?? "") ? params.get("d")! : "Everything";
  const setSection = (next: string) => {
    setFilter("All");
    setParams(next === "Everything" ? {} : { d: next }, { replace: true });
  };
  const [filter, setFilter] = useState("All");

  const showBrands = section === "Everything" || section === MARKETING;
  const brands = !showBrands ? [] : filter === "All" ? supportedBrands : supportedBrands.filter((b) => b.tags.includes(filter));
  const shownBuilds = section === "Everything" ? builds : builds.filter((b) => b.discipline === section);
  const shownVideos =
    section === "Everything" ? videos.slice(0, 4)
    : section !== VIDEO ? []
    : filter === "All" ? videos : videos.filter((v) => v.topic === filter);
  const countFor = (s: string) =>
    s === "Everything" ? supportedBrands.length + builds.length + videos.length
    : s === MARKETING ? supportedBrands.length
    : builds.filter((b) => b.discipline === s).length + (s === VIDEO ? videos.length : 0);
  const isEmpty = brands.length === 0 && shownBuilds.length === 0 && shownVideos.length === 0;

  let rowIndex = 0;

  return (
    <main className="pt-36 pb-24 px-6 md:px-12 lg:px-24 bg-main text-sec min-h-screen">
      <div className="max-w-4xl mx-auto lg:ml-32 lg:mr-auto">
        <div className="mb-10">
          <RevealLine>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter">
              The work.
            </h1>
          </RevealLine>
          <p className="text-xl md:text-2xl text-sec/65 max-w-2xl font-medium mt-6">
            Marketing, web dev, apps, games, content and video — sometimes all at once. Pick a lane or browse the whole list.
          </p>
        </div>

        <div className="flex gap-x-6 gap-y-2 overflow-x-auto pb-2 mb-4 -mx-6 px-6 md:mx-0 md:px-0 md:flex-wrap">
          {sections.map((s) => {
            const active = s === section;
            return (
              <button
                key={s}
                onClick={() => setSection(s)}
                className={`shrink-0 pb-1 border-b-2 text-sm font-bold whitespace-nowrap transition-colors ${
                  active ? "border-sec text-sec" : "border-transparent text-sec/45 hover:text-sec"
                }`}
              >
                {s}
                {countFor(s) > 0 && <span className="ml-2 text-sec/35">{countFor(s)}</span>}
              </button>
            );
          })}
        </div>

        {section === MARKETING || section === VIDEO ? (
          <div className="flex gap-x-5 gap-y-2 overflow-x-auto pb-2 mb-10 -mx-6 px-6 md:mx-0 md:px-0 md:flex-wrap">
            {(section === MARKETING ? brandFilters : videoTopics).map((f) => {
              const active = f === filter;
              const count =
                section === VIDEO
                  ? f === "All" ? videos.length : videos.filter((v) => v.topic === f).length
                  : f === "All" ? supportedBrands.length : supportedBrands.filter((b) => b.tags.includes(f)).length;
              return (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`shrink-0 text-xs font-bold whitespace-nowrap transition-colors ${
                    active ? "text-sec" : "text-sec/40 hover:text-sec/70"
                  }`}
                >
                  {f} <span className="text-sec/35">{count}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="mb-10" />
        )}

        {isEmpty && (
          <div className="border-t border-b border-dashed border-sec/15 py-10 mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="text-2xl md:text-3xl font-black tracking-tighter mb-2">{section} projects are on their way.</p>
              <p className="text-sec/60">Want to see something now? Ask me on a call.</p>
            </div>
            <a
              href={contact.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start md:self-auto font-bold text-thr whitespace-nowrap"
            >
              Book a call <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        )}

        {section === "Everything" && (
          <p className="text-sec/50 mb-6">
            {supportedBrands.length} brands and communities supported across gaming, wallets, NFTs, RWAs, protocols, Base and Solana.
          </p>
        )}

        <div>
          <AnimatePresence initial={false}>
            {shownBuilds.map((build) => {
              rowIndex += 1;
              return (
                <motion.div key={`build-${build.name}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                  <ManifestRow
                    index={rowIndex}
                    title={build.name}
                    meta={build.year ? `${build.role}, ${build.year}` : build.role}
                    description={build.summary}
                    href={build.link}
                    image={build.image}
                    tagRight={build.discipline}
                  />
                </motion.div>
              );
            })}

            {shownVideos.map((video) => {
              rowIndex += 1;
              return (
                <motion.div key={video.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                  <ManifestRow
                    index={rowIndex}
                    title={video.title}
                    meta={`${shortDate(video.date)}, on ${videoPlatformLabel(video)}`}
                    description={video.topic}
                    href={videoUrl(video)}
                    image={videoPoster(video)}
                  />
                </motion.div>
              );
            })}

            {section === "Everything" && videos.length > shownVideos.length && (
              <motion.div key="all-videos-row" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <button onClick={() => setSection(VIDEO)} className="w-full text-left py-6 border-b border-sec/10 group">
                  <span className="inline-flex items-center gap-2 font-bold text-thr">
                    See all {videos.length} videos
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </button>
              </motion.div>
            )}

            {brands.map((brand) => {
              rowIndex += 1;
              return (
                <motion.div key={`brand-${brand.name}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                  <ManifestRow
                    index={rowIndex}
                    title={brand.name}
                    meta={brand.role}
                    description={brand.description}
                    href={brand.link}
                    tagRight={brand.category}
                  />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {showBrands && filter === "All" && (
          <div className="mt-16 pt-10 border-t border-sec/10">
            <p className="text-sec/50 mb-3">Your brand here?</p>
            <a
              href={contact.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-2xl sm:text-3xl font-black tracking-tighter hover:text-thr transition-colors"
            >
              Let's make people care about yours next.
              <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>
        )}
      </div>
    </main>
  );
}
