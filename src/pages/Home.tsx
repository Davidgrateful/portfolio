import Hero from "../components/Hero";
import AboutPreview from "../components/AboutPreview";
import ChapterOne from "../components/ChapterOne";
import ChapterTwo from "../components/ChapterTwo";
import CrissCrossMarquee from "../components/CrissCrossMarquee";
import IndexRail from "../components/dispatch/IndexRail";

const sections = [
  { id: "about", label: "About" },
  { id: "attention", label: "Attention" },
  { id: "building", label: "Building" },
];

export default function Home() {
  return (
    <main>
      <Hero />
      <IndexRail items={sections} />
      <AboutPreview />
      <ChapterOne />
      <ChapterTwo />
      <CrissCrossMarquee />
    </main>
  );
}
