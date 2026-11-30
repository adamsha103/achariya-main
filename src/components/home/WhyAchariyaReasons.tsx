import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { Trophy, Brain, School, Flower2, BarChart3, ShieldCheck, ArrowRight, GraduationCap } from "lucide-react";
import { pageSerif } from "@/components/about/PageHero";
import { FlowArt, StageArt } from "@/components/beyond-academics/StageArt";

// Scroll-in entrance for a card in a row of `cols`: the first swings in from the left, the last from the right,
// the ones between rise from below (see .he-enter in globals.css; ScrollEnter on the page starts each one in view)
const enter = (i: number, cols: number) => `he-enter ${i % cols === 0 ? "he-enter-0" : i % cols === cols - 1 ? "he-enter-2" : "he-enter-1"}`;
const enterDelay = (i: number, cols: number) => ({ animationDelay: `${(i % cols) * 0.12}s` });

const REASONS = [
  {
    icon: Trophy,
    band: "from-[#c8353a] to-[#7a0f14]",
    ink: "text-[#98141a]",
    glow: "shadow-[0_20px_38px_-20px_rgba(122,15,20,0.7)] hover:shadow-[0_30px_50px_-20px_rgba(122,15,20,0.85)]",
    title: "25+ Years of Trust",
    desc: "Since 2000, generations of families across Puducherry and Tamil Nadu have placed their trust in ACHARIYA – and seen it returned as transformation.",
    mark: "Since 2000",
  },
  {
    icon: Brain,
    band: "from-[#b97a12] to-[#7d4b06]",
    ink: "text-[#8f5a08]",
    glow: "shadow-[0_20px_38px_-20px_rgba(125,75,6,0.7)] hover:shadow-[0_30px_50px_-20px_rgba(125,75,6,0.85)]",
    title: "Multiple Intelligence Learning",
    desc: "BMIT, our fingerprint-based brain-map profiling, reveals each child's unique intelligence – so we teach the way the child learns.",
    mark: "fingerprint-based brain-map profiling",
  },
  {
    icon: School,
    band: "from-[#8f3fc4] to-[#4f1d86]",
    ink: "text-[#6d28a8]",
    glow: "shadow-[0_20px_38px_-20px_rgba(79,29,134,0.7)] hover:shadow-[0_30px_50px_-20px_rgba(79,29,134,0.85)]",
    title: "43 Schools, 3 College Streams",
    desc: "ICSE, CBSE and State Board schools, with Arts & Science, Engineering and Hotel Management colleges – one unbroken journey from the first step to graduation.",
    mark: "ICSE, CBSE and State Board",
  },
  {
    icon: Flower2,
    band: "from-[#2f9a45] to-[#14622a]",
    ink: "text-[#1a7a35]",
    glow: "shadow-[0_20px_38px_-20px_rgba(20,98,42,0.7)] hover:shadow-[0_30px_50px_-20px_rgba(20,98,42,0.85)]",
    title: "The 5 Arts Curriculum",
    desc: "Meditation, Mallakhamb, Yoga, Silambam and Chess – practised from pre-primary to Grade 12 to awaken the Mahashakthi within every child.",
    mark: "pre-primary to Grade 12",
  },
  {
    icon: BarChart3,
    band: "from-[#2f7fe0] to-[#173f9a]",
    ink: "text-[#1f5fc0]",
    glow: "shadow-[0_20px_38px_-20px_rgba(23,63,154,0.7)] hover:shadow-[0_30px_50px_-20px_rgba(23,63,154,0.85)]",
    title: "Proven Board Results",
    desc: "461 students scored above 90% in the CBSE board examinations 2026, with strong NEET and JEE results. In a world of distraction, it is the survival of the focused.",
    mark: "461 students scored above 90%",
  },
  {
    icon: ShieldCheck,
    band: "from-[#0f9a94] to-[#0b5e66]",
    ink: "text-[#0b7377]",
    glow: "shadow-[0_20px_38px_-20px_rgba(11,94,102,0.7)] hover:shadow-[0_30px_50px_-20px_rgba(11,94,102,0.85)]",
    title: "Safe, Nurturing Campuses",
    desc: "Green, serene and secure day and boarding campuses, with hostel and transport facilities – where every child feels at home.",
    mark: "hostel and transport",
  },
];

