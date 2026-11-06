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

// Mountain lines and birds in the corner of the closing band
export function CtaDecor() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <svg viewBox="0 0 1440 220" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 w-full h-[55%] text-[#f2cf63]" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M0 200C160 150 260 190 400 170C560 150 620 200 800 180C900 170 980 120 1090 90C1170 70 1230 110 1300 130C1360 146 1400 140 1440 120" strokeOpacity="0.45" />
        <path d="M760 220C880 190 980 150 1080 118C1160 94 1230 136 1310 156C1370 170 1410 165 1440 150" strokeOpacity="0.3" />
        <path d="M0 220C200 180 330 210 520 196C680 184 760 214 900 206" strokeOpacity="0.25" />
      </svg>
      <svg viewBox="0 0 80 40" className="prem-birds absolute right-[9%] top-[22%] w-14 sm:w-20 text-white/80" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <path d="M4 22C10 15 15 15 20 22C25 15 30 15 36 22" />
        <path d="M44 10C49 5 53 5 57 10C61 5 65 5 70 10" />
        <path d="M52 32C55 29 58 29 60 32C62 29 65 29 68 32" />
      </svg>
    </div>
  );
}
