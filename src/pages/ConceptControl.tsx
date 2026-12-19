import { Link } from "react-router-dom";
import ConceptControlIntro from "../components/concept-control/ConceptControlIntro";
import ConceptControlAttention from "../components/concept-control/ConceptControlAttention";
import ConceptControlBuilds from "../components/concept-control/ConceptControlBuilds";
import ConceptControlVideos from "../components/concept-control/ConceptControlVideos";

export default function ConceptControl() {
  return (
    <main className="min-h-screen bg-main text-sec">
      <ConceptControlIntro />
      <ConceptControlAttention />
      <ConceptControlBuilds />
      <ConceptControlVideos />
      <footer className="bg-sec text-main px-5 sm:px-10 py-10 flex flex-col items-center gap-3 text-center">
        <p className="text-sm font-bold">Keep it, bin it, or mix it with something else.</p>
        <div className="flex flex-wrap justify-center gap-5 text-xs font-black">
          <Link to="/concept" className="underline underline-offset-4 decoration-2 decoration-thr">
            See the Sticker Book concept
          </Link>
          <Link to="/concept-compare" className="underline underline-offset-4 decoration-2 decoration-thr">
            Compare both side by side
          </Link>
          <Link to="/" className="underline underline-offset-4 decoration-2 decoration-thr">
            Back to the real site
          </Link>
        </div>
      </footer>
    </main>
  );
}
