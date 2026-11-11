import Image from "next/image";
import Link from "next/link";
import {
  BookOpen,
  Box,
  Landmark,
  Brain,
  Lightbulb,
  FlaskConical,
  Users,
  ArrowRight,
  PlayCircle,
  GraduationCap,
  Settings,
  ConciergeBell,
} from "lucide-react";
import { SideSparks } from "@/components/about/SideAnimation";
import { GOLD_BORDER, IVORY, Medal } from "@/components/home/PremiumParts";

const BOARDS = [
  { icon: BookOpen, name: "CBSE", desc: "The national curriculum, with consistent board toppers year after year." },
  { icon: Box, name: "ICSE", desc: "A broad, language-rich curriculum with depth in every subject." },
  { icon: Landmark, name: "State Board", desc: "Tamil Nadu and Puducherry syllabus, taught the ACHARIYA way." },
];

const STREAMS = [
  { icon: BookOpen, name: "Arts & Science" },
  { icon: Settings, name: "Engineering" },
  { icon: ConciergeBell, name: "Hotel Management" },
];

const APPROACH = [
  { icon: Brain, text: "Multiple Intelligence and BMIT brain-map profiling" },
  { icon: Lightbulb, text: "Concept-first, 21st-century classrooms" },
  { icon: FlaskConical, text: "Advanced labs: science, robotics, AI and more" },
  { icon: Users, text: "Personal mentoring and career guidance" },
];

