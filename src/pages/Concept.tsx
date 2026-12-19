import { Link } from "react-router-dom";
import ConceptIntro from "../components/concept/ConceptIntro";
import ConceptAttention from "../components/concept/ConceptAttention";
import ConceptBuilds from "../components/concept/ConceptBuilds";
import ConceptVideos from "../components/concept/ConceptVideos";
import StickerCard from "../components/concept/StickerCard";

export default function Concept() {
  return (
    <main className="concept-page min-h-screen text-sec">
      <ConceptIntro />
      <ConceptAttention />
      <ConceptBuilds />
      <ConceptVideos />
      <footer className="px-5 sm:px-10 pt-6 pb-20 max-w-6xl mx-auto flex justify-center">
        <StickerCard tone="main" rotate={-2} tape="left">
          <div className="px-6 py-5 text-center">
            <p className="text-sm font-bold mb-2">Keep it, bin it, or mix it with something else.</p>
            <Link to="/" className="text-xs font-black underline underline-offset-4 decoration-2">
              Back to the real site
            </Link>
          </div>
        </StickerCard>
      </footer>
    </main>
  );
}
