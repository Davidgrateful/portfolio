import { ArrowUpRight } from "lucide-react";
import { RevealLine } from "../components/Animations";
import ManifestRow from "../components/dispatch/ManifestRow";
import { contact, strategyNotes } from "../data/davidPortfolio";

export default function Blog() {
  return (
    <main className="pt-36 pb-24 px-6 md:px-12 lg:px-24 bg-main text-sec min-h-screen">
      <div className="max-w-3xl mx-auto lg:ml-32 lg:mr-auto">
        <div className="mb-14">
          <RevealLine>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter">
              Strategy notes.
            </h1>
          </RevealLine>
          <p className="text-xl md:text-2xl text-sec/65 max-w-2xl font-medium mt-6">
            Thoughts on crypto content, community growth, wallets, gaming, campaigns, NFTs, RWAs, Base, and Solana.
          </p>
        </div>

        <div>
          {strategyNotes.map((note, index) => (
            <ManifestRow
              key={note.title}
              index={index + 1}
              title={note.title}
              meta={note.category}
              description={note.excerpt}
            />
          ))}
        </div>

        <div className="mt-10 pt-10 border-t border-sec/10">
          <p className="text-sec/50 mb-3">Need a campaign plan?</p>
          <a
            href={contact.calendly}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-2xl sm:text-3xl font-black tracking-tighter hover:text-thr transition-colors"
          >
            Let's map content, community, and execution around your goals.
            <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform shrink-0" />
          </a>
        </div>
      </div>
    </main>
  );
}
