import { RevealLine } from "../components/Animations";
import DavidCharacter from "../components/DavidCharacter";
import IndexRail from "../components/dispatch/IndexRail";
import { focusAreas, skills, supportedBrands } from "../data/davidPortfolio";
import { disciplines } from "../data/builds";

const sections = [
  { id: "bio", label: "Bio" },
  { id: "snapshot", label: "Snapshot" },
  { id: "skills", label: "Skills" },
];

const facts = [
  { label: "Education", value: "B.Sc. Mass Communication — marketing, public relations, media communication, storytelling, audience engagement." },
  { label: "Positioning", value: "I help projects explain what they do in language communities, users, and partners can understand." },
  { label: "Brands supported", value: `${supportedBrands.length} so far — from wallets to meme coins.` },
  { label: "Also making", value: disciplines.map((d) => d.name).join(", ") },
  { label: "Approach", value: "I connect social presence, content rhythm, campaigns, and community communication into one operating system." },
];

export default function About() {
  return (
    <main className="min-h-screen bg-main text-sec pt-36 pb-24 px-6 md:px-12 lg:px-24">
      <IndexRail items={sections} />
      <div className="max-w-3xl mx-auto lg:ml-32 lg:mr-auto">
        <section id="bio" className="mb-28">
          <RevealLine>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none">
              Marketing, content, and community. Then I started building things too.
            </h1>
          </RevealLine>
          <div className="space-y-6 text-lg md:text-xl text-sec/70 leading-relaxed mt-10">
            <p>
              I'm David Grateful. I started in marketing &mdash; strategy, content, community, campaigns &mdash; mostly in crypto: gaming, NFTs, wallets, protocols, Base, Solana, and the communities that formed around them.
            </p>
            <p>
              I studied Mass Communication and built my foundation around marketing, public relations, communication strategy, and audience psychology. Over time, I've worked with different projects as an intern, project manager, content strategist, social media manager, and community growth support, helping brands communicate better, grow their communities, and stay active in fast-moving markets.
            </p>
            <p>
              My work sits between social media management, project coordination, brand storytelling, and community growth. I understand how to turn ideas into campaigns, campaigns into traction, and communities into active ecosystems.
            </p>
            <p>
              Then I started building the things too &mdash; websites, apps, games, and the content and video that bring them to life.
            </p>
          </div>
        </section>

        <section id="snapshot" className="mb-28">
          <div className="grid grid-cols-1 sm:grid-cols-[0.8fr_1.2fr] gap-10 items-center mb-14">
            <div className="relative overflow-hidden rounded-md bg-sky aspect-square flex items-center justify-center">
              <div
                className="absolute inset-0"
                style={{ backgroundImage: "radial-gradient(#3d7bf033 1.6px, transparent 1.6px)", backgroundSize: "16px 16px" }}
              />
              <div className="relative w-2/3 aspect-square">
                <DavidCharacter className="w-full h-full" />
              </div>
            </div>
            <div>
              <p className="text-red text-5xl font-black leading-none mb-3">&ldquo;</p>
              <p className="text-2xl md:text-3xl font-black tracking-tight leading-snug">
                Ideas are easy. Getting someone to stop scrolling and actually care &mdash; that&rsquo;s the interesting part.
              </p>
            </div>
          </div>

          <div>
            {facts.map((fact) => (
              <div key={fact.label} className="grid grid-cols-1 sm:grid-cols-[10rem_1fr] gap-2 sm:gap-6 py-5 border-b border-sec/10 first:border-t">
                <p className="text-sec/45 font-semibold">{fact.label}</p>
                <p className="text-sec/80 leading-relaxed">{fact.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            {focusAreas.slice(0, 7).map((area) => (
              <span key={area} className="text-sm font-semibold text-sec/60">{area}</span>
            ))}
          </div>
        </section>

        <section id="skills">
          <RevealLine>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-10">Skills</h2>
          </RevealLine>
          <div className="flex flex-wrap gap-x-8 gap-y-4">
            {skills.map((skill) => (
              <span key={skill} className="text-base font-semibold text-sec/70 hover:text-sec transition-colors">
                {skill}
              </span>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
