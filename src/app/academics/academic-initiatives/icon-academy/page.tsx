import CardReveal from "@/components/ui/CardReveal";
import Image from "next/image";
import Link from "next/link";
import { Activity, ArrowRight, BookOpenText, Brain, Calculator, Eye, Leaf, MessagesSquare, Music, PersonStanding, Quote, Search, Shapes, Sparkle, Sprout, Trophy, UserRound, Users } from "lucide-react";
import AboutHero from "@/components/about/AboutHero";
import { pageSerif } from "@/components/about/PageHero";
import { GOLD_BORDER, IVORY } from "@/components/home/PremiumParts";
import SparklesBg from "@/components/awards/Sparkles";
import FaqAccordion from "@/components/awards/FaqAccordion";
import Reveal from "@/components/ui/Reveal";
import { PAGE_BANNERS } from "@/data/pageBanners";
import iconAcademyLogo from "@/assets/images/assosiates-logo/ICON-ACADEMY-Banner-png.webp";
import jaihoLogo from "@/assets/images/assosiates-logo/JAIHO.webp";
import { ICON_ACADEMY_FAQS } from "@/data/pageFaqs";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, faqSchema, pageMeta, webPageSchema } from "@/lib/seo";
import GroupNavBand from "@/components/ui/GroupNavBand";
import GroupMoreBand from "@/components/ui/GroupMoreBand";
import { INITIATIVES_GROUP, INITIATIVES_GROUP_ICON, INITIATIVE_ICONS } from "@/data/initiatives";
import { StageArt } from "@/components/beyond-academics/StageArt";

// Content from the ACHARIYA core content, "5. Academic Initiatives – ICON Academy and JAIHO" (the ICON Academy part)

const PATH = "/academics/academic-initiatives/icon-academy";

export const metadata = pageMeta({
  title: "ICON Academy | Where Every Intelligence Finds Its Stage | ACHARIYA",
  description:
    "ICON Academy is ACHARIYA's flagship initiative for nurturing the multiple intelligences of every student, with specialised programmes under each intelligence and the Dasavadhani Club.",
  path: PATH,
});

const SERIF = { fontFamily: "var(--font-founder), serif" };
const RED_MEDAL = "bg-[radial-gradient(circle_at_40%_30%,#d23a40_0%,#a8161d_55%,#6e0b10_100%)] ring-[3px] ring-[#f0cf7a] text-[#fbe7b0] shadow-[0_8px_16px_-6px_rgba(110,11,16,0.8)]";
const LAUREL = "/images/rankings/laurel-left-v2.webp";
const GOLD_TEXT = "bg-[linear-gradient(180deg,#ffe28a_0%,#f0bf3c_60%,#d99a1c_100%)] bg-clip-text text-transparent";

const INTELLIGENCES = [
  { icon: BookOpenText, name: "Linguistic" },
  { icon: Calculator, name: "Logical-Mathematical" },
  { icon: Shapes, name: "Spatial" },
  { icon: PersonStanding, name: "Bodily-Kinesthetic" },
  { icon: Music, name: "Musical" },
  { icon: Users, name: "Interpersonal" },
  { icon: UserRound, name: "Intrapersonal" },
  { icon: Leaf, name: "Naturalistic" },
];

// "Specialised programmes under each intelligence let a child discover a strength, develop it and display it."
const PATHWAY = [
  { icon: Search, word: "Discover", text: "a strength" },
  { icon: Sprout, word: "Develop", text: "it" },
  { icon: Trophy, word: "Display", text: "it" },
];

const DASAVADHANI = [
  { icon: Brain, label: "Memory" },
  { icon: Eye, label: "Concentration" },
  { icon: Activity, label: "Mental Agility" },
];

