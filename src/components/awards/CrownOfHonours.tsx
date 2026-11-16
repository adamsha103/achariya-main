import Link from "next/link";
import { Award, ChevronRight, Crown, Gem, Globe, GraduationCap, Landmark, Medal, Quote, School, Trophy, type LucideIcon } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

// Content from the ACHARIYA core content, "3. Awards & Honours"

const SERIF = { fontFamily: "var(--font-founder), serif" };
const GOLD_TEXT = "bg-[linear-gradient(180deg,#ffe28a_0%,#f0bf3c_60%,#d99a1c_100%)] bg-clip-text text-transparent";
const MEDAL = "bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_50%,#b57f12_100%)]";

const NUMBERS = [
  { value: "600+", label: "World Records" },
  { value: "540+", label: "National Awards and Accolades" },
  { value: "300+", label: "National Champions" },
  { value: "1,000+", label: "State-Level Champions" },
];

const JEWELS = [
  { award: "Rashtriya Ratna Award", by: "Global Economic Council" },
  { award: "Indira Gandhi Sadbhavana Award", by: "Global Economic Council" },
  { award: "Edu Icon Award", by: "The Times of India" },
  { award: "Trendsetter Award", by: "Times Interact" },
  { award: "Holistic Education Award", by: "News7, Aatral Migu Asiriyar Virudhugal 2026" },
  { award: "Best Educator Award", by: "Youth Peace Centre, Puducherry" },
  { award: "Outstanding Youth Award in Academics & Leadership", by: "JCI India" },
  { award: "Alumnus of the Decade Award", by: "Infinite Thoughts Journal" },
];

const GROUPS: { icon: LucideIcon; title: string; items: string[] }[] = [
  {
    icon: Globe,
    title: "The World Takes Note",
    items: ["British Council International School Award 2019–22", "Elite World Records", "Guinness World Records"],
  },
  {
    icon: Landmark,
    title: "The Nation Recognises",
    items: [
      "NITI Aayog Atal Innovation Mission IBM Award",
      "G20 & Fit India Certificate of Appreciation",
      "Swachh Bharat Swachh Vidyalaya Puraskar, 5 Star Rating 2017–18",
      "Great Place to Study Certified",
      "ACHARIYA Siksha Mandir: 7 Star Rated School",
      "ACHARIYA Bala Siksha Mandir: 5 Star Rated School",
    ],
  },
  {
    icon: Trophy,
    title: "Ranked Among the Best",
    items: [
      "Careers 360 India's Best Schools 2024",
      "Education World India School Rankings 2022–23",
      "Asian Education Best School of the Year 2022",
      "Education Icon Awards Best School of the Year 2022",
      "All India Citizens Development Centre Best School Award 2023",
      "SA Indian School Best School of the Year Award, New Delhi",
    ],
  },
  {
    icon: Medal,
    title: "Where Leaders and Champions Are Made",
    items: [
      "Leader in Me Leadership School",
      "Child Leader Awards 2015",
      "National Astronomy & Science Olympiad",
      "SOF Olympiads Letter of Appreciation 2022–23",
      "Pondicherry District Yogasana Sports Championship 2022",
    ],
  },
];

const SPOTLIGHT = [
  { title: "Recognition of International Dimension in Schools (RIDS) 2026–29", by: "British Council" },
  { title: "NABET Accreditation", by: "National Accreditation Board for Education and Training" },
  { title: "5-Star Rating", by: "Swachh Evam Harit Vidyalaya 2025–26" },
];
const JEE = ["99.34", "98.90", "98.42"];

