import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Swatch, { seedOf } from "./Swatch";

interface ManifestRowProps {
  index: number;
  title: string;
  meta?: string;
  description?: string;
  href?: string;
  tagRight?: string;
  image?: string;
  children?: ReactNode;
  /** Use on a dark (bg-sec) section instead of the default light background */
  inverted?: boolean;
}

// One entry in a running list — a row, not a card. Used everywhere the old
// design reached for a grid of identical-radius cards: brands, builds,
// services, strategy notes.
export default function ManifestRow({ index, title, meta, description, href, tagRight, image, children, inverted = false }: ManifestRowProps) {
  const isExternal = href?.startsWith("http");

  const text30 = inverted ? "text-main/30" : "text-sec/30";
  const text35 = inverted ? "text-main/35" : "text-sec/35";
  const text50 = inverted ? "text-main/50" : "text-sec/50";
  const text65 = inverted ? "text-main/65" : "text-sec/65";
  const border10 = inverted ? "border-main/10" : "border-sec/10";

  const content = (
    <>
      <span className={`pt-1 font-display text-sm font-bold tabular-nums ${text30}`}>{String(index).padStart(2, "0")}</span>
      <div className="w-full aspect-square rounded-md overflow-hidden">
        {image ? (
          <img src={image} alt="" loading="lazy" className="w-full h-full object-cover" />
        ) : (
          <Swatch seed={seedOf(title)} className="w-full h-full" />
        )}
      </div>
      <div className="min-w-0">
        <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight leading-snug group-hover:text-thr transition-colors">
          {title}
        </h3>
        {meta && <p className={`mt-1 text-sm font-semibold ${text50}`}>{meta}</p>}
        {description && <p className={`mt-2 leading-relaxed max-w-xl hidden sm:block ${text65}`}>{description}</p>}
        {children}
      </div>
      <div className="flex items-start gap-3 pt-1">
        {tagRight && <span className={`text-xs font-bold whitespace-nowrap ${text35}`}>{tagRight}</span>}
        {href && (
          <ArrowUpRight className={`w-4 h-4 group-hover:text-thr group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 ${text30}`} />
        )}
      </div>
    </>
  );

  const className = `group grid grid-cols-[2.5rem_3.5rem_1fr_auto] sm:grid-cols-[3rem_4.5rem_1fr_auto] items-start gap-4 sm:gap-6 py-6 sm:py-7 border-b first:border-t ${border10}`;

  if (href && isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {content}
      </a>
    );
  }

  if (href) {
    return (
      <Link to={href} className={className}>
        {content}
      </Link>
    );
  }

  return <article className={className}>{content}</article>;
}