export default function WhyAchariyaReasons() {
  return (
    <section className="relative isolate overflow-hidden pt-5 pb-8 lg:pt-6 lg:pb-10 bg-[linear-gradient(180deg,#fffaf3_0%,#fffdf9_50%,#fff8ee_100%)]">
      {/* Moving gold backdrop behind the section, as on the inner pages */}
      <FlowArt id="why-flow" lines={false} className="-z-10" />
      {/* Animated gold medals at both sides, as on the inner pages */}
      <StageArt tone="medal" kind="school" className="aw-float left-[3%] top-[30%] w-16 h-16" delay="0s" />
      <StageArt tone="medal" kind="cap" className="sg-bob right-[3%] top-[30%] w-16 h-16" delay="-1.2s" />
      {/* Faint gold contour lines */}
      <svg className="pointer-events-none absolute inset-0 w-full h-full" viewBox="0 0 1440 800" preserveAspectRatio="none" fill="none" stroke="#e3b64a" strokeWidth="1" aria-hidden="true">
        <g opacity="0.3">
          <path d="M0 70C300 10 520 110 800 60S1240 0 1440 70" vectorEffect="non-scaling-stroke" />
          <path d="M0 100C300 40 520 140 800 90S1240 30 1440 100" vectorEffect="non-scaling-stroke" />
          <path d="M700 700C940 640 1200 650 1440 560" vectorEffect="non-scaling-stroke" />
          <path d="M760 720C980 670 1220 680 1440 590" vectorEffect="non-scaling-stroke" />
        </g>
      </svg>

      {/* Round photo bleeding off the left edge (desktop), beside the 880px, then 1000px, card grid */}
      <div className="hidden xl:block pointer-events-none absolute left-0 top-[12%] w-[min(calc(50%-430px),440px)] min-[1600px]:w-[min(calc(50%-490px),440px)]" aria-hidden="true">
        <Image
          src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033122/students-round-3_qyadho.webp"
          alt=""
          width={460}
          height={660}
          sizes="(min-width: 1280px) 440px, 0px"
          className="w-full h-auto"
        />
      </div>

      {/* Small animation in the space right of the cards (desktop): cap bobbing over a stack of books */}
      <div className="hidden xl:flex pointer-events-none absolute right-0 top-[30%] w-[calc(50%-440px)] min-[1600px]:w-[calc(50%-500px)] justify-center" aria-hidden="true">
        <svg className="w-[78%] max-w-[230px] h-auto overflow-visible" viewBox="0 0 240 250" fill="none">
          <circle cx="120" cy="120" r="104" stroke="#e3b64a" strokeWidth="1.5" strokeDasharray="3 8" strokeLinecap="round" opacity="0.7" />
          <g className="why-orbit">
            <path d="M120 3Q120 16 133 16 120 16 120 29 120 16 107 16 120 16 120 3Z" fill="#fad000" stroke="#c9971c" strokeWidth="1" strokeLinejoin="round" />
            <circle cx="16" cy="120" r="6" fill="var(--color-brand-red)" />
            <circle cx="224" cy="120" r="5" fill="#14183a" />
          </g>

          <ellipse cx="120" cy="230" rx="84" ry="8" fill="#e3b64a" opacity="0.3" />

          {/* Books */}
          <rect x="44" y="196" width="152" height="30" rx="5" fill="var(--color-brand-red)" />
          <rect x="62" y="202" width="134" height="18" fill="#fff8ef" />
          <path d="M62 208H196M62 214H196" stroke="#e8dcc6" strokeWidth="1.5" />
          <rect x="56" y="168" width="128" height="28" rx="5" fill="#14183a" />
          <rect x="56" y="174" width="112" height="16" fill="#fff8ef" />
          <path d="M56 182H168" stroke="#e8dcc6" strokeWidth="1.5" />
          <rect x="68" y="144" width="104" height="24" rx="5" fill="#e3a91f" />
          <rect x="82" y="149" width="90" height="14" fill="#fff8ef" />
          <path d="M82 156H172" stroke="#e8dcc6" strokeWidth="1.5" />

          {/* Graduation cap */}
          <g className="why-cap">
            <path d="M86 92V116C86 130 154 130 154 116V92Z" fill="#232a5c" />
            <path d="M120 58L184 86 120 114 56 86Z" fill="#14183a" stroke="#2f3878" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M120 86L172 96V122" stroke="#fad000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="120" cy="86" r="3.5" fill="#fad000" />
            <path d="M168 122H176L178 136H166Z" fill="#fad000" />
          </g>

          {/* Twinkling stars */}
          {[
            { x: 44, y: 62, delay: "0s" },
            { x: 198, y: 50, delay: "0.7s" },
            { x: 212, y: 160, delay: "1.4s" },
            { x: 26, y: 168, delay: "2.1s" },
          ].map((s) => (
            <g key={s.x} transform={`translate(${s.x} ${s.y})`}>
              <path className="why-star" style={{ animationDelay: s.delay }} d="M0-9Q0 0 9 0 0 0 0 9 0 0-9 0 0 0 0-9Z" fill="#fad000" />
            </g>
          ))}
        </svg>
      </div>

      <div className="relative site-container">
        {/* Idea bulb in the space above the photo, left of the heading (wide desktop only) */}
        <div className="hidden min-[1700px]:block pointer-events-none absolute top-1 left-[calc(50%-500px)] w-[112px]" aria-hidden="true">
          <svg className="w-full h-auto overflow-visible" viewBox="0 0 120 130" fill="none">
            {/* Soft glow behind the glass */}
            <circle className="why-glow" cx="60" cy="50" r="40" fill="#fad000" />
            {/* Rays */}
            <g className="why-rays" stroke="#e3a91f" strokeWidth="4" strokeLinecap="round">
              <path d="M60 0V10" />
              <path d="M17 18L24 25" />
              <path d="M103 18L96 25" />
              <path d="M2 52H12" />
              <path d="M108 52H118" />
            </g>
            <g className="why-bulb">
              {/* Glass */}
              <path d="M60 22C43 22 31 35 31 51C31 62 37 70 44 76C47 79 48 82 48 86H72C72 82 73 79 76 76C83 70 89 62 89 51C89 35 77 22 60 22Z" fill="#fad000" stroke="#c9971c" strokeWidth="2.5" strokeLinejoin="round" />
              {/* Shine on the glass */}
              <path d="M44 46C45 39 50 34 56 32" stroke="#fff8d6" strokeWidth="4" strokeLinecap="round" />
              {/* Filament */}
              <path d="M52 86V66L56 60 60 66 64 60 68 66V86" stroke="var(--color-brand-red)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              {/* Screw base */}
              <rect x="47" y="86" width="26" height="7" rx="2" fill="#14183a" />
              <rect x="49" y="94" width="22" height="6" rx="2" fill="#232a5c" />
              <path d="M54 101H66L63 106H57Z" fill="#14183a" />
            </g>
            {/* Twinkling sparks */}
            {[
              { x: 12, y: 90, delay: "0.4s" },
              { x: 108, y: 84, delay: "1.2s" },
              { x: 96, y: 118, delay: "2s" },
            ].map((s) => (
              <g key={s.x} transform={`translate(${s.x} ${s.y})`}>
                <path className="why-star" style={{ animationDelay: s.delay }} d="M0-7Q0 0 7 0 0 0 0 7 0 0-7 0 0 0 0-7Z" fill="#fad000" />
              </g>
            ))}
            <circle cx="24" cy="118" r="4" fill="var(--color-brand-red)" />
          </svg>
        </div>

        {/* Heading */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[2px] w-8 sm:w-12 rounded-full bg-brand-red" />
            <span className="text-[13px] sm:text-[15px] xl:text-base font-extrabold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#14183a]">Why families choose us</span>
            <span className="h-[2px] w-8 sm:w-12 rounded-full bg-brand-red" />
          </div>
          <h2 className={`text-[1.75rem] sm:text-4xl lg:text-[2.75rem] ${pageSerif.className} mt-3 font-bold tracking-tight text-[#14183a]`}>
            Why{" "}
            <span className={`${pageSerif.className} relative inline-block text-brand-red`}>
              ACHARIYA?
              {/* Gold cap past the last letter and a gold swoosh underneath */}
              <GraduationCap className="absolute -top-[0.42em] -right-[0.52em] w-[0.7em] h-[0.7em] text-brand-gold rotate-12" strokeWidth={2.2} aria-hidden="true" />
            </span>
          </h2>
          <p className="mt-5 text-sm sm:text-base font-medium text-slate-700 max-w-3xl mx-auto">
            Six reasons why thousands of parents choose ACHARIYA &ndash; and why their children grow into Change-makers, Choice-makers and Chance-makers.
          </p>
        </div>

        {/* Reason cards */}
        <div className="mt-7 sm:mt-8 max-w-[880px] min-[1600px]:max-w-[1000px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {REASONS.map((r, i) => {
            const [before, after] = r.desc.split(r.mark);
            return (
              <div style={enterDelay(i, 3)}
                key={r.title}
                className={`${enter(i, 3)} group flex flex-col overflow-hidden rounded-2xl sm:rounded-3xl bg-white transition-all duration-300 hover:-translate-y-2 ${r.glow}`}
              >
                {/* Coloured header: icon, title, big number and a band of light */}
                <div className={`relative overflow-hidden bg-gradient-to-br ${r.band} min-h-[70px] sm:min-h-[88px] flex items-center gap-2.5 sm:gap-3 px-3.5 sm:px-4 py-2.5 sm:py-3`}>
                  <span className="why-shine absolute inset-y-0 left-0 w-1/4 bg-white/25" style={{ animationDelay: `${i * 1.5}s` }} aria-hidden="true" />
                  <span className={`${pageSerif.className} lining-nums absolute -top-1 right-2 font-black text-5xl sm:text-6xl text-white/15 select-none`} aria-hidden="true">
                    {i + 1}
                  </span>
                  <span className={`relative w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-xl sm:rounded-2xl bg-white ${r.ink} flex items-center justify-center shadow-lg shadow-black/25 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6`}>
                    <r.icon className="w-[22px] h-[22px] sm:w-[26px] sm:h-[26px]" strokeWidth={2} />
                  </span>
                  <h3 className={`${pageSerif.className} lining-nums relative min-w-0 pr-7 font-bold text-white text-[1.02rem] min-[400px]:text-[1.08rem] sm:text-lg leading-snug`}>{r.title}</h3>
                </div>
                {/* Straight gold line; overlaps the header by a pixel so no gap shows while the card is lifted */}
                <p className="relative -mt-px flex-1 border-t-[3px] border-[#fad000] bg-white px-3.5 sm:px-5 pt-2.5 sm:pt-3 pb-4 sm:pb-5 text-[13px] sm:text-sm text-slate-700 leading-relaxed">
                  {before}
                  <strong className={`font-bold ${r.ink}`}>{r.mark}</strong>
                  {after}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex items-center justify-center gap-4 sm:gap-6">
          <span className="hidden sm:block h-[3px] w-24 rounded-full bg-gradient-to-r from-transparent to-brand-gold" aria-hidden="true" />
          <Link
            href="/testimonials"
            className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(140deg,#b3262c_0%,#98141a_60%,#7a0f14_100%)] text-white font-bold text-sm px-8 py-3.5 shadow-lg shadow-red-900/30 transition-all hover:-translate-y-0.5"
          >
            More Reasons to Choose ACHARIYA <ArrowRight size={16} />
          </Link>
          <span className="hidden sm:block h-[3px] w-24 rounded-full bg-gradient-to-l from-transparent to-brand-gold" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
