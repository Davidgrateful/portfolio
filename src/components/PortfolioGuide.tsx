import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Compass } from "lucide-react";
import DavidCharacter from "./DavidCharacter";
import { lenisRef } from "../lib/lenisStore";

const TOUR_ORDER = ["hero", "about", "care", "build", "contact"];
const IDLE_MS = 7000;
const STORAGE_KEY = "portfolio-guide-enabled";

const TRAVEL_LINES = [
  "One sec, taking you somewhere.",
  "Hang on, scrolling for you.",
  "Let me show you something.",
  "Okay, follow me.",
];

const ARRIVE_LINES: Record<string, string[]> = {
  hero: ["This is where it starts. Hi.", "Welcome. I live here, apparently."],
  about: ["This part explains the whole thing.", "Skip this if you just want the work."],
  care: ["Watch how attention turns into something real.", "This is the part where people start paying attention."],
  build: ["Here's the stuff I actually built.", "Yes, I helped make these too."],
  contact: ["That's everything. Want to talk?", "You made it to the end. Nice."],
};

const pick = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];
const ACTIVITY_KEYS = new Set(["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "]);

type Bubble = { text: string; kind: "travel" | "arrive" } | null;

/**
 * A persistent guide, separate from the Hero and Chapter 1 characters.
 * When enabled, it drives the visitor through the homepage's chapters
 * during idle stretches and narrates each stop — but backs off the
 * instant it sees real scroll/touch/key input, and only resumes after
 * the next idle period. Not meant to fight an active reader.
 */
export default function PortfolioGuide() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(true);
  const [bubble, setBubble] = useState<Bubble>(null);
  const [showGuide, setShowGuide] = useState(false);

  const hasScrolledRef = useRef(false);
  const isAutoScrollingRef = useRef(false);
  const lastActivityRef = useRef(Date.now());
  const tourIndexRef = useRef(-1);
  const tourDoneRef = useRef(false);
  const tourOrderRef = useRef<string[] | null>(null);
  const bubbleHideTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored !== null) setEnabled(stored === "true");
  }, []);

  // The Hero and the Attention Machine (Chapter 1) each have their own
  // character moment — stay out of view while either is on screen, so
  // there's never a duplicate mascot visible at once.
  useEffect(() => {
    const check = () => {
      const hero = document.getElementById("hero");
      const heroClear = !hero || hero.getBoundingClientRect().bottom < window.innerHeight * 0.4;

      const machine = document.getElementById("attention-machine");
      let machineClear = true;
      if (machine) {
        const r = machine.getBoundingClientRect();
        machineClear = r.bottom <= 0 || r.top >= window.innerHeight;
      }

      setShowGuide(heroClear && machineClear);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const markActivity = () => {
      lastActivityRef.current = Date.now();
    };
    const onScroll = () => {
      hasScrolledRef.current = true;
      if (!isAutoScrollingRef.current) markActivity();
    };
    const onWheelOrTouch = () => {
      hasScrolledRef.current = true;
      markActivity();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (ACTIVITY_KEYS.has(e.key)) {
        hasScrolledRef.current = true;
        markActivity();
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheelOrTouch, { passive: true });
    window.addEventListener("touchstart", onWheelOrTouch, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    const advance = () => {
      if (tourOrderRef.current === null) {
        const existing = TOUR_ORDER.filter((id) => document.getElementById(id));
        tourOrderRef.current = existing.length >= 2 ? existing : [];

        // Start from wherever the visitor already scrolled to, not from the
        // top — the tour should continue their progress, never reverse it.
        const scrollY = window.scrollY + 120;
        let currentIndex = -1;
        existing.forEach((id, i) => {
          const top = document.getElementById(id)!.getBoundingClientRect().top + window.scrollY;
          if (top <= scrollY) currentIndex = i;
        });
        tourIndexRef.current = currentIndex;
      }
      const order = tourOrderRef.current;
      if (order.length === 0) {
        tourDoneRef.current = true;
        return;
      }

      const nextIndex = tourIndexRef.current + 1;
      if (nextIndex >= order.length) {
        tourDoneRef.current = true;
        return;
      }

      const el = document.getElementById(order[nextIndex]);
      if (!el) {
        tourDoneRef.current = true;
        return;
      }

      tourIndexRef.current = nextIndex;
      isAutoScrollingRef.current = true;
      clearTimeout(bubbleHideTimer.current);
      setBubble({ text: pick(TRAVEL_LINES), kind: "travel" });

      const onArrive = () => {
        isAutoScrollingRef.current = false;
        lastActivityRef.current = Date.now();
        setBubble({ text: pick(ARRIVE_LINES[order[nextIndex]] ?? []), kind: "arrive" });
        bubbleHideTimer.current = setTimeout(() => {
          setBubble((current) => (current?.kind === "arrive" ? null : current));
        }, 4500);
      };

      const lenis = lenisRef.current;
      if (lenis) {
        lenis.scrollTo(el, { duration: 1.3, onComplete: onArrive });
      } else {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        setTimeout(onArrive, 1200);
      }
    };

    const interval = setInterval(() => {
      if (!enabled || tourDoneRef.current || !hasScrolledRef.current || isAutoScrollingRef.current) return;
      if (Date.now() - lastActivityRef.current < IDLE_MS) return;
      advance();
    }, 1000);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheelOrTouch);
      window.removeEventListener("touchstart", onWheelOrTouch);
      window.removeEventListener("keydown", onKeyDown);
      clearInterval(interval);
      clearTimeout(bubbleHideTimer.current);
    };
  }, [enabled, prefersReducedMotion]);

  const toggle = () => {
    setEnabled((prev) => {
      const next = !prev;
      localStorage.setItem(STORAGE_KEY, String(next));
      if (next) {
        tourDoneRef.current = false;
        tourIndexRef.current = -1;
        tourOrderRef.current = null;
        lastActivityRef.current = Date.now();
      } else {
        setBubble(null);
      }
      return next;
    });
  };

  return (
    <div
      className={`fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-[60] flex flex-col items-end gap-2 transition-opacity duration-500 ${
        showGuide ? "opacity-100" : "opacity-0 invisible pointer-events-none"
      }`}
    >
      <AnimatePresence>
        {bubble && enabled && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="relative max-w-[200px] sm:max-w-[230px] rounded-2xl rounded-br-md bg-sec text-main px-4 py-3 text-xs sm:text-sm font-medium leading-snug shadow-xl pointer-events-none"
          >
            {bubble.text}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-end gap-2 pointer-events-auto">
        <motion.button
          type="button"
          onClick={toggle}
          aria-pressed={enabled}
          aria-label={enabled ? "Turn off the guide" : "Turn on the guide"}
          whileTap={{ scaleX: 1.22, scaleY: 0.78 }}
          transition={{ type: "spring", stiffness: 600, damping: 20 }}
          className={`flex items-center gap-1.5 rounded-full border px-3 py-2 text-[10px] font-black uppercase tracking-[0.12em] shadow-sm transition-colors ${
            enabled
              ? "bg-sec text-main border-sec"
              : "bg-main text-sec/60 border-sec/15 hover:border-sec/30"
          }`}
        >
          <Compass className="w-3.5 h-3.5" />
          <span className={`w-1.5 h-1.5 rounded-full ${enabled ? "bg-thr" : "bg-sec/30"}`} />
        </motion.button>

        <div className="w-14 h-14 sm:w-16 sm:h-16">
          <DavidCharacter className="w-full h-full" />
        </div>
      </div>
    </div>
  );
}