function Label({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-3 text-xs sm:text-sm font-extrabold uppercase tracking-[0.3em] ${light ? "text-[#f0cf7a]" : "text-[#98141a]"}`}>
      <span className={`h-px w-8 sm:w-12 ${light ? "bg-[#f0cf7a]" : "bg-[#98141a]"}`} aria-hidden="true" />
      {children}
      <span className={`h-px w-8 sm:w-12 ${light ? "bg-[#f0cf7a]" : "bg-[#98141a]"}`} aria-hidden="true" />
    </span>
  );
}

function Star({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <svg viewBox="-10 -10 20 20" className={`pointer-events-none absolute w-4 h-4 ${className}`} aria-hidden="true">
      <path className="why-star" style={{ animationDelay: `${delay}s` }} d="M0-9Q0 0 9 0 0 0 0 9 0 0-9 0 0 0 0-9Z" fill="#e8b531" />
    </svg>
  );
}

export default function CrownOfHonours() {
  return (
    <>
      {/* Intro */}
      <section className="relative overflow-hidden pt-10 pb-12 sm:pt-14 sm:pb-16 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_60%,#f9f1e1_100%)]">
        <Star className="hidden lg:block left-[6%] top-[22%]" />
        <Star className="hidden lg:block right-[7%] top-[30%]" delay={0.8} />
        <Star className="hidden lg:block left-[10%] bottom-[18%]" delay={1.6} />
        <div className="relative site-container">
          <Reveal className="text-center max-w-4xl mx-auto">
            <span className={`legacy-float mx-auto flex items-center justify-center w-16 h-16 rounded-full ${MEDAL} ring-4 ring-white text-[#7a0f14] shadow-[0_14px_26px_-10px_rgba(150,95,0,0.8)]`} aria-hidden="true">
              <Crown size={30} strokeWidth={1.8} />
            </span>
            <div className="mt-5"><Label>Awards & Honours</Label></div>
            <h2 className="mt-3 font-bold text-3xl sm:text-5xl lg:text-6xl leading-tight text-[#14183a]" style={SERIF}>
              The Crown of <span className="text-[#98141a]">Honours</span>
            </h2>
            <p className="mt-5 text-lg sm:text-2xl italic text-[#98141a]" style={SERIF}>
              We never worked for an award. We worked for the child – and the honours came looking for us.
            </p>
            <span className="mt-5 mx-auto flex items-center justify-center gap-2" aria-hidden="true">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#c9962c]" />
              <span className="w-2 h-2 rotate-45 bg-[#c9962c]" />
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#c9962c]" />
            </span>
            <p className="mt-5 text-sm sm:text-base leading-relaxed text-slate-700">
              ACHARIYA began at the dawn of the millennium, humble in origins and lofty in aspirations. Twenty-five years later,
              national and international bodies, the country&apos;s leading media houses and thousands of trusting families have all
              said the same thing in different words: this work matters.
            </p>
            <p className="mt-3 text-sm sm:text-base font-semibold leading-relaxed text-[#14183a]">
              Every honour here belongs to a student who dared, a teacher who cared and a parent who trusted.
            </p>
          </Reveal>
        </div>
      </section>

      {/* A story written in numbers */}
      <section className="relative overflow-hidden py-12 sm:py-14 text-white bg-[radial-gradient(ellipse_at_center,#1d2760_0%,#121a48_60%,#0c1236_100%)]">
        {[8, 24, 42, 60, 78, 92].map((x, i) => (
          <span key={x} className="cta-spark pointer-events-none absolute bottom-0 rounded-full bg-[#f2cf63] shadow-[0_0_8px_2px_rgba(242,207,99,0.5)]" style={{ left: `${x}%`, width: 3, height: 3, animationDelay: `${-i * 1.5}s`, animationDuration: `${8 + (i % 3)}s` }} aria-hidden="true" />
        ))}
        <div className="relative site-container">
          <Reveal className="text-center"><Label light>A Story Written in Numbers</Label></Reveal>
          <ul className="mt-9 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {NUMBERS.map((n, i) => (
              <Reveal as="li" key={n.label} delay={i * 0.1} className="group relative rounded-2xl p-[1.5px] bg-[linear-gradient(150deg,#f0cf7a_0%,#8f6c22_45%,#e3b64a_100%)] shadow-[0_24px_44px_-22px_rgba(0,0,0,0.8)] transition-transform duration-300 hover:-translate-y-1.5">
                <div className="relative h-full overflow-hidden rounded-[calc(1rem-1.5px)] bg-[linear-gradient(160deg,#242e6b_0%,#161e50_55%,#111840_100%)] px-4 py-7 text-center">
                  <span className="pointer-events-none absolute -top-16 -left-10 w-3/4 h-40 rotate-[-18deg] bg-gradient-to-b from-white/[0.09] to-transparent" aria-hidden="true" />
                  <span className={`relative block font-bold text-4xl sm:text-5xl lining-nums ${GOLD_TEXT}`} style={SERIF}>{n.value}</span>
                  <span className="relative mt-2 block text-xs sm:text-sm font-semibold uppercase tracking-wide text-white/85">{n.label}</span>
                  <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent" style={{ animationDelay: `${i * 1.1}s` }} aria-hidden="true" />
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Eight jewels conferred on the Founder */}
      <section className="relative overflow-hidden py-12 sm:py-16 text-white bg-[radial-gradient(ellipse_at_20%_0%,#b3262c_0%,#98141a_45%,#7a0f14_100%)]">
        <span className="cta-glow pointer-events-none absolute -right-24 -top-24 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(242,207,99,0.2)_0%,transparent_65%)]" aria-hidden="true" />
        <div className="relative site-container">
          <Reveal className="text-center max-w-3xl mx-auto">
            <Label light>Eight Jewels</Label>
            <h2 className="mt-3 font-bold text-2xl sm:text-4xl lg:text-5xl leading-tight" style={SERIF}>
              Conferred on <span className={GOLD_TEXT}>Dr. J. Arawindhan Ji</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/85">Founder &amp; Chief Mentor, ACHARIYA</p>
          </Reveal>
          <ol className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10">
            {JEWELS.map((j, i) => (
              <Reveal as="li" key={j.award} delay={(i % 4) * 0.08} className="group relative rounded-2xl p-[1.5px] bg-[linear-gradient(150deg,#fff0a8_0%,#c9962c_40%,#8f6c22_65%,#f0cf7a_100%)] shadow-[0_24px_44px_-24px_rgba(40,0,0,0.9)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_0_28px_rgba(240,191,60,0.4)]">
                <div className="relative h-full overflow-hidden rounded-[calc(1rem-1.5px)] bg-[linear-gradient(160deg,#8a1218_0%,#6d0d12_100%)] px-5 pt-10 pb-6 text-center">
                  <span className="pointer-events-none absolute inset-2 rounded-xl border border-[#e3b64a]/25" aria-hidden="true" />
                  <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent" style={{ animationDelay: `${i * 0.9}s` }} aria-hidden="true" />
                  <h3 className="relative font-bold text-lg leading-snug" style={SERIF}>{j.award}</h3>
                  <span className="relative mx-auto mt-3 block h-[2px] w-10 rounded-full bg-gradient-to-r from-[#fff0a8] to-[#c9962c] transition-all duration-500 group-hover:w-16" aria-hidden="true" />
                  <p className="relative mt-3 text-xs sm:text-[13px] font-medium text-[#f6dc8f]">{j.by}</p>
                </div>
                <span className={`absolute z-10 -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full ${MEDAL} ring-[3px] ring-[#7a0f14] text-[#7a0f14] flex items-center justify-center shadow-[0_6px_12px_-4px_rgba(0,0,0,0.7)] transition-transform duration-500 group-hover:rotate-[360deg]`} aria-hidden="true">
                  <Gem size={18} strokeWidth={2} />
                </span>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-10 text-center">
            <Link href="/founder" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#f6dc8f] to-[#c9962c] text-[#14183a] font-bold text-sm px-6 py-3 shadow-lg transition-transform hover:-translate-y-0.5">
              Meet the Founder <ChevronRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Honours by category */}
      <section className="relative overflow-hidden py-12 sm:py-16 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_60%,#f9f1e1_100%)]">
        <Star className="hidden lg:block left-[4%] top-[12%]" delay={0.4} />
        <Star className="hidden lg:block right-[4%] top-[50%]" delay={1.2} />
        <div className="relative site-container">
          <Reveal className="text-center">
            <Label>Recognition</Label>
            <h2 className="mt-3 font-bold text-2xl sm:text-4xl lg:text-5xl leading-tight text-[#14183a]" style={SERIF}>
              Honoured by the <span className="text-[#98141a]">World and the Nation</span>
            </h2>
          </Reveal>
          <div className="mt-12 grid md:grid-cols-2 gap-x-6 gap-y-12">
            {GROUPS.map((g, i) => (
              <Reveal key={g.title} delay={(i % 2) * 0.12} className="group relative rounded-3xl p-[2px] bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_30%,#c9962c_55%,#f0cf7a_80%,#c9962c_100%)] shadow-[0_26px_48px_-26px_rgba(120,60,0,0.6)] transition-all duration-500 hover:-translate-y-1.5">
                <div className="relative h-full overflow-hidden rounded-[calc(1.5rem-2px)] bg-[linear-gradient(160deg,#ffffff_0%,#fffaf0_100%)] px-6 sm:px-8 pt-12 pb-7">
                  <g.icon size={130} strokeWidth={1} className="pointer-events-none absolute -right-6 -bottom-6 text-[#c9962c]/[0.08] transition-transform duration-500 group-hover:scale-110" aria-hidden="true" />
                  <h3 className="relative font-bold text-xl sm:text-2xl leading-tight text-[#14183a]" style={SERIF}>{g.title}</h3>
                  <span className="relative mt-3 block h-[3px] w-12 rounded-full bg-gradient-to-r from-[#f2cf63] to-[#c9962c] transition-all duration-500 group-hover:w-20" aria-hidden="true" />
                  <ul className="relative mt-4 space-y-2.5">
                    {g.items.map((item) => (
                      <li key={item} className="flex gap-3 text-sm sm:text-[15px] leading-snug text-slate-700">
                        <Award size={18} className="mt-0.5 shrink-0 text-[#b3262c]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <span className={`absolute z-10 -top-7 left-7 w-14 h-14 rounded-full ${MEDAL} ring-4 ring-white text-[#7a0f14] flex items-center justify-center shadow-[0_10px_20px_-8px_rgba(150,95,0,0.8)] transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110`} aria-hidden="true">
                  <g.icon size={26} strokeWidth={1.8} />
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Campus spotlight */}
      <section className="relative overflow-hidden py-12 sm:py-16 text-white bg-[radial-gradient(ellipse_at_20%_0%,#2a3270_0%,#14183a_60%,#0e1130_100%)]">
        <div className="relative site-container">
          <Reveal className="text-center max-w-3xl mx-auto">
            <Label light>Campus Spotlight</Label>
            <h2 className="mt-3 font-bold text-2xl sm:text-4xl leading-tight" style={SERIF}>
              ACHARIYA Bala Siksha Mandir, <span className={GOLD_TEXT}>Thengaithittu</span>
            </h2>
          </Reveal>
          <div className="mt-10 grid lg:grid-cols-[1fr_1fr_1fr_1.3fr] sm:grid-cols-3 gap-5">
            {SPOTLIGHT.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.1} className="group rounded-2xl bg-white/[0.06] ring-1 ring-[#e3b64a]/40 p-6 transition-all hover:bg-white/10 hover:ring-[#f0cf7a]">
                <span className={`flex items-center justify-center w-11 h-11 rounded-full ${MEDAL} text-[#14183a]`} aria-hidden="true">
                  <School size={20} strokeWidth={1.9} />
                </span>
                <h3 className="mt-4 font-bold text-base sm:text-lg leading-snug">{s.title}</h3>
                <p className="mt-1.5 text-sm text-[#f0cf7a]">{s.by}</p>
              </Reveal>
            ))}
            <Reveal delay={0.3} className="sm:col-span-3 lg:col-span-1 rounded-2xl p-[1.5px] bg-[linear-gradient(150deg,#fff0a8_0%,#c9962c_40%,#8f6c22_65%,#f0cf7a_100%)]">
              <div className="h-full rounded-[calc(1rem-1.5px)] bg-[linear-gradient(160deg,#8a1218_0%,#6d0d12_100%)] p-6">
                <span className={`flex items-center justify-center w-11 h-11 rounded-full ${MEDAL} text-[#7a0f14]`} aria-hidden="true">
                  <GraduationCap size={22} strokeWidth={1.9} />
                </span>
                <h3 className="mt-4 font-bold text-base sm:text-lg">JEE Main 2026, Phase 1</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {JEE.map((p) => (
                    <li key={p} className="rounded-full bg-[#14183a] ring-1 ring-[#e8b531]/60 px-3 py-1.5 text-sm font-bold text-white">
                      <span className="text-[#fad000] lining-nums">{p}</span> <span className="text-xs font-semibold text-white/75">percentile</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

// Closing line
export function HonoursClosing() {
  return (
    <section className="pb-12 sm:pb-16">
      <Reveal className="site-container">
        <blockquote className="relative mx-auto max-w-3xl rounded-[2rem] bg-[linear-gradient(100deg,#7a0f14_0%,#98141a_45%,#b3262c_100%)] px-8 sm:px-14 py-8 text-center text-white shadow-[0_24px_50px_-24px_rgba(122,15,20,0.9)] ring-2 ring-[#e8b531]/70">
          <Quote className="absolute -top-5 left-8 w-10 h-10 rotate-180 text-[#e8b531] fill-[#e8b531]" aria-hidden="true" />
          <span className="absolute inset-0 overflow-hidden rounded-[2rem] pointer-events-none" aria-hidden="true"><span className="ll-shine absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/20 to-transparent" style={{ animationDelay: "2s" }} /></span>
          <p className="relative text-lg sm:text-2xl italic" style={SERIF}>
            Awards honour what has been done. ACHARIYA honours <span className="font-bold text-[#fad000]">what is still possible in every child.</span>
          </p>
        </blockquote>
      </Reveal>
    </section>
  );
}
