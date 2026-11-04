import { useId } from "react";
import {
  BookOpen,
  BrushCleaning,
  Flower2,
  Gem,
  GraduationCap,
  HeartHandshake,
  ScrollText,
  Star,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

// Glossy gold award emblems, drawn in code so they stay sharp at any size.
// Each award has its own badge shape and a symbol that matches what it honours.

type Shape = "coin" | "rosette" | "shield" | "hexagon" | "starBadge" | "hanging" | "plaque" | "trophy" | "sunburst";

const EMBLEMS = {
  holistic: { shape: "coin", glyph: Flower2 }, // the whole child: a lotus
  trendsetter: { shape: "rosette", glyph: TrendingUp }, // setting new directions
  eduIcon: { shape: "shield", glyph: GraduationCap }, // education
  swachh: { shape: "hexagon", glyph: BrushCleaning }, // Swachh means clean
  ratna: { shape: "starBadge", glyph: Gem }, // Ratna means gem
  sadbhavana: { shape: "hanging", glyph: HeartHandshake }, // Sadbhavana means goodwill
  educator: { shape: "plaque", glyph: BookOpen }, // teaching and learning
  youth: { shape: "trophy", glyph: Star }, // a rising star in academics and leadership
  alumnus: { shape: "sunburst", glyph: ScrollText }, // a graduate's diploma
} satisfies Record<string, { shape: Shape; glyph: LucideIcon }>;

export type EmblemType = keyof typeof EMBLEMS;

// Points alternating between two radii, for star and sunburst edges
function ringPoints(count: number, outer: number, inner: number) {
  return Array.from({ length: count * 2 }, (_, i) => {
    const r = i % 2 ? inner : outer;
    const a = (i * Math.PI) / count - Math.PI / 2;
    return `${(32 + r * Math.cos(a)).toFixed(2)},${(32 + r * Math.sin(a)).toFixed(2)}`;
  }).join(" ");
}

// Where the symbol sits in each shape's 64x64 box
const GLYPH_BOX: Record<Shape, { cx: number; cy: number; size: number }> = {
  coin: { cx: 32, cy: 32, size: 30 },
  rosette: { cx: 32, cy: 25, size: 19 },
  shield: { cx: 32, cy: 29, size: 26 },
  hexagon: { cx: 32, cy: 32, size: 26 },
  starBadge: { cx: 32, cy: 32, size: 22 },
  hanging: { cx: 32, cy: 41, size: 23 },
  plaque: { cx: 32, cy: 25, size: 26 },
  trophy: { cx: 32, cy: 21, size: 20 },
  sunburst: { cx: 32, cy: 32, size: 25 },
};

export default function AwardEmblem({ type }: { type: EmblemType }) {
  const id = useId();
  const { shape, glyph: Glyph } = EMBLEMS[type];
  const box = GLYPH_BOX[shape];
  const gold = `url(#${id}-gold)`;
  const shine = `url(#${id}-shine)`;
  const edge = { stroke: "#b97b0a", strokeWidth: 1 };

  return (
    <svg viewBox="0 0 64 64" className="w-14 h-14 sm:w-16 sm:h-16 shrink-0 drop-shadow-[0_6px_8px_rgba(150,95,0,0.4)]" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff0a8" />
          <stop offset="40%" stopColor="#f4c430" />
          <stop offset="75%" stopColor="#d9940f" />
          <stop offset="100%" stopColor="#a86a05" />
        </linearGradient>
        <radialGradient id={`${id}-shine`} cx="35%" cy="28%" r="80%">
          <stop offset="0%" stopColor="#fff8d2" />
          <stop offset="55%" stopColor="#f7d463" />
          <stop offset="100%" stopColor="#d9a21c" />
        </radialGradient>
      </defs>

      {shape === "coin" && (
        <>
          <circle cx="32" cy="32" r="30" fill={gold} />
          <circle cx="32" cy="32" r="24.5" fill={shine} {...edge} />
        </>
      )}
      {shape === "rosette" && (
        <>
          <path d="M21 36L12 60l9-3 5 7 8-22z" fill="#b3262c" />
          <path d="M43 36l9 24-9-3-5 7-8-22z" fill="#7a0f14" />
          <g fill={gold}>
            {Array.from({ length: 12 }, (_, i) => (
              <circle key={i} cx="32" cy="8" r="5" transform={`rotate(${i * 30} 32 25)`} />
            ))}
            <circle cx="32" cy="25" r="17" />
          </g>
          <circle cx="32" cy="25" r="14.5" fill={shine} {...edge} />
        </>
      )}
      {shape === "shield" && (
        <>
          <path d="M32 2l26 8v20c0 16-11 26-26 32C17 56 6 46 6 30V10z" fill={gold} />
          <path d="M32 8l20 6v16c0 12-8 20-20 25-12-5-20-13-20-25V14z" fill={shine} {...edge} />
        </>
      )}
      {shape === "hexagon" && (
        <>
          <polygon points="32,1 59,16.5 59,47.5 32,63 5,47.5 5,16.5" fill={gold} />
          <polygon points="32,7 54,19.5 54,44.5 32,57 10,44.5 10,19.5" fill={shine} {...edge} />
        </>
      )}
      {shape === "starBadge" && (
        <>
          <polygon points={ringPoints(8, 32, 24)} fill={gold} />
          <circle cx="32" cy="32" r="19" fill={shine} {...edge} />
        </>
      )}
      {shape === "hanging" && (
        <>
          <path d="M17 1h13l7 24H26z" fill="#b3262c" />
          <path d="M47 1H34l-7 24h11z" fill="#7a0f14" />
          <circle cx="32" cy="41" r="22" fill={gold} />
          <circle cx="32" cy="41" r="17.5" fill={shine} {...edge} />
        </>
      )}
      {shape === "plaque" && (
        <>
          <rect x="9" y="3" width="46" height="44" rx="9" fill={gold} />
          <rect x="14" y="8" width="36" height="34" rx="6" fill={shine} {...edge} />
          <path d="M26 47h12v7H26z" fill="#c98a10" />
          <path d="M16 54h32l2 8H14z" fill={gold} {...edge} strokeLinejoin="round" />
        </>
      )}
      {shape === "trophy" && (
        <>
          <path d="M17 9H6c0 13 5 20 14 22M47 9h11c0 13-5 20-14 22" stroke="#d9940f" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M15 4h34v15c0 13-7 21-17 21S15 32 15 19z" fill={gold} stroke="#a86a05" strokeWidth="1" />
          <path d="M28.5 39h7v11h-7z" fill="#d9940f" />
          <path d="M21 50h22l3 9H18z" fill={gold} stroke="#a86a05" strokeWidth="1" strokeLinejoin="round" />
        </>
      )}
      {shape === "sunburst" && (
        <>
          <polygon points={ringPoints(20, 32, 27)} fill={gold} />
          <circle cx="32" cy="32" r="23" fill={shine} {...edge} />
        </>
      )}

      <Glyph
        x={box.cx - box.size / 2}
        y={box.cy - box.size / 2}
        size={box.size}
        strokeWidth={2}
        color={shape === "trophy" ? "#fff8d2" : "#7f4f00"}
        fill={shape === "trophy" ? "#fff8d2" : "none"}
      />
    </svg>
  );
}
