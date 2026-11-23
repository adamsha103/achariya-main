import type { ReactNode } from "react";

// Animated gold line drawings placed in the empty space at the sides of a section
const STAGE_ART: Record<string, ReactNode> = {
  football: (
    <>
      <circle cx="32" cy="32" r="26" />
      <path d="M32 20L42 27L38 39H26L22 27Z" fill="currentColor" fillOpacity="0.35" />
      <path d="M32 20V8M42 27L55 22M38 39L46 52M26 39L18 52M22 27L9 22" />
    </>
  ),
  basketball: (
    <>
      <circle cx="32" cy="32" r="26" />
      <path d="M6 32H58M32 6V58" />
      <path d="M14 13C22 22 22 42 14 51M50 13C42 22 42 42 50 51" />
    </>
  ),
  hockey: (
    <>
      <path d="M44 6L22 48C20 53 16 56 10 56H6" strokeWidth="4" />
      <path d="M6 56V50H12" />
      <circle cx="46" cy="52" r="5" fill="currentColor" fillOpacity="0.4" />
    </>
  ),
  trophy: (
    <>
      <path d="M20 8H44V22C44 30 38 36 32 36C26 36 20 30 20 22Z" fill="currentColor" fillOpacity="0.3" />
      <path d="M20 12H10C10 22 14 26 20 26M44 12H54C54 22 50 26 44 26" />
      <path d="M32 36V46M22 56H42L40 46H24Z" />
    </>
  ),
  masks: (
    <>
      <path d="M6 10C14 6 24 6 32 10V28C32 38 24 44 19 44C14 44 6 38 6 28Z" fill="currentColor" fillOpacity="0.25" />
      <path d="M12 22H16M22 22H26M13 32C16 35 22 35 25 32" />
      <path d="M32 18C40 14 50 14 58 18V36C58 46 50 52 45 52C40 52 32 46 32 36" />
      <path d="M38 30H42M48 30H52M39 42C42 39 48 39 51 42" />
    </>
  ),
  mic: (
    <>
      <rect x="24" y="6" width="16" height="28" rx="8" fill="currentColor" fillOpacity="0.3" />
      <path d="M16 28C16 37 23 44 32 44C41 44 48 37 48 28M32 44V56M22 58H42" />
    </>
  ),
  star: <path d="M32 6L39 24H58L43 36L49 56L32 44L15 56L21 36L6 24H25Z" fill="currentColor" fillOpacity="0.3" />,
  notes: (
    <>
      <path d="M24 46V12L52 6V40" />
      <ellipse cx="18" cy="46" rx="7" ry="5" fill="currentColor" />
      <ellipse cx="46" cy="40" rx="7" ry="5" fill="currentColor" />
      <path d="M24 20L52 14" />
    </>
  ),
  cap: (
    <>
      <path d="M4 24L32 12L60 24L32 36Z" fill="currentColor" fillOpacity="0.3" />
      <path d="M16 30V42C16 46 24 50 32 50C40 50 48 46 48 42V30M56 26V42" />
      <circle cx="56" cy="44" r="2.5" fill="currentColor" />
    </>
  ),
  book: (
    <>
      <path d="M32 16C26 11 16 10 6 12V52C16 50 26 51 32 56Z" fill="currentColor" fillOpacity="0.25" />
      <path d="M32 16C38 11 48 10 58 12V52C48 50 38 51 32 56Z" />
      <path d="M32 16V56M12 22H24M12 30H24M40 22H52M40 30H52" />
    </>
  ),
  pencil: (
    <>
      <path d="M44 8L56 20L22 54L8 58L12 44Z" fill="currentColor" fillOpacity="0.25" />
      <path d="M38 14L50 26M12 44L22 54" />
    </>
  ),
  abacus: (
    <>
      <rect x="8" y="8" width="48" height="48" rx="4" />
      <path d="M8 22H56M8 34H56M8 46H56" />
      {[[18, 22], [26, 22], [42, 22], [22, 34], [34, 34], [46, 34], [16, 46], [38, 46]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" fill="currentColor" />)}
    </>
  ),
  bus: (
    <>
      <rect x="6" y="14" width="52" height="30" rx="5" fill="currentColor" fillOpacity="0.3" />
      <path d="M10 22H54M10 30H54M24 22V30M40 22V30M6 38H58" />
      <circle cx="18" cy="48" r="5" fill="#14183a" />
      <circle cx="46" cy="48" r="5" fill="#14183a" />
    </>
  ),
  wheel: (
    <>
      <circle cx="32" cy="32" r="24" />
      <circle cx="32" cy="32" r="6" fill="currentColor" fillOpacity="0.4" />
      <path d="M8 30C16 26 48 26 56 30M32 38V56" strokeWidth="3" />
    </>
  ),
  lights: (
    <>
      <rect x="22" y="6" width="20" height="46" rx="6" fill="currentColor" fillOpacity="0.15" />
      <circle cx="32" cy="16" r="5" fill="#d23a40" />
      <circle cx="32" cy="29" r="5" fill="currentColor" />
      <circle cx="32" cy="42" r="5" fill="#3fae49" />
      <path d="M32 52V60" />
    </>
  ),
  shield: (
    <>
      <path d="M32 6L52 14V30C52 44 42 54 32 58C22 54 12 44 12 30V14Z" fill="currentColor" fillOpacity="0.25" />
      <path d="M23 32L30 39L42 25" strokeWidth="3" />
    </>
  ),
  aid: (
    <>
      <rect x="8" y="16" width="48" height="36" rx="6" fill="currentColor" fillOpacity="0.2" />
      <path d="M24 16V10H40V16M32 26V42M24 34H40" strokeWidth="3" />
    </>
  ),
  diya: (
    <>
      <path d="M8 40C14 52 50 52 56 40Z" fill="currentColor" fillOpacity="0.3" />
      <path d="M32 38C26 32 28 22 32 14C36 22 38 32 32 38Z" fill="currentColor" fillOpacity="0.6" />
      <path d="M22 54H42" />
    </>
  ),
  lotus: (
    <>
      <path d="M32 50C26 42 26 26 32 14C38 26 38 42 32 50Z" fill="currentColor" fillOpacity="0.3" />
      <path d="M32 50C22 46 14 36 14 24C24 28 30 38 32 50ZM32 50C42 46 50 36 50 24C40 28 34 38 32 50ZM32 50C20 52 10 46 6 38C16 36 26 42 32 50ZM32 50C44 52 54 46 58 38C48 36 38 42 32 50Z" />
    </>
  ),
  blocks: (
    <>
      <rect x="8" y="34" width="22" height="22" rx="3" fill="currentColor" fillOpacity="0.3" />
      <rect x="34" y="34" width="22" height="22" rx="3" />
      <rect x="21" y="10" width="22" height="22" rx="3" fill="currentColor" fillOpacity="0.15" />
      <path d="M28 21H36M19 45H19.5M45 41V49" strokeWidth="3" />
    </>
  ),
  laptop: (
    <>
      <rect x="12" y="12" width="40" height="28" rx="3" fill="currentColor" fillOpacity="0.2" />
      <path d="M4 48H60L56 54H8Z" />
      <path d="M22 26L28 30L22 34M32 34H40" />
    </>
  ),
  chip: (
    <>
      <rect x="18" y="18" width="28" height="28" rx="4" fill="currentColor" fillOpacity="0.3" />
      <path d="M24 10V18M32 10V18M40 10V18M24 46V54M32 46V54M40 46V54M10 24H18M10 32H18M10 40H18M46 24H54M46 32H54M46 40H54" />
      <rect x="26" y="26" width="12" height="12" rx="2" />
    </>
  ),
  robot: (
    <>
      <rect x="14" y="20" width="36" height="28" rx="6" fill="currentColor" fillOpacity="0.25" />
      <circle cx="25" cy="32" r="4" fill="currentColor" />
      <circle cx="39" cy="32" r="4" fill="currentColor" />
      <path d="M26 41H38M32 20V12M8 30V38M56 30V38M24 48V56M40 48V56" />
      <circle cx="32" cy="9" r="3" />
    </>
  ),
  school: (
    <>
      <path d="M8 56V28L32 12L56 28V56Z" fill="currentColor" fillOpacity="0.2" />
      <path d="M4 30L32 10L60 30M26 56V42H38V56M14 34H20V40H14ZM44 34H50V40H44ZM32 22V28M32 4V12M32 4H40V8H32" />
    </>
  ),
  pin: (
    <>
      <path d="M32 58C32 58 14 38 14 26C14 16 22 8 32 8C42 8 50 16 50 26C50 38 32 58 32 58Z" fill="currentColor" fillOpacity="0.3" />
      <circle cx="32" cy="26" r="7" />
    </>
  ),
  tree: (
    <>
      <path d="M32 6C20 6 12 16 16 26C8 30 10 44 22 44C26 48 38 48 42 44C54 44 56 30 48 26C52 16 44 6 32 6Z" fill="currentColor" fillOpacity="0.25" />
      <path d="M32 58V30M32 40L24 34M32 36L40 30M22 58H42" />
    </>
  ),
  compass: (
    <>
      <circle cx="32" cy="32" r="26" />
      <path d="M32 14L38 32L32 50L26 32Z" fill="currentColor" fillOpacity="0.4" />
      <path d="M32 6V10M32 54V58M6 32H10M54 32H58" />
    </>
  ),
  bulb: (
    <>
      <path d="M32 6C21 6 14 14 14 24C14 32 19 36 22 41V46H42V41C45 36 50 32 50 24C50 14 43 6 32 6Z" fill="currentColor" fillOpacity="0.3" />
      <path d="M24 52H40M27 58H37M28 30L32 36L36 30" />
    </>
  ),
  question: (
    <>
      <circle cx="32" cy="32" r="26" fill="currentColor" fillOpacity="0.15" />
      <path d="M24 24C24 18 28 15 32 15C37 15 40 18 40 23C40 30 32 30 32 38" strokeWidth="3.5" />
      <circle cx="32" cy="47" r="2.5" fill="currentColor" />
    </>
  ),
  puzzle: <path d="M10 22H22C20 14 30 12 30 20V22H42V34C50 32 52 42 44 42H42V54H30C32 46 22 44 22 52V54H10Z" fill="currentColor" fillOpacity="0.3" />,
  thought: (
    <>
      <path d="M18 34C10 34 8 24 15 21C14 12 25 8 30 13C34 6 46 8 46 16C55 16 57 28 49 31C50 38 40 41 36 36C32 41 22 40 18 34Z" fill="currentColor" fillOpacity="0.2" />
      <circle cx="16" cy="46" r="4" fill="currentColor" fillOpacity="0.5" />
      <circle cx="9" cy="56" r="2.5" fill="currentColor" />
    </>
  ),
  brain: (
    <>
      <path d="M30 10C22 8 16 14 18 20C10 22 10 34 16 36C14 44 22 50 30 46Z" fill="currentColor" fillOpacity="0.25" />
      <path d="M34 10C42 8 48 14 46 20C54 22 54 34 48 36C50 44 42 50 34 46Z" fill="currentColor" fillOpacity="0.25" />
      <path d="M32 10V54M22 26H28M36 30H42" />
    </>
  ),
  gear: (
    <>
      <circle cx="32" cy="32" r="9" fill="currentColor" fillOpacity="0.3" />
      <path d="M32 6V14M32 50V58M6 32H14M50 32H58M13.6 13.6L19.3 19.3M44.7 44.7L50.4 50.4M13.6 50.4L19.3 44.7M44.7 19.3L50.4 13.6" strokeWidth="4" />
      <circle cx="32" cy="32" r="18" />
    </>
  ),
  checklist: (
    <>
      <rect x="12" y="8" width="40" height="50" rx="5" fill="currentColor" fillOpacity="0.15" />
      <path d="M20 22L24 26L31 18M20 36L24 40L31 32M36 22H44M36 36H44M20 50H44" />
    </>
  ),
  badge: (
    <>
      <circle cx="32" cy="24" r="16" fill="currentColor" fillOpacity="0.25" />
      <path d="M25 24L30 29L39 19M22 37L16 58L26 52L32 60L36 40M42 37L48 58L38 52" />
    </>
  ),
  curtain: (
    <>
      <path d="M6 8H58" strokeWidth="4" />
      <path d="M8 10C10 26 16 40 26 56H8Z" fill="currentColor" fillOpacity="0.3" />
      <path d="M56 10C54 26 48 40 38 56H56Z" fill="currentColor" fillOpacity="0.3" />
      <path d="M28 48H36L32 40Z" fill="currentColor" />
    </>
  ),
};

// Moving backdrop for the middle of a cream section: gold light drifting from side to side, ribbons of gold dashes
// flowing across, and gold dust rising. It sits behind the content. `id` must be unique on the page.
const DUST: [number, number][] = [[22, 16], [36, 34], [64, 12], [78, 30], [28, 56], [50, 46], [72, 60], [40, 78], [60, 84], [84, 74], [16, 88], [54, 22]];

// lines={false} leaves out the flowing ribbons and keeps only the light and the dust
export function FlowArt({ id, lines = true, className = "" }: { id: string; lines?: boolean; className?: string }) {
  return (
    <span className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <span className="sa-orb absolute left-1/2 top-[14%] -ml-56 w-[28rem] h-[28rem] rounded-full bg-[radial-gradient(circle,rgba(240,191,60,0.26)_0%,transparent_65%)] blur-2xl" />
      <span className="sa-orb absolute left-1/2 top-[58%] -ml-56 w-[28rem] h-[28rem] rounded-full bg-[radial-gradient(circle,rgba(179,38,44,0.12)_0%,transparent_65%)] blur-2xl" style={{ animationDelay: "-8s", animationDirection: "alternate-reverse" }} />
      {lines && <svg viewBox="0 0 1440 900" preserveAspectRatio="none" className="absolute inset-0 w-full h-full" fill="none">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#e8b531" stopOpacity="0" /><stop offset="0.3" stopColor="#d9a21b" /><stop offset="0.7" stopColor="#f0cf7a" /><stop offset="1" stopColor="#e8b531" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[150, 450, 750].map((y, i) => (
          <path key={y} className="sa-flow" style={{ animationDirection: i % 2 ? "reverse" : "normal", animationDuration: `${3 + i}s` }} d={`M0 ${y}C240 ${y - 70} 480 ${y + 70} 720 ${y}S1200 ${y - 70} 1440 ${y}`} stroke={`url(#${id})`} strokeWidth="2" strokeOpacity="0.6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>}
      {DUST.map(([x, y], i) => (
        <span key={`${x}-${y}`} className="sa-dust absolute rounded-full bg-[#e8b531] shadow-[0_0_8px_2px_rgba(232,181,49,0.6)]" style={{ left: `${x}%`, top: `${y}%`, width: i % 3 ? 4 : 6, height: i % 3 ? 4 : 6, animationDelay: `${-i * 0.9}s`, animationDuration: `${6 + (i % 4)}s` }} />
      ))}
    </span>
  );
}

// Light gold reads on dark or red backgrounds; deep gold stays visible on cream ones
const ART_TONES = {
  light: "text-[#f6c945] drop-shadow-[0_0_10px_rgba(246,201,69,0.45)]",
  deep: "text-[#b07d12] drop-shadow-[0_3px_8px_rgba(150,100,10,0.35)]",
} as const;

export function StageArt({ kind, className, delay, tone = "light" }: { kind: string; className: string; delay: string; tone?: keyof typeof ART_TONES | "medal" }) {
  // Medal: the icon in maroon on an ivory disc with a gold rim, a glow and a slow pulsing ring, so it stands out on cream
  if (tone === "medal") {
    return (
      <span style={{ animationDelay: delay }} className={`hidden xl:block pointer-events-none absolute ${className}`} aria-hidden="true">
        <span className="absolute inset-0 rounded-full bg-[#e8b531]/45 animate-ping [animation-duration:3s]" style={{ animationDelay: delay }} />
        <span className="relative block w-full h-full rounded-full overflow-hidden shadow-[0_10px_22px_-8px_rgba(120,60,0,0.55),0_0_18px_rgba(240,191,60,0.5)]">
          {/* Gold rim with a highlight that travels round it */}
          <span className="sa-rim absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#b57f12,#fff6c8,#e8b531,#8f6c22,#fff0a8,#e8b531,#b57f12)]" style={{ animationDelay: delay }} />
          <span className="absolute inset-[2.5px] flex items-center justify-center overflow-hidden rounded-full bg-[radial-gradient(circle_at_30%_25%,#ffffff_0%,#fff6dd_60%,#f7e3b0_100%)] text-[#98141a]">
            {/* The icon draws itself, rests, then draws again, while it gently breathes */}
            <svg viewBox="0 0 64 64" className="sa-icon w-[58%] h-[58%]" style={{ animationDelay: delay }} fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
              {STAGE_ART[kind]}
            </svg>
            {/* Light sweeping across the disc */}
            <span className="sa-shine absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/80 to-transparent" style={{ animationDelay: delay }} />
          </span>
        </span>
        {/* A spark circling the medal */}
        <span className="sa-orbit absolute -inset-1.5" style={{ animationDelay: delay }}>
          <span className="absolute left-1/2 top-0 -ml-[3px] w-1.5 h-1.5 rounded-full bg-[#f0bf3c] shadow-[0_0_8px_3px_rgba(240,191,60,0.75)]" />
        </span>
      </span>
    );
  }
  return (
    <span style={{ animationDelay: delay }} className={`hidden xl:block pointer-events-none absolute ${ART_TONES[tone]} ${className}`} aria-hidden="true">
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        {STAGE_ART[kind]}
      </svg>
    </span>
  );
}
