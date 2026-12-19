import { useEffect, useState } from "react";
import { lenisRef } from "../../lib/lenisStore";

interface RailItem {
  id: string;
  label: string;
}

// A real table of contents for a page that genuinely is a sequence of
// chapters — not a decorative 01/02/03 stamped on unrelated content.
export default function IndexRail({ items }: { items: RailItem[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const els = items
      .map((it) => document.getElementById(it.id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  const goTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -88, duration: 1.1 });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="hidden lg:flex fixed left-10 top-1/2 -translate-y-1/2 z-30 flex-col gap-5">
      {items.map((item, i) => {
        const isActive = item.id === active;
        return (
          <button
            key={item.id}
            onClick={() => goTo(item.id)}
            className="group flex items-center gap-3 text-left"
            aria-label={`Jump to ${item.label}`}
          >
            <span
              className={`h-px transition-all duration-300 ${
                isActive ? "w-6 bg-sec" : "w-3 bg-sec/25 group-hover:w-5 group-hover:bg-sec/50"
              }`}
            />
            <span
              className={`text-xs font-bold tabular-nums transition-colors ${
                isActive ? "text-sec" : "text-sec/30 group-hover:text-sec/60"
              }`}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <span
              className={`text-xs font-bold whitespace-nowrap overflow-hidden transition-all duration-300 ${
                isActive
                  ? "max-w-[10rem] opacity-100 text-sec"
                  : "max-w-0 opacity-0 group-hover:max-w-[10rem] group-hover:opacity-70"
              }`}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
