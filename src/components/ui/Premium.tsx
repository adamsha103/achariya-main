// Decorations drawn in code, so they stay sharp at any size

const MANDALA_PETALS = Array.from({ length: 16 }, (_, i) => i * 22.5);
const LOTUS_PETALS = [-64, -32, 0, 32, 64];

export function Mandala({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
      {MANDALA_PETALS.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 100 100)`}>
          <path d="M100 100C84 74 86 36 100 8C114 36 116 74 100 100Z" />
          <path d="M100 76C94 62 95 46 100 34C105 46 106 62 100 76Z" />
          <circle cx="100" cy="4" r="2" />
        </g>
      ))}
      <circle cx="100" cy="100" r="22" />
      <circle cx="100" cy="100" r="14" />
    </svg>
  );
}

export function Lotus({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 40" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
      {LOTUS_PETALS.map((deg) => (
        <path key={deg} d="M32 38C22 28 22 14 32 2C42 14 42 28 32 38Z" transform={`rotate(${deg} 32 38)`} />
      ))}
    </svg>
  );
}

// Gold rule with a lotus in the middle
export function LotusRule({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 text-[#c9962c] ${className}`} aria-hidden="true">
      <span className="h-px w-14 sm:w-24 bg-gradient-to-r from-transparent to-[#c9962c]" />
      <Lotus className="w-11 h-7" />
      <span className="h-px w-14 sm:w-24 bg-gradient-to-l from-transparent to-[#c9962c]" />
    </div>
  );
}

// Background of the maroon closing bands: the same animated gold waves, rocket and sparks as the enrol banner
export function CtaDecor() {
  return <AnimatedDecor />;
}import { AnimatedDecor } from "@/components/awards/EnrolCTA";

