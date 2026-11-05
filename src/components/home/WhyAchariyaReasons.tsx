import Image from "next/image";
import Link from "next/link";
import { Trophy, Brain, School, Flower2, BarChart3, ShieldCheck, ArrowRight, GraduationCap } from "lucide-react";
import { pageSerif } from "@/components/about/PageHero";

const REASONS = [
  {
    icon: Trophy,
    band: "from-[#c8353a] to-[#7a0f14]",
    ink: "text-[#98141a]",
    glow: "shadow-[0_20px_38px_-20px_rgba(122,15,20,0.7)] hover:shadow-[0_30px_50px_-20px_rgba(122,15,20,0.85)]",
    title: "25+ Years of Trust",
    desc: "Since 1998, generations of families across Puducherry and Tamil Nadu have chosen Achariya.",
    mark: "Since 1998",
  },
  {
    icon: Brain,
    band: "from-[#b97a12] to-[#7d4b06]",
    ink: "text-[#8f5a08]",
    glow: "shadow-[0_20px_38px_-20px_rgba(125,75,6,0.7)] hover:shadow-[0_30px_50px_-20px_rgba(125,75,6,0.85)]",
    title: "Multiple Intelligence Learning",
    desc: "Brain-map profiling (BMIT) identifies each child's strengths and shapes how they learn.",
    mark: "Brain-map profiling (BMIT)",
  },
  {
    icon: School,
    band: "from-[#8f3fc4] to-[#4f1d86]",
    ink: "text-[#6d28a8]",
    glow: "shadow-[0_20px_38px_-20px_rgba(79,29,134,0.7)] hover:shadow-[0_30px_50px_-20px_rgba(79,29,134,0.85)]",
    title: "43 Schools, 3 College Streams",
    desc: "CBSE, ICSE and State Board schools, plus Arts & Science, Engineering and Hotel Management.",
    mark: "CBSE, ICSE and State Board",
  },
  {
    icon: Flower2,
    band: "from-[#2f9a45] to-[#14622a]",
    ink: "text-[#1a7a35]",
    glow: "shadow-[0_20px_38px_-20px_rgba(20,98,42,0.7)] hover:shadow-[0_30px_50px_-20px_rgba(20,98,42,0.85)]",
    title: "The 5 Arts Curriculum",
    desc: "Meditation, Yoga, Mallakhamb, Silambam and more, practised from pre-primary to Grade 12.",
    mark: "pre-primary to Grade 12",
  },
  {
    icon: BarChart3,
    band: "from-[#2f7fe0] to-[#173f9a]",
    ink: "text-[#1f5fc0]",
    glow: "shadow-[0_20px_38px_-20px_rgba(23,63,154,0.7)] hover:shadow-[0_30px_50px_-20px_rgba(23,63,154,0.85)]",
    title: "Proven Board Results",
    desc: "461 students scored over 90% in CBSE board exams, with strong NEET and JEE results.",
    mark: "461 students scored over 90%",
  },
  {
    icon: ShieldCheck,
    band: "from-[#0f9a94] to-[#0b5e66]",
    ink: "text-[#0b7377]",
    glow: "shadow-[0_20px_38px_-20px_rgba(11,94,102,0.7)] hover:shadow-[0_30px_50px_-20px_rgba(11,94,102,0.85)]",
    title: "Safe, Nurturing Campuses",
    desc: "Green, secure day and boarding campuses with hostel and transport facilities.",
    mark: "hostel and transport",
  },
];

