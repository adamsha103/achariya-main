import { Sparkle } from "lucide-react";

const WAVES = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(
  (i) => `M0 ${30 + i * 15}C110 ${50 + i * 13} 220 ${135 + i * 2} 400 ${100 + i * 7}`
);
// x and y are percentages of the side zone, mirrored on the right.
const SPARKS = [
  { x: 6, size: 4, delay: 0, duration: 7 },
  { x: 18, size: 3, delay: -3, duration: 9 },
  { x: 31, size: 5, delay: -5.5, duration: 8 },
  { x: 44, size: 3, delay: -1.5, duration: 10 },
  { x: 57, size: 4, delay: -7, duration: 7.5 },
  { x: 70, size: 3, delay: -4, duration: 9.5 },
  { x: 84, size: 4, delay: -2.5, duration: 8.5 },
];
const STARS = [
  { x: 24, y: 20, size: 20, delay: 0 },
  { x: 62, y: 42, size: 14, delay: 1.1 },
  { x: 82, y: 14, size: 16, delay: 2.2 },
  { x: 38, y: 62, size: 12, delay: 0.6 },
];

// Rising sparks and twinkling stars; fills its positioned parent.
export function SideSparks({ rise = 300, pace = 1, stars = true }: { rise?: number; pace?: number; stars?: boolean }) {
  return (
    <>
      {SPARKS.map((s) => (
        <span
          key={s.x}
          className="growth-spark absolute bottom-0 rounded-full bg-[#fad000] shadow-[0_0_8px_2px_rgba(250,208,0,0.65)]"
          style={{ left: `${s.x}%`, width: s.size, height: s.size, animationDelay: `${s.delay * pace}s`, animationDuration: `${s.duration * pace}s`, ["--spark-rise" as string]: `-${rise}px` }}
        />
      ))}
      {stars && STARS.map((s) => (
        <Sparkle
          key={s.x}
          size={s.size}
          className="growth-star absolute hidden min-[1600px]:block fill-[#f0cf7a] text-[#f0cf7a]"
          style={{ left: `${s.x}%`, top: `${s.y}%`, animationDelay: `${s.delay}s` }}
        />
      ))}
    </>
  );
}

// Decoration for both sides of a dark band: glow, rising sparks, twinkling stars, and swaying
// gold waves with light running towards the centre. The band must be relative and overflow-hidden.
export default function SideAnimation({
  className,
  zoneClassName = "w-full",
  sparkRise = 300,
  sparkPace = 1,
  tall = false,
}: {
  className: string;
  zoneClassName?: string;
  sparkRise?: number;
  sparkPace?: number;
  // For tall sections: gold waves at the top as well as the bottom, and a second glow higher up
  tall?: boolean;
}) {
  const waves = (top: boolean) => (
    <svg
      className={`absolute left-0 w-full h-32 lg:h-40 overflow-visible [mask-image:linear-gradient(90deg,#000_35%,transparent_95%)] ${top ? "top-0 -scale-y-100" : "bottom-0"}`}
      viewBox="0 0 400 160"
      preserveAspectRatio="none"
      fill="none"
    >
      {WAVES.map((d, i) => (
        <g key={d} className="growth-wave" style={{ animationDelay: `${i * -0.45 + (top ? -1.5 : 0)}s` }}>
          <path d={d} stroke="#d4a437" strokeOpacity={0.75 - i * 0.05} strokeWidth="0.9" vectorEffect="non-scaling-stroke" />
          {i % 2 === 0 && (
            <path d={d} pathLength={100} className="growth-light" stroke="#fff0a8" strokeOpacity="0.85" strokeWidth="1.2" strokeLinecap="round" style={{ animationDelay: `${i * -0.9 + (top ? -2 : 0)}s` }} />
          )}
        </g>
      ))}
    </svg>
  );
  return (
    <>
      {[false, true].map((flip) => (
        <div key={String(flip)} className={`pointer-events-none absolute inset-y-0 ${className} ${flip ? "right-0 -scale-x-100" : "left-0"}`} aria-hidden="true">
          <span className="growth-glow absolute -left-24 bottom-[-30%] w-[70%] aspect-square rounded-full bg-[radial-gradient(circle,rgba(227,182,74,0.3)_0%,transparent_68%)]" />
          <div className={`absolute inset-y-0 left-0 overflow-hidden ${zoneClassName}`}>
            <SideSparks rise={sparkRise} pace={sparkPace} />
          </div>
          {waves(false)}
          {tall && waves(true)}
          {tall && <span className="growth-glow absolute -left-24 top-[30%] w-[70%] aspect-square rounded-full bg-[radial-gradient(circle,rgba(227,182,74,0.22)_0%,transparent_68%)]" style={{ animationDelay: "-3s" }} />}
        </div>
      ))}
    </>
  );
}
