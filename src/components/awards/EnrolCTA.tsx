import { useId } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

// Enrol banner with the full animation set (comet lights on the gold waves, rising sparks,
// glows, the admission form filling in). CurriculumCTA renders it on every page, and
// AnimatedDecor is the background of every other maroon closing band (through CtaDecor).

export function AnimatedDecor() {
  // Unique per banner, so two banners on one page never share (or break) each other's glow definitions
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const shine = `cta-shine-${uid}`, ribbon = `cta-ribbon-${uid}`, orb = `cta-orb-${uid}`;
  // Three smooth ribbons running the full width, each a pair of gentle S-curves
  const waves = [
    { d: "M0 150C220 90 470 95 720 140S1210 205 1440 120", o: 0.55, w: 1.6, delay: "0s" },
    { d: "M0 178C240 128 500 132 750 168S1230 222 1440 150", o: 0.38, w: 1.2, delay: "-3.6s" },
    { d: "M0 110C300 160 600 182 880 140S1290 62 1440 84", o: 0.3, w: 1, delay: "-7.2s" },
  ];
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Soft glows */}
      <span className="cta-glow absolute -left-24 -top-24 w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(242,207,99,0.22)_0%,transparent_65%)]" />
      <span className="cta-glow absolute -right-20 -bottom-28 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(242,207,99,0.18)_0%,transparent_65%)]" style={{ animationDelay: "-3s" }} />
      {/* Gold waves that sway, each with a light running along it */}
      <svg viewBox="0 0 1440 220" preserveAspectRatio="none" className="cta-sway absolute inset-x-0 bottom-0 w-full h-[55%] text-[#f2cf63]" fill="none" stroke="currentColor" strokeWidth="1">
        <defs>
          <filter id={shine} x="-20%" y="-300%" width="140%" height="700%">
            <feGaussianBlur stdDeviation="3.5" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <linearGradient id={ribbon} x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#f2cf63" stopOpacity="0" /><stop offset="0.18" stopColor="#f2cf63" /><stop offset="0.5" stopColor="#fff0a8" /><stop offset="0.82" stopColor="#f2cf63" /><stop offset="1" stopColor="#f2cf63" stopOpacity="0" /></linearGradient>
          <radialGradient id={orb}><stop offset="0" stopColor="#ffffff" /><stop offset="0.45" stopColor="#fff3b0" /><stop offset="1" stopColor="#fad000" /></radialGradient>
        </defs>
        {waves.map((w) => (
          <g key={w.d}>
            {/* Soft glow under the line, then the crisp line, both fading out at the edges */}
            <path d={w.d} stroke={`url(#${ribbon})`} strokeOpacity={w.o * 0.35} strokeWidth={w.w * 5} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            <path d={w.d} stroke={`url(#${ribbon})`} strokeOpacity={w.o} strokeWidth={w.w} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            {/* A glowing orb glides along the wave, eased, fading in and out, with fading sparkles trailing it */}
            {[0, 0.12, 0.24, 0.36, 0.5].map((lag, k) => (
              <circle
                key={lag}
                r={k === 0 ? 5 : 3.2 - k * 0.5}
                fill={k === 0 ? `url(#${orb})` : "#ffe680"}
                filter={k === 0 ? `url(#${shine})` : undefined}
                opacity="0"
              >
                <animateMotion
                  path={w.d}
                  dur="11s"
                  begin={`${parseFloat(w.delay) - lag}s`}
                  repeatCount="indefinite"
                  calcMode="spline"
                  keyPoints="0;1"
                  keyTimes="0;1"
                  keySplines="0.45 0.05 0.55 0.95"
                />
                <animate
                  attributeName="opacity"
                  dur="11s"
                  begin={`${parseFloat(w.delay) - lag}s`}
                  repeatCount="indefinite"
                  values={k === 0 ? "0;1;1;0" : `0;${0.85 - k * 0.15};${0.85 - k * 0.15};0`}
                  keyTimes="0;0.08;0.9;1"
                />
              </circle>
            ))}
          </g>
        ))}
      </svg>
      {/* Top right: a small gold rocket climbing gently, its flame flickering and puffing exhaust, with twinkles */}
      <svg viewBox="0 0 120 70" className="absolute right-1 top-1 w-12 sm:right-[3%] sm:top-[4%] sm:w-16 lg:right-[8%] lg:top-[16%] lg:w-28 h-auto overflow-visible" fill="none">
        <g className="cta-plane">
          <g transform="rotate(45 86 28)">
            {/* Exhaust puffs leaving the flame, along the rocket's own axis */}
            {[0, 0.4, 0.8].map((d) => (
              <circle key={d} className="cta-puff" cx="86" cy="58" r="3.2" fill="#f6dc8f" style={{ animationDelay: `${d}s` }} />
            ))}
            {/* Flame */}
            <path className="cta-flame" d="M80 46Q86 62 92 46Q86 52 80 46Z" fill="#fad000" />
            <path className="cta-flame" d="M83 46Q86 56 89 46Z" fill="#fff3b0" />
            {/* Fins */}
            <path d="M78 34L72 46L80 44Z" fill="#b3262c" />
            <path d="M94 34L100 46L92 44Z" fill="#b3262c" />
            {/* Body */}
            <path d="M86 4C96 14 96 34 92 46H80C76 34 76 14 86 4Z" fill="#fff3b0" stroke="#c9962c" strokeWidth="1.4" />
            <path d="M86 4C90 8 92 12 93 16H79C80 12 82 8 86 4Z" fill="#b3262c" />
            <circle cx="86" cy="25" r="4.5" fill="#14183a" stroke="#f2cf63" strokeWidth="1.6" />
          </g>
        </g>
        {[[18, 22, 0], [110, 52, 0.8], [46, 8, 1.6]].map(([x, y, d]) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <path className="why-star" style={{ animationDelay: `${d}s` }} d="M0-6Q0 0 6 0 0 0 0 6 0 0-6 0 0 0 0-6Z" fill="#fad000" />
          </g>
        ))}
      </svg>
      {/* Gold sparks rising */}
      {[8, 19, 31, 46, 58, 71, 84, 93].map((x, i) => (
        <span
          key={x}
          className="cta-spark absolute bottom-0 rounded-full bg-[#fad000] shadow-[0_0_8px_2px_rgba(250,208,0,0.6)]"
          style={{ left: `${x}%`, width: i % 3 ? 3 : 5, height: i % 3 ? 3 : 5, animationDelay: `${-i * 1.3}s`, animationDuration: `${7 + (i % 4)}s` }}
        />
      ))}
    </div>
  );
}

