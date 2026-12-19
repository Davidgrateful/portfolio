import { ArrowUpRight } from "lucide-react";
import { RevealLine } from "../components/Animations";
import ManifestRow from "../components/dispatch/ManifestRow";
import IndexRail from "../components/dispatch/IndexRail";
import { contact, services } from "../data/davidPortfolio";

const sections = [
  { id: "services", label: "Services" },
  { id: "process", label: "Process" },
];

const steps = [
  { title: "Listen", text: "What the project is, who it's for, and why anyone should care." },
  { title: "Shape", text: "Positioning and a plan: a content calendar, a site map, whatever the job needs." },
  { title: "Ship", text: "Pages and features, or posts, spaces and campaigns. Something real, every week." },
  { title: "Learn", text: "What landed, what didn't, and what we try next." },
];

export default function Services() {
  return (
    <main className="pt-36 pb-24 px-6 md:px-12 lg:px-24 bg-main text-sec min-h-screen">
      <IndexRail items={sections} />
      <div className="max-w-3xl mx-auto lg:ml-32 lg:mr-auto">
        <div className="mb-14">
          <RevealLine>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter">
              Services.
            </h1>
          </RevealLine>
          <p className="text-xl md:text-2xl text-sec/65 max-w-2xl font-medium mt-6">
            Websites, social media, project coordination, content, community, positioning and campaigns, for brands that want to be understood.
          </p>
        </div>

        <section id="services" className="mb-24">
          {services.map((service, index) => (
            <ManifestRow key={service.title} index={index + 1} title={service.title} description={service.description} />
          ))}

          <div className="mt-10 pt-10 border-t border-sec/10">
            <p className="text-sec/50 mb-3">Ready to start?</p>
            <a
              href={contact.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-2xl sm:text-3xl font-black tracking-tighter hover:text-thr transition-colors"
            >
              Need a website, or people to care about the one you have? Let's talk.
              <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform shrink-0" />
            </a>
          </div>
        </section>

        <section id="process">
          <RevealLine>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-10">How we'd work together.</h2>
          </RevealLine>
          <div className="space-y-8">
            {steps.map((step, i) => (
              <div key={step.title} className="flex gap-6 sm:gap-10">
                <span className="font-display text-2xl font-bold text-sec/25 tabular-nums shrink-0">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-xl font-bold tracking-tight mb-1">{step.title}</h3>
                  <p className="text-sec/65 leading-relaxed">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
