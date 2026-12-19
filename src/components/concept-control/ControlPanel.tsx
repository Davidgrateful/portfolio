import { ReactNode } from "react";

interface ControlPanelProps {
  dark?: boolean;
  className?: string;
  children: ReactNode;
}

/** A glass instrument-panel card — the base readout unit of the Control Deck concept. */
export default function ControlPanel({ dark = false, className = "", children }: ControlPanelProps) {
  return (
    <div
      className={`rounded-xl backdrop-blur-sm ${
        dark ? "bg-main/[0.06] border border-main/15 text-main" : "bg-sec/[0.03] border border-sec/15 text-sec"
      } ${className}`}
    >
      {children}
    </div>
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
