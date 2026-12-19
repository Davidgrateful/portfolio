// A small deterministic pattern tile, standing in for a real thumbnail where
// no image exists yet. Same seed always produces the same tile.
const TONES = [
  { bg: "bg-sky", ink: "#3d7bf0" },
  { bg: "bg-butter", ink: "#16161a" },
  { bg: "bg-blush", ink: "#e5432a" },
  { bg: "bg-sage", ink: "#16161a" },
  { bg: "bg-lilac", ink: "#3d7bf0" },
];

export function seedOf(text: string) {
  let h = 0;
  for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) >>> 0;
  return h;
}

function patternFor(kind: number, ink: string) {
  const c = `${ink}33`;
  switch (kind) {
    case 0:
      return { backgroundImage: `radial-gradient(${c} 1.6px, transparent 1.6px)`, backgroundSize: "14px 14px" };
    case 1:
      return { backgroundImage: `repeating-linear-gradient(135deg, ${c} 0 2px, transparent 2px 12px)` };
    case 2:
      return {
        backgroundImage: `linear-gradient(${c} 1px, transparent 1px), linear-gradient(90deg, ${c} 1px, transparent 1px)`,
        backgroundSize: "18px 18px",
      };
    default:
      return { backgroundImage: `repeating-radial-gradient(circle at 85% 15%, ${c} 0 2px, transparent 2px 16px)` };
  }
}

export default function Swatch({ seed, className = "" }: { seed: number; className?: string }) {
  const tone = TONES[seed % TONES.length];
  const pattern = patternFor(Math.floor(seed / 7) % 4, tone.ink);
  return (
    <div className={`relative overflow-hidden ${tone.bg} ${className}`}>
      <div className="absolute inset-0" style={pattern} />
    </div>
  );
}