export default function IconAcademyPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={webPageSchema({ title: "ICON Academy – Where Every Intelligence Finds Its Stage", description: "ACHARIYA's flagship initiative for nurturing the multiple intelligences of every student, and the Dasavadhani Club.", path: PATH, about: ["Multiple intelligences","Dasavadhani"] })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Academics", path: "/academics" }, { name: "ICON Academy", path: PATH }])} />
      <AboutHero
        {...PAGE_BANNERS[PATH]}
        label="Academic Initiatives"
        title="ICON Academy"
        subtitle="Where Every Intelligence Finds Its Stage"
        trail={[{ label: "Academics", href: "/academics" }]}
        current="ICON Academy"
      />
      <GroupNavBand group={INITIATIVES_GROUP} page={INITIATIVES_GROUP.pages.find((p) => p.slug === "icon-academy")!} icons={INITIATIVE_ICONS} groupIcon={INITIATIVES_GROUP_ICON} />

      {/* Introduction */}
      <section className="relative overflow-hidden pt-8 pb-8 lg:pt-10 lg:pb-14 bg-[radial-gradient(ellipse_at_50%_30%,#ffffff_0%,#fdf8ef_55%,#f7ead2_100%)]">
        {/* Red corners with gold arcs at the top */}
        <svg viewBox="0 0 1440 240" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 w-full h-28 sm:h-40" aria-hidden="true">
          <defs>
            <linearGradient id="ic-red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6e0b10" /><stop offset="1" stopColor="#a8161d" /></linearGradient>
            <linearGradient id="ic-gold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff0a8" /><stop offset="0.35" stopColor="#d9a21b" /><stop offset="0.7" stopColor="#fff4c2" /><stop offset="1" stopColor="#d9a21b" /></linearGradient>
            <linearGradient id="ic-fadel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e8b531" /><stop offset="1" stopColor="#e8b531" stopOpacity="0" /></linearGradient>
            <linearGradient id="ic-fader" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#e8b531" /><stop offset="1" stopColor="#e8b531" stopOpacity="0" /></linearGradient>
          </defs>
          <path d="M0 0H330C220 30 110 70 0 140Z" fill="url(#ic-red)" />
          <path d="M0 150C110 80 230 34 370 0" fill="none" stroke="url(#ic-gold)" strokeWidth="7" />
          <path d="M0 175C130 100 260 50 430 0" fill="none" stroke="url(#ic-fadel)" strokeWidth="2" />
          <path d="M1440 0H1110C1220 30 1330 70 1440 140Z" fill="url(#ic-red)" />
          <path d="M1440 150C1330 80 1210 34 1070 0" fill="none" stroke="url(#ic-gold)" strokeWidth="7" />
          <path d="M1440 175C1310 100 1180 50 1010 0" fill="none" stroke="url(#ic-fader)" strokeWidth="2" />
        </svg>
        {/* Faint flowing gold lines */}
        <svg viewBox="0 0 1440 900" preserveAspectRatio="none" className="hidden md:block pointer-events-none absolute inset-0 w-full h-full opacity-60" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <path key={k} d={`M0 ${420 + k * 14}C360 ${330 + k * 14} 760 ${540 + k * 14} 1440 ${370 + k * 14}`} fill="none" stroke="#e8c97a" strokeOpacity="0.35" strokeWidth="1" />
          ))}
        </svg>
        <SparklesBg />
        <div className="relative site-container">
          <Reveal className="relative text-center max-w-[72rem] mx-auto lg:px-28">
            <Image src={LAUREL} alt="" width={246} height={342} className="aw-sway hidden lg:block pointer-events-none absolute left-0 top-24 h-32 w-auto" aria-hidden="true" />
            <Image src={LAUREL} alt="" width={246} height={342} style={{ animationDelay: "-2.5s" }} className="aw-sway hidden lg:block pointer-events-none absolute right-0 top-24 h-32 w-auto -scale-x-100" aria-hidden="true" />
            <span className="mb-5 flex items-center justify-center gap-4">
              <span className="h-[2px] w-16 sm:w-32 bg-gradient-to-r from-transparent to-[#c9962c]" aria-hidden="true" />
              <span className="aw-float rounded-2xl bg-white px-5 py-3 ring-2 ring-[#e8b531] shadow-[0_16px_30px_-16px_rgba(120,80,0,0.8)]">
                <Image src={iconAcademyLogo} alt="ICON Academy logo" className="h-14 sm:h-16 w-auto object-contain" />
              </span>
              <span className="h-[2px] w-16 sm:w-32 bg-gradient-to-l from-transparent to-[#c9962c]" aria-hidden="true" />
            </span>
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] font-bold lg:whitespace-nowrap leading-tight text-[#14183a]" style={SERIF}>
              Where Every Intelligence <em className="text-[#98141a]" style={SERIF}>Finds Its Stage</em>
            </h2>
            <p className="mt-3 text-base sm:text-xl italic text-[#98141a]" style={SERIF}>
              No child is weak. Every child is intelligent in a different way.
            </p>
            <span className="mt-5 mx-auto flex items-center justify-center gap-2" aria-hidden="true">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#c9962c]" />
              <span className="w-2 h-2 rotate-45 bg-[#c9962c]" />
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#c9962c]" />
            </span>
          </Reveal>

          <div className="mt-8 lg:mt-10 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center max-w-[76rem] mx-auto">
            <CardReveal from="left">
              <div className="group relative rounded-[1.6rem] bg-white p-2 shadow-[0_26px_50px_-24px_rgba(120,60,0,0.6)] ring-1 ring-[#ecd9ae]">
                <div className="relative aspect-[10/3] overflow-hidden rounded-[1.2rem]">
                  <Image src="/images/05 Be a Part of the ACHARIYA Journey.webp" alt="ACHARIYA campus courtyard with arched corridors" fill sizes="(min-width: 1024px) 580px, 92vw" className="object-cover transition-transform duration-[1500ms] group-hover:scale-105" />
                  <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent" aria-hidden="true" />
                </div>
                <svg viewBox="0 0 200 60" preserveAspectRatio="none" className="pointer-events-none absolute right-2 bottom-2 z-10 w-3/5 h-8 rounded-br-[1.2rem]" aria-hidden="true">
                  <path d="M200 0C150 30 90 50 0 60H200Z" fill="#98141a" />
                  <path d="M200 8C150 36 90 54 10 60" fill="none" stroke="#e8b531" strokeWidth="5" />
                  <path d="M200 20C160 42 110 56 50 60" fill="none" stroke="#fff0a8" strokeWidth="1.5" />
                </svg>
              </div>
            </CardReveal>
            <Reveal from="right" delay={0.1} className="relative border-l-[2px] border-[#e8b531] pl-12 sm:pl-16">
              <span className="absolute -left-[38px] top-0 flex items-center justify-center w-[4.75rem] h-[4.75rem] rounded-full bg-[radial-gradient(circle_at_50%_35%,#fffdf6_0%,#fbeccb_60%,#f0d391_100%)] ring-[3px] ring-[#e8b531] text-[#7a0f14] shadow-[0_6px_14px_-6px_rgba(150,95,0,0.8)]" aria-hidden="true">
                <Sparkle size={34} strokeWidth={1.8} />
              </span>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                ICON Academy is ACHARIYA&apos;s <strong className="font-bold text-[#98141a]">flagship initiative</strong> for
                nurturing the multiple intelligences of every student – linguistic, logical-mathematical, spatial,
                bodily-kinesthetic, musical, interpersonal, intrapersonal and naturalistic.
              </p>
              <p className="mt-4 text-base sm:text-lg text-slate-700 leading-relaxed">
                Specialised programmes under each intelligence let a child{" "}
                <strong className="font-bold text-[#98141a]">discover a strength, develop it and display it</strong>.
              </p>
            </Reveal>
          </div>

          {/* The eight intelligences */}
          <ul className="mt-10 lg:mt-16 grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-12 sm:gap-x-5 max-w-[76rem] mx-auto">
            {INTELLIGENCES.map((n, i) => (
              <CardReveal as="li" key={n.name} delay={(i % 4) * 0.12} className={`group relative rounded-2xl p-[1.5px] shadow-[0_22px_40px_-24px_rgba(120,80,0,0.7)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_0_26px_rgba(240,191,60,0.4),0_26px_44px_-24px_rgba(120,80,0,0.75)] ${GOLD_BORDER}`}>
                <div className={`relative h-full overflow-hidden rounded-[calc(1rem-1.5px)] px-4 pt-11 pb-10 text-center ${IVORY}`}>
                  <span className="pointer-events-none absolute inset-y-0 left-0 w-1/4 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/80 to-transparent transition-transform duration-1000 group-hover:translate-x-[520%]" aria-hidden="true" />
                  <h3 className="relative font-bold text-base sm:text-lg leading-snug text-[#14183a]" style={SERIF}>{n.name}</h3>
                  <span className="relative mx-auto mt-2 block h-[3px] w-8 rounded-full bg-gradient-to-r from-[#f2cf63] to-[#c9962c] transition-all duration-500 group-hover:w-14" aria-hidden="true" />
                  <svg viewBox="0 0 300 60" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-8" aria-hidden="true">
                    <defs>
                      <linearGradient id={`ic-card-${i}`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e8b531" stopOpacity="0" /><stop offset="0.4" stopColor="#f6d77a" /><stop offset="1" stopColor="#d9a21b" /></linearGradient>
                    </defs>
                    <path d="M0 52C100 50 200 34 300 6V60H0Z" fill={`url(#ic-card-${i})`} />
                    <path d="M60 60C150 54 230 40 300 22V60Z" fill="#98141a" />
                  </svg>
                </div>
                <span className={`absolute z-10 -top-7 left-1/2 -translate-x-1/2 flex items-center justify-center w-14 h-14 rounded-full ring-4 transition-transform duration-700 group-hover:rotate-[360deg] ${RED_MEDAL}`} aria-hidden="true">
                  <n.icon size={24} strokeWidth={1.9} />
                </span>
              </CardReveal>
            ))}
          </ul>

          {/* Discover, develop, display */}
          <div className="relative mt-10 lg:mt-16 max-w-[76rem] mx-auto">
          <span className="aw-float hidden xl:block pointer-events-none absolute -left-10 2xl:-left-72 top-0 w-80 h-40" aria-hidden="true">
            <Image src="/images/icon-academy/cap-books.webp" alt="" fill sizes="300px" className="object-contain mix-blend-multiply [mask-image:radial-gradient(closest-side,#000_88%,transparent_100%)]" />
          </span>
          <span style={{ animationDelay: "-2s" }} className="aw-float hidden xl:block pointer-events-none absolute -right-12 2xl:-right-72 -top-16 w-80 h-64" aria-hidden="true">
            <Image src="/images/icon-academy/child-star.webp" alt="" fill sizes="300px" className="object-contain mix-blend-multiply [mask-image:radial-gradient(closest-side,#000_88%,transparent_100%)]" />
          </span>
          <div className="relative flex flex-wrap items-start justify-center gap-3 sm:gap-8">
            {PATHWAY.map((s, i) => (
              <CardReveal key={s.word} delay={i * 0.2} className="flex items-start gap-3 sm:gap-6">
                <span className="flex flex-col items-center gap-2 text-center">
                  <span style={{ animationDelay: `${-i * 1.2}s` }} className={`aw-float flex items-center justify-center w-20 h-20 rounded-full ring-4 ${RED_MEDAL}`} aria-hidden="true">
                    <s.icon size={32} strokeWidth={1.8} />
                  </span>
                  <span className="mt-1 font-bold text-xl sm:text-2xl text-[#14183a]" style={SERIF}>{s.word}</span>
                  <span className="-mt-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#98141a]">{s.text}</span>
                </span>
                {i < PATHWAY.length - 1 && (
                  <ArrowRight className="mt-7 w-8 h-8 sm:w-12 sm:h-12 text-[#e8b531]" strokeWidth={2} aria-hidden="true" />
                )}
              </CardReveal>
            ))}
          </div>
          </div>
        </div>
      </section>

      {/* The Dasavadhani Club */}
      <section className="relative overflow-hidden pt-8 pb-8 lg:pt-14 lg:pb-14 text-white bg-[radial-gradient(ellipse_at_top,#2a3270_0%,#14183a_60%,#0e1130_100%)]">
        {/* Gold waves on the top and bottom edges */}
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 w-full h-8 sm:h-12" aria-hidden="true">
          <defs>
            <linearGradient id="dv-gold" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff0a8" />
              <stop offset="0.3" stopColor="#d9a21b" />
              <stop offset="0.6" stopColor="#fff4c2" />
              <stop offset="1" stopColor="#d9a21b" />
            </linearGradient>
          </defs>
          <path d="M0 0H1440V14C1080 48 360 -6 0 34Z" fill="#f7ead2" />
          <path d="M0 34C360 -6 1080 48 1440 14" fill="none" stroke="url(#dv-gold)" strokeWidth="5" />
        </svg>
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-8 sm:h-12" aria-hidden="true">
          <path d="M0 60H1440V26C1080 66 360 -6 0 46Z" fill="#ffffff" />
          <path d="M0 46C360 -6 1080 66 1440 26" fill="none" stroke="url(#dv-gold)" strokeWidth="5" />
        </svg>
        {/* Red and gold ribbons in the corners */}
        <svg viewBox="0 0 1440 500" preserveAspectRatio="none" className="hidden md:block pointer-events-none absolute inset-0 w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="dv-sweep" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff4c2" />
              <stop offset="0.5" stopColor="#e8b531" />
              <stop offset="1" stopColor="#c9962c" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="dv-sweep-r" x1="1" y1="0" x2="0" y2="0">
              <stop offset="0" stopColor="#fff4c2" />
              <stop offset="0.5" stopColor="#e8b531" />
              <stop offset="1" stopColor="#c9962c" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 0H420C270 30 120 90 0 190Z" fill="#98141a" />
          <path d="M0 150C120 70 250 22 380 0H0Z" fill="#b3262c" opacity="0.7" />
          <path d="M0 205C130 100 280 32 450 0" fill="none" stroke="url(#dv-sweep)" strokeWidth="10" />
          <path d="M0 225C140 120 300 48 500 0" fill="none" stroke="url(#dv-sweep)" strokeWidth="2" opacity="0.8" />
          <path d="M1440 500H1020C1170 470 1320 410 1440 310Z" fill="#98141a" />
          <path d="M1440 350C1320 430 1190 478 1060 500H1440Z" fill="#b3262c" opacity="0.7" />
          <path d="M1440 295C1310 400 1160 468 990 500" fill="none" stroke="url(#dv-sweep-r)" strokeWidth="10" />
          <path d="M1440 275C1300 380 1140 452 940 500" fill="none" stroke="url(#dv-sweep-r)" strokeWidth="2" opacity="0.8" />
        </svg>
        <span className="hidden lg:block pointer-events-none absolute left-0 bottom-0 w-[38%] h-40 bg-[radial-gradient(#e8b531_1px,transparent_1.4px)] [background-size:9px_9px] [mask-image:radial-gradient(ellipse_at_20%_100%,#000_10%,transparent_65%)] opacity-50" aria-hidden="true" />
        <span className="hidden lg:block pointer-events-none absolute right-0 top-0 w-[30%] h-32 bg-[radial-gradient(#e8b531_1px,transparent_1.4px)] [background-size:9px_9px] [mask-image:radial-gradient(ellipse_at_90%_0%,#000_10%,transparent_65%)] opacity-40" aria-hidden="true" />
        <StageArt tone="medal" kind="brain" className="hidden xl:block aw-float left-[5%] top-[22%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="puzzle" className="hidden xl:block ce-spin left-[8%] top-[62%] w-12 h-12" delay="0s" />
        <StageArt tone="medal" kind="thought" className="hidden xl:block au-note right-[6%] top-[24%] w-16 h-16" delay="-1s" />
        <StageArt tone="medal" kind="star" className="hidden xl:block aw-float right-[9%] top-[64%] w-12 h-12" delay="-2s" />
        {[8, 24, 42, 60, 78, 92].map((x, i) => (
          <span key={x} className="cta-spark pointer-events-none absolute bottom-0 rounded-full bg-[#f2cf63] shadow-[0_0_8px_2px_rgba(242,207,99,0.5)]" style={{ left: `${x}%`, width: 3, height: 3, animationDelay: `${-i * 1.5}s`, animationDuration: `${8 + (i % 3)}s` }} aria-hidden="true" />
        ))}
        <div className="relative site-container">
          <Reveal className="relative text-center max-w-[52rem] mx-auto sm:px-24">
            <Image src={LAUREL} alt="" width={246} height={342} className="aw-sway hidden sm:block pointer-events-none absolute left-0 top-10 h-24 lg:h-32 w-auto" aria-hidden="true" />
            <Image src={LAUREL} alt="" width={246} height={342} style={{ animationDelay: "-2.5s" }} className="aw-sway hidden sm:block pointer-events-none absolute right-0 top-10 h-24 lg:h-32 w-auto -scale-x-100" aria-hidden="true" />
            <span className="mb-3 flex items-center justify-center gap-3 text-[#f6c945]" aria-hidden="true">
              <span className="h-[2px] w-16 sm:w-32 bg-gradient-to-r from-transparent to-[#e8b531]" />
              <Brain size={46} strokeWidth={1.6} className="fill-[#f6c945]/40 drop-shadow-[0_0_8px_rgba(246,201,69,0.5)]" />
              <span className="h-[2px] w-16 sm:w-32 bg-gradient-to-l from-transparent to-[#e8b531]" />
            </span>
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] font-bold leading-tight" style={SERIF}>
              The <span className={GOLD_TEXT}>Dasavadhani Club</span>
            </h2>
            <span className="mt-4 mx-auto flex items-center justify-center gap-2" aria-hidden="true">
              <span className="h-[2px] w-24 sm:w-36 bg-gradient-to-r from-transparent to-[#e8b531]" />
              <span className="w-2.5 h-2.5 rotate-45 bg-gradient-to-br from-[#fff0a8] to-[#c9962c]" />
              <span className="h-[2px] w-24 sm:w-36 bg-gradient-to-l from-transparent to-[#e8b531]" />
            </span>
            <p className="mt-4 text-sm sm:text-base text-white/85 leading-relaxed">
              The Dasavadhani Club adds a rare Indian art: attending to many tasks at once, which sharpens:
            </p>
          </Reveal>
          <ul className="mt-9 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 max-w-[40rem] mx-auto">
            {DASAVADHANI.map((d, i) => (
              <CardReveal as="li" key={d.label} delay={i * 0.12} className="group flex flex-col items-center gap-3 rounded-2xl border-[1.5px] border-[#f0c35a] shadow-[0_0_22px_rgba(240,191,60,0.35),inset_0_0_18px_rgba(240,191,60,0.15)] bg-[linear-gradient(170deg,rgba(255,255,255,0.10)_0%,rgba(40,30,90,0.35)_100%)] px-3 py-5 text-center text-base font-bold leading-snug text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#f0cf7a] hover:shadow-[0_0_24px_rgba(240,191,60,0.3)]">
                <span className="text-[#f6c945] drop-shadow-[0_0_8px_rgba(246,201,69,0.5)] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" aria-hidden="true">
                  <d.icon size={42} strokeWidth={1.5} />
                </span>
                {d.label}
              </CardReveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Quick answers, closing line and the other initiative */}
      <section className="relative overflow-hidden pt-8 lg:pt-12 pb-10 lg:pb-24 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_70%,#faf3e6_100%)]">
        <JsonLd data={faqSchema(ICON_ACADEMY_FAQS)} />
        <SparklesBg />
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-14 sm:h-24" aria-hidden="true">
          <defs>
            <linearGradient id="ic-fq-gold" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff0a8" />
              <stop offset="0.3" stopColor="#d9a21b" />
              <stop offset="0.6" stopColor="#fff4c2" />
              <stop offset="1" stopColor="#d9a21b" />
            </linearGradient>
          </defs>
          <path d="M0 120H1440V80C1080 10 360 10 0 80Z" fill="#98141a" />
          <path d="M0 80C360 10 1080 10 1440 80" fill="none" stroke="url(#ic-fq-gold)" strokeWidth="6" />
        </svg>

        <div className="relative site-container max-w-5xl">
          <span className="aw-float hidden xl:block pointer-events-none absolute -left-64 2xl:-left-96 top-24 w-60 h-60" aria-hidden="true">
            <Image src="/images/icon-academy/bulb-book-sketch.webp" alt="" fill sizes="300px" className="object-contain mix-blend-multiply [mask-image:radial-gradient(closest-side,#000_88%,transparent_100%)]" />
          </span>
          <span style={{ animationDelay: "-3s" }} className="aw-float hidden xl:block pointer-events-none absolute -right-64 2xl:-right-96 top-20 w-56 h-64" aria-hidden="true">
            <Image src="/images/icon-academy/cap-books-sketch.webp" alt="" fill sizes="300px" className="object-contain mix-blend-multiply [mask-image:radial-gradient(closest-side,#000_88%,transparent_100%)]" />
          </span>
          <Reveal className="text-center">
            <span className="mx-auto flex items-center justify-center w-11 h-11 rounded-full bg-[radial-gradient(circle_at_40%_30%,#d23a40_0%,#a8161d_55%,#6e0b10_100%)] ring-2 ring-[#f0cf7a] text-[#fbe7b0]" aria-hidden="true">
              <MessagesSquare size={20} strokeWidth={2} />
            </span>
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-3 flex items-center justify-center gap-4 font-bold uppercase tracking-wide text-[#14183a]" style={SERIF}>
              <span className="hidden sm:block h-[2px] w-16 bg-gradient-to-r from-transparent to-[#c9962c]" aria-hidden="true" />
              <span style={SERIF}>ICON Academy: <span className="text-[#98141a]">Quick Answers</span></span>
              <span className="hidden sm:block h-[2px] w-16 bg-gradient-to-l from-transparent to-[#c9962c]" aria-hidden="true" />
            </h2>
          </Reveal>
          <Reveal className="mt-7">
            <FaqAccordion faqs={ICON_ACADEMY_FAQS} />
          </Reveal>
        </div>

        <Reveal className="relative site-container mt-16 sm:mt-20 flex items-center justify-center gap-6">
          <span className="hidden lg:block h-[2px] flex-1 max-w-[12rem] bg-gradient-to-r from-transparent to-[#e8b531]" aria-hidden="true" />
          <blockquote className="relative w-full max-w-4xl rounded-[3rem] bg-[linear-gradient(100deg,#7a0f14_0%,#98141a_45%,#b3262c_100%)] px-8 sm:px-14 py-8 text-center text-white shadow-[0_24px_50px_-24px_rgba(122,15,20,0.9)] ring-[3px] ring-[#e8b531]">
            <Quote className="aw-float absolute -top-7 left-12 w-12 h-12 rotate-180 text-[#e8b531] fill-[#e8b531]" aria-hidden="true" />
            <span className="absolute inset-0 overflow-hidden rounded-[3rem] pointer-events-none" aria-hidden="true"><span className="ll-shine absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/20 to-transparent" style={{ animationDelay: "2s" }} /></span>
            <p className="relative text-lg sm:text-2xl italic" style={SERIF}>
              Together, ICON Academy and JAIHO raise Change-makers, Choice-makers and Chance-makers – students who do not wait
              for opportunities, but <span className="font-bold text-[#fad000]">create them.</span>
            </p>
          </blockquote>
          <span className="hidden lg:block h-[2px] flex-1 max-w-[12rem] bg-gradient-to-l from-transparent to-[#e8b531]" aria-hidden="true" />
        </Reveal>

        {/* The other initiative */}
        <CardReveal delay={0.15} className="relative site-container mt-8 lg:mt-10">
          <Link href="/academics/academic-initiatives/jaiho" className="group mx-auto flex max-w-3xl items-center gap-5 rounded-2xl p-[1.5px] bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_35%,#c9962c_65%,#f0cf7a_100%)] shadow-[0_18px_34px_-22px_rgba(120,60,0,0.65)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_26px_rgba(240,191,60,0.45)]">
            <span className="relative flex w-full items-center gap-5 overflow-hidden rounded-[calc(1rem-1.5px)] bg-white px-5 py-4">
              <span className="pointer-events-none absolute inset-y-0 left-0 w-1/4 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent via-[#fbeccb]/80 to-transparent transition-transform duration-1000 group-hover:translate-x-[520%]" aria-hidden="true" />
              <Image src={jaihoLogo} alt="" className="relative h-12 sm:h-14 w-auto shrink-0 object-contain" />
              <span className="relative flex-1 min-w-0">
                <span className="block text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#98141a]">Also an Academic Initiative</span>
                <span className="mt-0.5 block font-bold text-lg sm:text-xl text-[#14183a]" style={SERIF}>JAIHO</span>
                <span className="block text-sm text-slate-600">Journey to Achieve, Inspire, Harness Opportunities</span>
              </span>
              <span className={`relative shrink-0 flex items-center justify-center w-10 h-10 rounded-full transition-transform group-hover:translate-x-1 ${RED_MEDAL}`} aria-hidden="true">
                <ArrowRight size={18} />
              </span>
            </span>
          </Link>
        </CardReveal>
      </section>
      <GroupMoreBand group={INITIATIVES_GROUP} page={INITIATIVES_GROUP.pages.find((p) => p.slug === "icon-academy")!} icons={INITIATIVE_ICONS} />
    </main>
  );
}