export default function EnrolCTA() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_12%_0%,#b3262c_0%,#98141a_42%,#7a0f14_100%)] text-white py-8 lg:py-12">
      <AnimatedDecor />
      {/* Wide screens: an admission form filling itself in on the left */}
      <svg viewBox="0 0 150 170" className="hidden xl:block pointer-events-none absolute left-[6%] top-1/2 -translate-y-1/2 w-36 h-auto drop-shadow-[0_18px_24px_rgba(0,0,0,0.35)]" aria-hidden="true">
        <g className="cta-paper">
          <rect x="18" y="12" width="104" height="134" rx="10" fill="#fffaf0" />
          <rect x="18" y="12" width="104" height="26" rx="10" fill="#f2cf63" />
          <rect x="18" y="28" width="104" height="10" fill="#f2cf63" />
          <text x="70" y="30" textAnchor="middle" fontSize="10" fontWeight="800" fill="#7a0f14" letterSpacing="0.6">ADMISSION</text>
          {[56, 76, 96].map((y, i) => (
            <g key={y}>
              <rect x="30" y={y - 6} width="10" height="10" rx="2" fill="none" stroke="#c9962c" strokeWidth="1.5" />
              <rect x="46" y={y - 3} width="64" height="4" rx="2" fill="#efe3c8" />
              <rect className={`cta-line cta-line-${i + 1}`} x="46" y={y - 3} width="64" height="4" rx="2" fill="#98141a" />
            </g>
          ))}
          <rect x="30" y="114" width="80" height="18" rx="9" fill="#98141a" />
          <text x="70" y="126" textAnchor="middle" fontSize="8" fontWeight="800" fill="#fff">SUBMIT</text>
        </g>
        <g className="cta-stamp">
          <circle cx="118" cy="138" r="18" fill="#fad000" stroke="#fff" strokeWidth="3" />
          <path d="M109 138L116 145 128 132" stroke="#7a0f14" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>

      <div className="relative site-container text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 ring-1 ring-white/25 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#f2cf63]">
          <span className="relative flex w-2 h-2">
            <span className="absolute inset-0 rounded-full bg-[#fad000] animate-ping opacity-75" />
            <span className="relative w-2 h-2 rounded-full bg-[#fad000]" />
          </span>
          Admissions Open 2026 - 2027
        </span>
        <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-4 font-bold uppercase tracking-wide">
          Enroll Your Child <span className="cta-shimmer bg-[linear-gradient(100deg,#f2cf63_0%,#f2cf63_40%,#fff8d6_50%,#f2cf63_60%,#f2cf63_100%)] bg-[length:250%_100%] bg-clip-text text-transparent">at ACHARIYA</span>
        </h2>
        <span className="mt-3 mx-auto flex items-center justify-center gap-2" aria-hidden="true">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#f2cf63]" />
          <span className="w-2 h-2 rotate-45 bg-[#f2cf63]" />
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#f2cf63]" />
        </span>
        <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base text-white/90 leading-relaxed">
          Experience the power of multiple intelligence based learning and give your child a foundation for lifelong success.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <Link href="/#find-campuses" className="group relative overflow-hidden inline-flex items-center gap-2 rounded-lg bg-gradient-to-b from-[#f6dc8f] to-[#c9962c] ring-1 ring-[#fff0b8]/60 text-[#14183a] font-bold text-sm px-7 py-3.5 shadow-[0_10px_22px_-8px_rgba(60,0,0,0.7)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_28px_-10px_rgba(60,0,0,0.8)]">
            <span className="ll-shine absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent" aria-hidden="true" />
            <span className="relative inline-flex items-center gap-2">Book a Campus Tour <ChevronRight size={16} className="cta-nudge" aria-hidden="true" /></span>
          </Link>
          <Link href="/contact" className="group inline-flex items-center gap-2 rounded-lg ring-1 ring-white/85 hover:bg-white hover:text-[#98141a] text-white font-bold text-sm px-7 py-3.5 transition-all hover:-translate-y-0.5">
            Enquire Now <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
