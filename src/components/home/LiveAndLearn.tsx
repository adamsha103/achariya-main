import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { ArrowRight, Sprout, BookOpen, Atom, GraduationCap, Building2, Baby } from "lucide-react";
import { GOLD_BORDER, IVORY, Medal } from "@/components/home/PremiumParts";
import { FlowArt, StageArt } from "@/components/beyond-academics/StageArt";

// Scroll-in entrance for a card in a row of `cols`: the first swings in from the left, the last from the right,
// the ones between rise from below (see .he-enter in globals.css; ScrollEnter on the page starts each one in view)
const enter = (i: number, cols: number) => `he-enter ${i % cols === 0 ? "he-enter-0" : i % cols === cols - 1 ? "he-enter-2" : "he-enter-1"}`;
const enterDelay = (i: number, cols: number) => ({ animationDelay: `${(i % cols) * 0.12}s` });

// One card per stage; school stages lead to the campus finder ("The School"),
// the last stage to the colleges page ("The College").
const STAGES = [
  {
    img: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032422/pre-primary-2_hzwmrt.webp",
    stepIcon: Sprout,
    titleIcon: Baby,
    stage: "Pre-Primary",
    badge: "Montessori · 2.5 – 6 Years",
    desc: "Hands-on Montessori learning where curiosity is kindled and independence takes root.",
    href: "/#find-campuses",
    cta: "Explore School",
  },
  {
    img: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032423/primary-2_xo0ozs.webp",
    stepIcon: BookOpen,
    titleIcon: BookOpen,
    stage: "Primary",
    badge: "Grades 1 – 5",
    desc: "Strong foundations in language, mathematics and the world around us – the years where I CAN begins.",
    href: "/#find-campuses",
    cta: "Explore School",
  },
  {
    img: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032422/middle-2_yhvfd0.webp",
    stepIcon: Atom,
    titleIcon: Atom,
    stage: "Middle School",
    badge: "Grades 6 – 8",
    desc: "Concept-led learning, labs and the 5 Arts shape focused, well-rounded learners.",
    href: "/#find-campuses",
    cta: "Explore School",
  },
  {
    img: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032423/secondary-2_vtkjq7.webp",
    stepIcon: GraduationCap,
    titleIcon: GraduationCap,
    stage: "Secondary & Higher Secondary",
    badge: "Grades 9 – 12",
    desc: "Board examination excellence with NEET, JEE and career guidance – choices made with clarity.",
    href: "/#find-campuses",
    cta: "Explore School",
  },
  {
    img: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032422/higher-education-students_xrp0fs.webp",
    stepIcon: Building2,
    titleIcon: Building2,
    stage: "Higher Education",
    badge: "Arts & Science · Engineering · Hotel Management",
    desc: "Career-ready degree programmes at ACHARIYA colleges – where learners become leaders.",
    href: "/colleges",
    cta: "Explore College",
  },
];