// Rocket flying up the empty right margin to the cap in the section above, only on screens wide enough to have one.
// Sits in a wrapper around both sections; its top is just under the cap, and both share the same centre line.
export function RocketLane() {
  return (
    <div className="hidden min-[1600px]:block pointer-events-none absolute right-0 top-[250px] bottom-28 [container-type:size]" style={{ width: "calc((100% - var(--site-width)) / 2)" }} aria-hidden="true">
      {/* Dashed flight path */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 300" preserveAspectRatio="none" fill="none">
        <path d="M34 300C20 230 76 190 66 130S34 50 50 0" stroke="#e0b02c" strokeOpacity="0.55" strokeWidth="2" strokeDasharray="5 8" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>

      {/* Twinkling stars */}
      {[
        { left: "18%", top: "16%", size: 16, delay: 0 },
        { left: "78%", top: "28%", size: 12, delay: -0.8 },
        { left: "22%", top: "58%", size: 12, delay: -1.5 },
        { left: "80%", top: "72%", size: 16, delay: -2.2 },
        { left: "60%", top: "8%", size: 10, delay: -2.9 },
        { left: "14%", top: "40%", size: 14, delay: -1.1 },
        { left: "84%", top: "48%", size: 10, delay: -2.5 },
        { left: "70%", top: "88%", size: 12, delay: -0.4 },
      ].map((star) => (
        <svg key={star.top} className="rocket-star absolute text-brand-gold" style={{ left: star.left, top: star.top, width: star.size, height: star.size, animationDelay: `${star.delay}s` }} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0l2.6 9.400L24 12l-9.400 2.600L12 24l-2.600-9.400L0 12l9.400-2.600z" />
        </svg>
      ))}

      {/* Gold burst at the cap as the rocket arrives */}
      <span className="rocket-burst absolute left-1/2 -top-[50px] -ml-[70px] -mt-[70px] w-[140px] h-[140px] rounded-full bg-[radial-gradient(circle,rgba(250,208,0,0.75)_0%,rgba(250,208,0,0.25)_45%,transparent_70%)]" />

      {/* Rocket */}
      <svg className="rocket-fly absolute left-1/2 top-0 -ml-9 w-[72px] drop-shadow-[0_14px_16px_rgba(122,15,20,0.3)]" viewBox="0 0 72 130" fill="none">
        <defs>
          <linearGradient id="rocket-body" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.6" stopColor="#f3eee6" />
            <stop offset="1" stopColor="#cfc6b8" />
          </linearGradient>
          <linearGradient id="rocket-red" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#c8353a" />
            <stop offset="1" stopColor="#7a0f14" />
          </linearGradient>
          <linearGradient id="rocket-flame" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#fff3b0" />
            <stop offset="0.45" stopColor="#fad000" />
            <stop offset="1" stopColor="#ef6a1a" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <path className="rocket-flame" d="M26 86C24 102 30 118 36 130C42 118 48 102 46 86Z" fill="url(#rocket-flame)" />
        <path d="M21 58L6 80L10 92L24 82Z" fill="url(#rocket-red)" />
        <path d="M51 58L66 80L62 92L48 82Z" fill="url(#rocket-red)" />
        <path d="M36 2C50 14 54 36 52 62C52 72 50 82 48 88H24C22 82 20 72 20 62C18 36 22 14 36 2Z" fill="url(#rocket-body)" stroke="#14183a" strokeOpacity="0.15" />
        <path d="M36 2C44 9 48 18 50 28H22C24 18 28 9 36 2Z" fill="url(#rocket-red)" />
        <circle cx="36" cy="46" r="9.500" fill="#14183a" stroke="#e0b02c" strokeWidth="3" />
        <path d="M31 43C32 40 35 39 38 39.500" stroke="#ffffff" strokeOpacity="0.8" strokeWidth="1.800" strokeLinecap="round" />
        <rect x="23" y="72" width="26" height="4" fill="#e0b02c" />
        <path d="M24 88H48L45 94H27Z" fill="#14183a" />
      </svg>
    </div>
  );
}

export default function AcademicsOverview() {
  return (
    <section className="relative overflow-hidden pt-5 sm:pt-6 pb-24 sm:pb-32 bg-[linear-gradient(180deg,#fff7f3_0%,#ffffff_50%,#fff4ef_100%)]">

      <div className="relative site-container grid gap-8 sm:gap-10 xl:grid-cols-[0.85fr_1.15fr] items-start">
        {/* Intro + teaching approach */}
        <div>
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-10 rounded-full bg-brand-red" />
            <span className="text-brand-red text-xs font-bold uppercase tracking-[0.25em]">Academics</span>
          </div>
          <h2 className="mt-3 font-heading font-black text-[1.75rem] min-[400px]:text-3xl sm:text-5xl leading-[1.08] tracking-tight text-[#14183a]">
            Boards, Streams &amp;
            <br />
            <span className="relative inline-block text-brand-red">
              How We Teach
              <svg className="absolute left-[30%] -bottom-[0.22em] w-[55%] h-[0.22em]" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
                <path d="M3 9C60 2 140 2 197 7" stroke="#fad000" strokeWidth="4" strokeLinecap="round" fill="none" />
              </svg>
            </span>
          </h2>
          <p className="mt-4 sm:mt-6 text-[14px] sm:text-base text-slate-600 leading-relaxed max-w-xl">
            Whichever board or stream your child chooses, the ACHARIYA way stays the same: first
            understand the learner, then teach the way the learner thinks.
          </p>

          <ul className="mt-3 sm:mt-6 divide-y divide-[#e6cf9a]/70 max-w-xl">
            {APPROACH.map((a) => (
              <li key={a.text} className="ll-lift group flex items-center gap-3 sm:gap-4 py-2.5 sm:py-3">
                <Medal icon={a.icon} className="w-9 h-9 sm:w-11 sm:h-11" iconSize={17} />
                <span className="text-[13.5px] sm:text-[15px] font-medium text-[#14183a] transition-transform duration-300 group-hover:translate-x-1">{a.text}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 sm:mt-8 flex flex-wrap gap-2.5 sm:gap-3">
            <Link
              href="/academics/curriculum"
              className="ll-cta group inline-flex items-center gap-2 rounded-full bg-[linear-gradient(180deg,#b3262c_0%,#98141a_55%,#7a0f14_100%)] ring-1 ring-[#e3b64a] text-white font-bold text-[13px] sm:text-sm px-5 py-3 sm:px-7 sm:py-3.5 shadow-[0_12px_22px_-10px_rgba(120,0,8,0.8)]"
            >
              Our Curriculum <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/academics/methods-and-learning-styles"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#c9962c] bg-white text-[#14183a] hover:bg-[#fdf4e1] font-bold text-[13px] sm:text-sm px-4 py-2.5 sm:px-6 sm:py-3 transition-colors"
            >
              <PlayCircle size={18} className="text-brand-red" /> Our Methodology
            </Link>
          </div>
        </div>

        {/* Boards + college streams */}
        <div className="space-y-4 sm:space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            {BOARDS.map((b, i) => (
              <div
                key={b.name}
                className={`ll-card group rounded-2xl p-[1.5px] shadow-[0_22px_40px_-24px_rgba(120,80,0,0.7)] ${GOLD_BORDER}`}
              >
                <div className={`relative h-full overflow-hidden rounded-[calc(1rem-1.5px)] p-4 sm:p-5 ${IVORY}`}>
                  <b.icon className="absolute -bottom-4 -right-4 w-20 h-20 text-[#d4a437]/20" strokeWidth={1.2} aria-hidden="true" />
                  <span
                    className="ll-shine absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/90 to-transparent"
                    style={{ animationDelay: `${i * 1.4 + 1}s` }}
                    aria-hidden="true"
                  />
                  <Medal icon={b.icon} className="relative max-sm:float-left max-sm:mr-3.5 w-11 h-11 sm:w-14 sm:h-14" iconSize={22} />
                  <h3 className="relative mt-0.5 sm:mt-4 font-heading font-black text-xl sm:text-2xl text-[#14183a]">{b.name}</h3>
                  <span className="relative mt-2 block h-[2px] w-8 rounded-full bg-[#d4a437] transition-all duration-500 group-hover:w-16" aria-hidden="true" />
                  <p className="relative mt-2 sm:mt-3 text-[13px] sm:text-sm text-slate-600 leading-relaxed">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* College streams card */}
          <div className="relative overflow-hidden rounded-3xl bg-[radial-gradient(ellipse_at_88%_85%,#8a1218_0%,rgba(138,18,24,0)_52%),linear-gradient(120deg,#1f2558_0%,#14183a_70%)] text-white ring-[1.5px] ring-[#e3b64a]/70 shadow-[0_28px_54px_-24px_rgba(20,24,58,0.85)]">
            {/* Gold sparks rising behind the content */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-[63%] overflow-hidden" aria-hidden="true">
              <SideSparks rise={340} stars={false} />
            </div>
            <div className="relative z-10 p-5 sm:p-7 md:pr-[39%]">
              <div className="flex items-center gap-4">
                <Medal icon={GraduationCap} className="w-11 h-11 sm:w-14 sm:h-14 shrink-0" iconSize={24} />
                <div>
                  <h3 className="font-heading font-black text-xl sm:text-3xl">
                    College <span className="text-brand-gold">Streams</span>
                  </h3>
                  <p className="mt-0.5 text-[13px] sm:text-sm text-white/85">Higher education at ACHARIYA&apos;s own colleges &ndash; from classroom to career.</p>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
                {STREAMS.map((s) => (
                  <div key={s.name} className={`ll-lift group rounded-2xl p-[1.5px] shadow-[0_12px_22px_-12px_rgba(0,0,0,0.7)] transition-transform duration-300 hover:-translate-y-1 ${GOLD_BORDER}`}>
                    <div className={`h-full rounded-[calc(1rem-1.5px)] text-[#14183a] px-1.5 sm:px-2 pt-3.5 pb-3 flex flex-col items-center text-center ${IVORY}`}>
                      <Medal icon={s.icon} className="w-9 h-9 sm:w-11 sm:h-11" iconSize={18} />
                      <span className="mt-2 min-h-[2.2em] flex items-center font-heading font-black text-xs sm:text-sm leading-tight">{s.name}</span>
                      <span className="mt-1.5 h-[2px] w-7 rounded-full bg-[#d4a437] transition-all duration-500 group-hover:w-12" aria-hidden="true" />
                    </div>
                  </div>
                ))}
              </div>
              <Link
                href="/academics/higher-education"
                className="group relative overflow-hidden mt-5 inline-flex items-center gap-2.5 rounded-full bg-[linear-gradient(135deg,#fff0a8_0%,#e8b531_55%,#c58e1c_100%)] text-[#14183a] font-bold text-[13px] sm:text-base px-6 py-3 sm:px-7 sm:py-3.5 shadow-lg shadow-black/30 transition-all hover:-translate-y-0.5"
              >
                <span className="ll-shine absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent" aria-hidden="true" />
                <span className="relative inline-flex items-center gap-2.5">
                  Explore the Colleges <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </div>
            {/* Student on the right (tablet and up), framed by a curved edge and a gold ribbon */}
            <div className="hidden md:block absolute inset-y-0 right-0 w-[37%]" aria-hidden="true">
              <div className="absolute inset-0 [clip-path:ellipse(70%_62%_at_72%_50%)]">
                <Image
                  src="/images/academics/college-student.webp"
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 20vw, 34vw"
                  className="object-cover object-[50%_15%]"
                />
              </div>
              {/* Gold ring on the photo's curved edge, so it never crosses the face */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 280 300" preserveAspectRatio="none" fill="none">
                <defs>
                  <linearGradient id="college-ribbon" x1="0" x2="1" y1="1" y2="0">
                    <stop offset="0" stopColor="#c9971c" />
                    <stop offset="0.45" stopColor="#fbe36a" />
                    <stop offset="1" stopColor="#e0b02c" />
                  </linearGradient>
                </defs>
                <ellipse cx="202" cy="150" rx="196" ry="186" stroke="url(#college-ribbon)" strokeWidth="6" vectorEffect="non-scaling-stroke" />
                <ellipse cx="202" cy="150" rx="206" ry="196" stroke="#fbe36a" strokeOpacity="0.5" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Layered red wave under a gold ribbon that narrows to a point in the middle */}
      <svg className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-20 sm:h-28" viewBox="0 0 1440 130" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="academics-ribbon" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#c9971c" />
            <stop offset="0.12" stopColor="#fbe36a" />
            <stop offset="0.38" stopColor="#d9a520" />
            <stop offset="0.72" stopColor="#e8bd34" />
            <stop offset="0.9" stopColor="#fff1a0" />
            <stop offset="1" stopColor="#c9971c" />
          </linearGradient>
          <linearGradient id="academics-red" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#7a0f14" />
            <stop offset="0.13" stopColor="#c0262c" />
            <stop offset="0.36" stopColor="#7a0f14" />
            <stop offset="0.72" stopColor="#7a0f14" />
            <stop offset="0.87" stopColor="#c0262c" />
            <stop offset="1" stopColor="#7a0f14" />
          </linearGradient>
        </defs>
        <path d="M300 102C420 56 570 44 790 76C950 44 1120 8 1440 16V36C1410 34 1360 33 1280 36C1020 46 800 90 590 102Z" fill="#f6d33c" fillOpacity="0.14" />
        <path d="M0 26C200 36 380 84 590 102C800 90 1020 46 1280 36C1360 33 1410 34 1440 36V92C1400 76 1300 60 1180 62C1000 66 800 92 590 102C340 84 180 60 0 62Z" fill="url(#academics-ribbon)" />
        <path d="M0 62C180 60 340 84 590 102C800 92 1000 66 1180 62C1300 60 1400 76 1440 92V130H0Z" fill="url(#academics-red)" />
        <path d="M0 96C200 84 360 96 560 130H0Z" fill="#6d0d12" fillOpacity="0.55" />
        <path d="M900 130C1040 90 1240 78 1440 120V130Z" fill="#6d0d12" fillOpacity="0.55" />
      </svg>
    </section>
  );
}
