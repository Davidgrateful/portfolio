import { ArrowUpRight } from "lucide-react";
import { RevealLine } from "../components/Animations";
import { contact } from "../data/davidPortfolio";

export default function Events() {
  return (
    <main className="pt-36 pb-24 px-6 md:px-12 lg:px-24 bg-main text-sec min-h-screen">
      <div className="max-w-2xl mx-auto lg:ml-32 lg:mr-auto">
        <RevealLine>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-8">
            Spaces &amp; campaigns.
          </h1>
        </RevealLine>
        <p className="text-xl md:text-2xl text-sec/65 leading-relaxed mb-10">
          David supports growing teams with event planning, X/Twitter spaces, campaign rollouts, community activations, ecosystem updates, and audience engagement moments.
        </p>
        <a href={contact.calendly} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 font-black text-2xl tracking-tight hover:text-thr transition-colors">
          Plan a campaign <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>
      </div>
    </main>
  );
}