export default function LiveAndLearn() {
  return (
    <section className="relative isolate overflow-hidden pt-5 pb-8 lg:pt-6 lg:pb-14 bg-[linear-gradient(180deg,#fff7f3_0%,#ffffff_50%,#fff4ef_100%)]">
      {/* Moving gold backdrop behind the section, as on the inner pages */}
      <FlowArt id="live-flow" lines={false} className="-z-10" />
      {/* Animated gold medals at both sides, as on the inner pages */}
      <StageArt tone="medal" kind="book" className="aw-float left-[3%] top-[30%] w-16 h-16" delay="0s" />
      <StageArt tone="medal" kind="bulb" className="sg-bob right-[3%] top-[30%] w-16 h-16" delay="-1.2s" />
      {/* Decorative doodles (desktop): paper plane left, graduation cap right */}
      {/* Plane and trail are one SVG that floats together; the plane sits where the trail ends */}
      <svg className="hidden xl:block pointer-events-none absolute left-[3%] top-36 w-48 ll-plane-group" viewBox="0 -10 200 120" fill="none" aria-hidden="true">
        <path className="ll-trail" d="M4 98C40 102 72 94 92 80C110 67 106 50 93 54C80 58 86 77 106 75C126 73 140 60 152 48" stroke="#f5b800" strokeWidth="2.6" strokeLinecap="round" strokeDasharray="5 7" />
        <path d="M196 8L134 36L158 44Z" fill="#ffffff" stroke="#c3c8d2" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M196 8L158 44L164 64Z" fill="#fad000" stroke="#e0a800" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M158 44L164 64L168 50Z" fill="#e08a00" />
        <path d="M176 -4l4-5M186 -1l7-3M168 -6l-1-6" stroke="#f5b800" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
      <svg className="hidden xl:block pointer-events-none absolute right-[max(8px,calc((100%-var(--site-width))/4-72px))] top-36 w-36 ll-cap" viewBox="0 0 130 100" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="ll-cap-gold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff4b8" />
            <stop offset="45%" stopColor="#ffd84a" />
            <stop offset="100%" stopColor="#d99a00" />
          </linearGradient>
        </defs>
        <path d="M34 46v16c0 11 62 11 62 0V46L65 57z" fill="url(#ll-cap-gold)" stroke="#a96d00" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M65 14l56 21-56 21L9 35z" fill="url(#ll-cap-gold)" stroke="#a96d00" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M42 30l23-9 28 10" stroke="#fffbe0" strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />
        <path d="M65 35l40 5v26" stroke="#a96d00" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="105" cy="70" r="4.5" fill="#fad000" stroke="#a96d00" strokeWidth="1.4" />
        <path d="M118 8l3 6 6 1-5 4 1 6-5-3-6 3 1-6-5-4 6-1z" fill="#fad000" className="ll-spark" />
      </svg>

      <div className="relative site-container">
        {/* Heading */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[2px] w-8 sm:w-12 rounded-full bg-brand-red" />
            <span className="text-[13px] sm:text-[15px] xl:text-base font-extrabold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#14183a]">From the first step to graduation</span>
            <span className="h-[2px] w-8 sm:w-12 rounded-full bg-brand-red" />
          </div>
          <h2 className="serif-heading text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-3 font-bold min-[400px]:text-3xl tracking-tight text-[#14183a]">
            A Different Way to{" "}
            <span className="relative inline-block text-brand-red">
              Live &amp; Learn
            </span>
          </h2>
          <p className="mt-5 text-sm sm:text-base text-slate-700">
            One ACHARIYA journey &ndash; from I CAN in the Montessori years to ICON in higher education.
          </p>
        </div>

        {/* Journey (desktop): a comet runs along the gold line; each medal glows as it arrives and light drops down the stem to its card */}
        <div className="hidden xl:grid grid-cols-5 gap-5 mt-8 lg:mt-10 relative">
          <svg data-wave className="absolute left-[10%] top-[27px] w-[80%] h-[3px]" viewBox="0 0 100 3" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="ll-road" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#c9962c" />
                <stop offset="0.5" stopColor="#f0cf7a" />
                <stop offset="1" stopColor="#c9962c" />
              </linearGradient>
            </defs>
            <rect width="100" height="3" fill="url(#ll-road)" />
          </svg>
          <span className="absolute left-[10%] right-[10%] top-[27px] h-[3px]" aria-hidden="true">
            <span className="ll-comet" />
          </span>
          {STAGES.map((s, i) => (
            <div key={s.stage} className="relative flex flex-col items-center">
              <span className="relative z-10 block w-14 h-14">
                <span className="ll-ripple absolute inset-0 rounded-full border-2 border-[#e8b531]" style={{ animationDelay: `${i}s` }} aria-hidden="true" />
                <span className="ll-medal-glow block w-full h-full" style={{ animationDelay: `${i}s` }}>
                  <Medal icon={s.stepIcon} className="w-14 h-14" iconSize={24} />
                </span>
              </span>
              {/* Stem joining the medal to its card */}
              <span className="relative block w-[2px] h-7 bg-gradient-to-b from-[#c9962c] to-[#f0cf7a]" aria-hidden="true">
                <span className="ll-drop" style={{ animationDelay: `${i}s` }} />
              </span>
            </div>
          ))}
        </div>

        {/* Stage cards */}
        <ol className="mt-6 xl:mt-0 flex flex-wrap justify-center gap-4 sm:gap-5 max-sm:max-w-sm max-sm:mx-auto">
          {STAGES.map((s, i) => (
            <li style={enterDelay(i, 5)} key={s.stage} className={`${enter(i, 5)} w-full sm:w-[calc(50%-10px)] lg:w-[calc((100%-40px)/3)] xl:w-[calc((100%-80px)/5)]`}>
              <Link
                href={s.href}
                className={`ll-card group flex h-full rounded-2xl p-[1.5px] shadow-[0_22px_40px_-24px_rgba(120,80,0,0.7)] ${GOLD_BORDER}`}
              >
                <span className={`flex w-full flex-col overflow-hidden rounded-[calc(1rem-1.5px)] ${IVORY}`}>
                  {/* Same photo frame on every card and screen size */}
                  <span className="ll-photo relative block aspect-[16/10] sm:aspect-[4/3] overflow-hidden bg-[#14183a]">
                    <Image
                      src={s.img}
                      alt={s.stage}
                      fill
                      loading="eager"
                      sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover object-[50%_25%]"
                    />
                    <span className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#14183a]/35 to-transparent" aria-hidden="true" />
                    <span className="ll-tint absolute inset-0 bg-gradient-to-t from-[#14183a]/45 via-transparent to-transparent" aria-hidden="true" />
                    <span
                      className="ll-shine absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/55 to-transparent"
                      style={{ animationDelay: `${i * 1.4}s` }}
                      aria-hidden="true"
                    />
                    {/* Stage number */}
                    <span className="absolute top-2.5 left-2.5 w-8 h-8 rounded-full bg-[#14183a]/90 ring-1 ring-[#f0cf7a] font-heading font-black text-xs text-[#f0cf7a] flex items-center justify-center shadow-lg" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="ll-bar absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#b57f12] via-[#fff0a8] to-[#b57f12]" />
                  </span>
                  {/* Gold badge straddling the photo edge; same height on every card so the text below lines up */}
                  <span className="relative z-10 -mt-[17px] flex h-[34px] items-center justify-center px-2">
                    <span className="ll-badge rounded-full bg-[linear-gradient(135deg,#fff0a8_0%,#e8b531_55%,#c58e1c_100%)] px-3 py-1 text-center text-xs font-bold leading-tight text-[#14183a] shadow-md ring-2 ring-white">
                      {s.badge}
                    </span>
                  </span>
                  <span className="flex flex-1 flex-col p-3.5 sm:p-5 pt-2.5 sm:pt-3">
                    {/* Laptops wrap the longest title to three lines, so every card keeps room for them */}
                    <span className="flex items-center gap-2.5 xl:max-[1599px]:min-h-[62px]">
                      <Medal icon={s.titleIcon} className="w-9 h-9 sm:w-11 sm:h-11" iconSize={17} />
                      <span className="font-heading font-black text-[#14183a] text-[14px] sm:text-[15px] leading-snug">{s.stage}</span>
                    </span>
                    <span className="mt-2 sm:mt-2.5 block h-[2px] w-8 rounded-full bg-[#d4a437] transition-all duration-500 group-hover:w-16" aria-hidden="true" />
                    <span className="mt-2 sm:mt-2.5 text-[13px] sm:text-sm text-slate-600 leading-relaxed flex-1">{s.desc}</span>
                    <span className="ll-cta mt-3 sm:mt-4 self-center inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 sm:px-5 sm:py-2.5 xl:max-[1439px]:px-3.5 text-[13px] sm:text-sm xl:max-[1439px]:text-[13px] font-bold text-white bg-[linear-gradient(180deg,#b3262c_0%,#98141a_55%,#7a0f14_100%)] ring-1 ring-[#e3b64a] shadow-[0_10px_18px_-10px_rgba(120,0,8,0.8)]">
                      {s.cta} <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
