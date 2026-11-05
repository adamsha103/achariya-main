import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sprout, BookOpen, Atom, GraduationCap, Building2, Baby } from "lucide-react";

// One card per stage; school stages lead to the campus finder ("The School"),
// the last stage to the colleges page ("The College").
const STAGES = [
  {
    img: "/images/live-learn/pre-primary.webp",
    stepIcon: Sprout,
    titleIcon: Baby,
    stage: "Pre-Primary",
    badge: "Montessori · 2.5 – 6 Years",
    desc: "Hands-on Montessori learning that builds independence and curiosity.",
    href: "/#find-campuses",
    cta: "Explore School",
    tone: { step: "bg-emerald-50 text-emerald-600 ring-emerald-100", dot: "bg-emerald-500", icon: "bg-rose-50 text-brand-red", btn: "border-rose-200 text-brand-red hover:bg-rose-50", bar: "from-rose-400 to-brand-red" },
  },
  {
    img: "/images/live-learn/primary.webp",
    stepIcon: BookOpen,
    titleIcon: BookOpen,
    stage: "Primary",
    badge: "Grades 1 – 5",
    desc: "Strong foundations in language, maths and the world around us.",
    href: "/#find-campuses",
    cta: "Explore School",
    tone: { step: "bg-amber-50 text-amber-600 ring-amber-100", dot: "bg-amber-400", icon: "bg-amber-50 text-amber-600", btn: "border-amber-300 text-amber-700 hover:bg-amber-50", bar: "from-amber-300 to-amber-500" },
  },
  {
    img: "/images/live-learn/middle.webp",
    stepIcon: Atom,
    titleIcon: Atom,
    stage: "Middle School",
    badge: "Grades 6 – 8",
    desc: "Concept-led learning, labs and the 5 Arts shape well-rounded learners.",
    href: "/#find-campuses",
    cta: "Explore School",
    tone: { step: "bg-purple-50 text-purple-600 ring-purple-100", dot: "bg-purple-500", icon: "bg-purple-50 text-purple-600", btn: "border-purple-300 text-purple-700 hover:bg-purple-50", bar: "from-purple-400 to-purple-600" },
  },
  {
    img: "/images/live-learn/secondary.webp",
    stepIcon: GraduationCap,
    titleIcon: GraduationCap,
    stage: "Secondary & Higher Secondary",
    badge: "Grades 9 – 12",
    desc: "Board-exam excellence with NEET, JEE and career guidance.",
    href: "/#find-campuses",
    cta: "Explore School",
    tone: { step: "bg-rose-50 text-brand-red ring-rose-100", dot: "bg-brand-red", icon: "bg-rose-50 text-brand-red", btn: "border-rose-200 text-brand-red hover:bg-rose-50", bar: "from-rose-400 to-brand-red" },
  },
  {
    img: "/images/live-learn/higher.webp",
    stepIcon: Building2,
    titleIcon: Building2,
    stage: "Higher Education",
    badge: "Arts · Science · Engineering · Hotel Management",
    desc: "Career-ready degree programmes at Achariya's colleges.",
    href: "/academics/higher-education",
    cta: "Explore College",
    tone: { step: "bg-indigo-50 text-indigo-600 ring-indigo-100", dot: "bg-indigo-600", icon: "bg-indigo-50 text-indigo-600", btn: "border-indigo-300 text-indigo-700 hover:bg-indigo-50", bar: "from-indigo-400 to-indigo-700" },
  },
];

export default function LiveAndLearn() {
  return (
    <section className="relative overflow-hidden pt-5 pb-14 sm:pt-6 sm:pb-20 bg-[linear-gradient(180deg,#fff7f3_0%,#ffffff_50%,#fff4ef_100%)]">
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
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#14183a]">From the first step to graduation</span>
            <span className="h-[2px] w-8 sm:w-12 rounded-full bg-brand-red" />
          </div>
          <h2 className="mt-3 font-heading font-black text-3xl sm:text-5xl lg:text-[3.4rem] tracking-tight text-[#14183a]">
            A Different Way to{" "}
            <span className="relative inline-block text-brand-red">
              Live &amp; Learn
              <svg className="absolute left-0 -bottom-[0.16em] w-full h-[0.2em]" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
                <path d="M3 9C60 2 140 2 197 7" stroke="#fad000" strokeWidth="4" strokeLinecap="round" fill="none" />
              </svg>
            </span>
          </h2>
          <p className="mt-5 text-sm sm:text-base text-slate-700">
            One Achariya journey, from pre-primary all the way to higher education.
          </p>
        </div>

        {/* Journey: step icons joined by a dashed line (desktop) */}
        <div className="hidden lg:grid grid-cols-5 gap-5 mt-10 relative">
          <span className="ll-line absolute left-[10%] right-[10%] top-7 h-[2px]" aria-hidden="true" />
          {STAGES.map((s, i) => (
            <div key={s.stage} className="relative flex flex-col items-center">
              <span style={{ animationDelay: `${i * 0.35}s` }} className={`ll-step w-14 h-14 rounded-full bg-white ring-4 shadow-md flex items-center justify-center ${s.tone.step}`}>
                <s.stepIcon size={24} />
              </span>
              <span style={{ animationDelay: `${i * 0.35}s` }} className={`ll-dot mt-3 w-2.5 h-2.5 rounded-full ${s.tone.dot}`} />
            </div>
          ))}
        </div>

        {/* Stage cards */}
        <ol className="mt-6 lg:mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {STAGES.map((s, i) => (
            <li key={s.stage} className={i === STAGES.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""}>
              <Link
                href={s.href}
                className="group flex h-full flex-col rounded-2xl bg-white border border-slate-100 overflow-hidden shadow-[0_14px_36px_-18px_rgba(120,0,8,0.35)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_48px_-20px_rgba(120,0,8,0.45)]"
              >
                <span className="relative block aspect-[194/124] overflow-hidden">
                  <Image
                    src={s.img}
                    alt={s.stage}
                    fill
                    sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className={`absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r ${s.tone.bar}`} />
                </span>
                {/* Yellow badge straddling the photo edge */}
                <span className="relative z-10 -mt-4 mx-auto max-w-[90%] rounded-full bg-brand-gold px-3 py-1 text-center text-[10.5px] font-bold leading-tight text-[#14183a] shadow-md ring-2 ring-white">
                  {s.badge}
                </span>
                <span className="flex flex-1 flex-col p-4 sm:p-5 pt-3">
                  <span className="flex items-center gap-2.5">
                    <span className={`w-9 h-9 shrink-0 rounded-lg flex items-center justify-center ${s.tone.icon}`}>
                      <s.titleIcon size={19} />
                    </span>
                    <span className="font-heading font-black text-[#14183a] text-base leading-snug">{s.stage}</span>
                  </span>
                  <span className="mt-3 text-sm text-slate-600 leading-relaxed flex-1">{s.desc}</span>
                  <span className={`mt-4 self-center inline-flex items-center gap-1.5 rounded-full border-2 px-5 py-2 text-sm font-bold transition-colors ${s.tone.btn}`}>
                    {s.cta} <ArrowRight size={15} />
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