export default function WhyAchariyaReasons() {
  return (
    <section className="relative overflow-hidden pt-5 pb-24 sm:pt-6 sm:pb-32 bg-[linear-gradient(180deg,#fffaf3_0%,#fffdf9_50%,#fff8ee_100%)]">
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
          src="/images/why-achariya/students-round.webp"
          alt=""
          width={300}
          height={420}
          sizes="(min-width: 1280px) 440px, 0px"
          className="w-full h-auto [clip-path:ellipse(84%_52%_at_13%_53%)]"
        />
        {/* Gold ring along the photo, and the gold sweep under it */}
        <svg className="absolute inset-0 w-full h-full overflow-visible" viewBox="0 0 300 420" fill="none">
          <defs>
            <linearGradient id="why-sweep" x1="0" x2="1" y1="1" y2="0">
              <stop offset="0" stopColor="#c9971c" />
              <stop offset="0.55" stopColor="#fad000" />
              <stop offset="1" stopColor="#fff3b0" />
            </linearGradient>
          </defs>
          <path d="M40 4.500A252 218 0 0 1 291 222" stroke="#fad000" strokeWidth="3" />
          <path d="M0 402C90 412 190 390 262 322C206 424 96 456 0 486Z" fill="url(#why-sweep)" />
        </svg>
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
        {/* Heading */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[2px] w-8 sm:w-12 rounded-full bg-brand-red" />
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#14183a]">Why families choose us</span>
            <span className="h-[2px] w-8 sm:w-12 rounded-full bg-brand-red" />
          </div>
          <h2 className={`${pageSerif.className} mt-3 font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#14183a]`}>
            Why{" "}
            <span className={`${pageSerif.className} relative inline-block text-brand-red`}>
              Achariya?
              {/* Gold cap past the last letter and a gold swoosh underneath */}
              <GraduationCap className="absolute -top-[0.42em] -right-[0.52em] w-[0.7em] h-[0.7em] text-brand-gold rotate-12" strokeWidth={2.2} aria-hidden="true" />
              <svg className="absolute left-[12%] -bottom-[0.1em] w-[76%] h-[0.16em]" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
                <path d="M3 9C60 2 140 2 197 7" stroke="#fad000" strokeWidth="4" strokeLinecap="round" fill="none" />
              </svg>
            </span>
          </h2>
          <p className="mt-5 text-sm sm:text-base font-medium text-slate-700 max-w-3xl mx-auto">
            Six compelling reasons why thousands of parents trust Achariya with their child&apos;s education.
          </p>
        </div>

        {/* Reason cards */}
        <div className="mt-7 sm:mt-8 max-w-[880px] min-[1600px]:max-w-[1000px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {REASONS.map((r, i) => {
            const [before, after] = r.desc.split(r.mark);
            return (
              <div
                key={r.title}
                className={`group flex flex-col overflow-hidden rounded-3xl bg-white transition-all duration-300 hover:-translate-y-2 ${r.glow}`}
              >
                {/* Coloured header: icon, title, big number and a band of light */}
                <div className={`relative overflow-hidden bg-gradient-to-br ${r.band} min-h-[104px] flex items-center gap-3 px-4 pt-3 pb-6`}>
                  <span className="why-shine absolute inset-y-0 left-0 w-1/4 bg-white/25" style={{ animationDelay: `${i * 1.5}s` }} aria-hidden="true" />
                  <span className={`${pageSerif.className} lining-nums absolute -top-1 right-2 font-black text-6xl text-white/15 select-none`} aria-hidden="true">
                    {i + 1}
                  </span>
                  <span className={`relative w-12 h-12 shrink-0 rounded-2xl bg-white ${r.ink} flex items-center justify-center shadow-lg shadow-black/25 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6`}>
                    <r.icon size={26} strokeWidth={2} />
                  </span>
                  <h3 className={`${pageSerif.className} lining-nums relative font-bold text-white text-lg leading-snug`}>{r.title}</h3>
                  {/* Curved white edge with a gold line */}
                  <svg className="absolute inset-x-0 -bottom-px w-full h-5" viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0 12C90 24 210 0 300 10V20H0Z" fill="#ffffff" />
                    <path d="M0 12C90 24 210 0 300 10" stroke="#fad000" strokeWidth="2.5" fill="none" vectorEffect="non-scaling-stroke" />
                  </svg>
                </div>
                <p className="flex-1 px-4 sm:px-5 pt-2 pb-5 text-sm text-slate-700 leading-relaxed">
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
            href="/why-achariya"
            className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(140deg,#b3262c_0%,#98141a_60%,#7a0f14_100%)] text-white font-bold text-sm px-8 py-3.5 shadow-lg shadow-red-900/30 transition-all hover:-translate-y-0.5"
          >
            More about Why Achariya <ArrowRight size={16} />
          </Link>
          <span className="hidden sm:block h-[3px] w-24 rounded-full bg-gradient-to-l from-transparent to-brand-gold" aria-hidden="true" />
        </div>
      </div>

      {/* Dark red wave with a gold edge, rising on the right */}
      <svg className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-16 sm:h-24" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="why-wave-gold" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#c9971c" />
            <stop offset="0.5" stopColor="#fad000" />
            <stop offset="1" stopColor="#e0a020" />
          </linearGradient>
        </defs>
        <path d="M0 74C340 112 860 118 1440 8V120H0Z" fill="url(#why-wave-gold)" />
        <path d="M0 84C340 118 860 124 1440 40V120H0Z" fill="#7a0f14" />
      </svg>
    </section>
  );
}
