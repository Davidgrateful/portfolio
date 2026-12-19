import { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

interface ControlPanelProps {
  dark?: boolean;
  /** Position in a staggered group — panels power on in sequence from the hub outward. */
  index?: number;
  className?: string;
  children: ReactNode;
}

/** A glass instrument-panel card — the base readout unit of the Control Deck concept. */
export default function ControlPanel({ dark = false, index = 0, className = "", children }: ControlPanelProps) {
  const prefersReducedMotion = useReducedMotion();
  return (
    <motion.div
      className={`group rounded-xl backdrop-blur-sm border transition-colors duration-200 ${
        dark ? "bg-main/[0.06] border-main/15 text-main hover:border-thr" : "bg-sec/[0.03] border-sec/15 text-sec hover:border-thr"
      } ${className}`}
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
      transition={{ type: "spring", stiffness: 260, damping: 20, delay: prefersReducedMotion ? 0 : index * 0.09 }}
    >
      {children}
    </motion.div>
  );
}

/** Four corner brackets around an image, like a viewfinder readout. */
export function Viewfinder({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  const stroke = dark ? "border-thr" : "border-sec";
  const corner = `absolute w-4 h-4 ${stroke}`;
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-2 ${className}`}>
      <span className={`${corner} top-0 left-0 border-t-2 border-l-2`} />
      <span className={`${corner} top-0 right-0 border-t-2 border-r-2`} />
      <span className={`${corner} bottom-0 left-0 border-b-2 border-l-2`} />
      <span className={`${corner} bottom-0 right-0 border-b-2 border-r-2`} />
    </div>
  );
}
