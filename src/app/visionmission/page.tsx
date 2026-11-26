import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Brain,
  Building2,
  ChevronRight,
  Dumbbell,
  Eye,
  GraduationCap,
  HeartHandshake,
  RefreshCw,
  Rocket,
  Search,
  PersonStanding,
  Sprout,
  Target,
  Trophy,
  Users,
} from "lucide-react";
import AboutHero from "@/components/about/AboutHero";
import Reveal from "@/components/ui/Reveal";
import { pageSerif } from "@/components/about/PageHero";
import { SideSparks } from "@/components/about/SideAnimation";
import JsonLd from "@/components/seo/JsonLd";
import { ORG_ID, absoluteUrl, breadcrumbSchema, pageMeta, webPageSchema } from "@/lib/seo";
import { CreamDecor } from "@/components/beyond-academics/PremiumKit";
import { FlowArt, StageArt } from "@/components/beyond-academics/StageArt";
import ScrollEnter from "@/components/ui/ScrollEnter";
import PageFaqs from "@/components/seo/PageFaqs";

// Scroll-in entrance for a card in a row of `cols`: the first swings in from the left, the last from the right,
// the ones between rise from below (see .he-enter in globals.css; ScrollEnter on the page starts each one in view)
const enter = (i: number, cols: number) => `he-enter ${i % cols === 0 ? "he-enter-0" : i % cols === cols - 1 ? "he-enter-2" : "he-enter-1"}`;

const pageTitle = "Vision and Mission | ACHARIYA World Class Education";
const pageDescription =
  "ACHARIYA's vision is to develop every child's physical, mental, intellectual, emotional and spiritual personality. Read our mission and motto.";

export const metadata = pageMeta({ title: pageTitle, description: pageDescription, path: "/visionmission" });


const STATEMENTS = [
  {
    icon: Eye,
    title: "Vision",
    lead: "To be the World Class Educational Institutions developing the physical, mental, intellectual, emotional and spiritual personality of every individual through empowering minds, enriching lives and enlivening them to celebrate life and be the cause for celebration.",
    tagsLabel: "We develop",
    tags: ["Physical", "Mental", "Intellectual", "Emotional", "Spiritual"],
    bg: "bg-[radial-gradient(ellipse_at_20%_0%,#b3262c_0%,#98141a_45%,#7a0f14_100%)]",
  },
  {
    icon: Target,
    title: "Mission",
    lead: "To Empower Minds and Enrich lives, by providing the best of the World Class infrastructure with opportunities for Educational, Vocational, Social, Cultural & Leadership development that promote learning Skills for the life-long personal and collaborative achievement and accomplishments through manifesting human potential to meet the diverse and changing needs of humanity.",
    tagsLabel: "Opportunities for",
    tags: ["Educational", "Vocational", "Social", "Cultural", "Leadership"],
    bg: "bg-[radial-gradient(ellipse_at_20%_0%,#2a3270_0%,#14183a_60%,#0e1130_100%)]",
  },
];

const MOTTO = [
  { icon: RefreshCw, word: "Change", text: "We make the right changes in every child’s physical, mental, intellectual, emotional and spiritual personality." },
  { icon: Sprout, word: "Evolve", text: "We help each child grow and excel in their own nature." },
  { icon: ArrowUpRight, word: "Transcend", text: "We raise every child to a higher life, and to become an Achariyan." },
];

// Wording for the next two lists comes from the design mockup, not the Vision & Mission document.
const FutureIcon = ({ className }: { className?: string }) => <GraduationCap className={className} strokeWidth={1.5} />;

const PROMISE = [
  { icon: LotusIcon, title: "Holistic Growth", text: "A balanced development of mind, body, heart and values for a complete and meaningful life." },
  { icon: PotentialIcon, title: "Individual Potential", text: "Identifying and nurturing the unique strengths, interests and talents in every child." },
  { icon: FutureIcon, title: "Future-Ready Learning", text: "Equipping learners with the skills, mindset and confidence to thrive in a changing world." },
];

const STEPS = [
  { icon: Search, title: "Discover Potential", text: "Understand each child’s unique abilities, interests and learning style." },
  { icon: Sprout, title: "Nurture Strengths", text: "Provide the right environment, mentoring and opportunities to grow." },
  { icon: Trophy, title: "Inspire Excellence", text: "Build confidence, discipline and a mindset to strive for the best." },
  { icon: Rocket, title: "Shape the Future", text: "Prepare responsible, value-driven, future-ready global citizens." },
];

const FOCUS = [
  { icon: PersonStanding, title: "Overall Development", text: "We promote the overall development of every child.", accent: "#98141a", mirror: true, place: "xl:col-start-1 xl:row-start-1" },
  { icon: BookOpen, title: "Love of Learning", text: "We encourage a lifelong love of learning.", accent: "#b45f06", mirror: true, place: "xl:col-start-1 xl:row-start-2" },
  { icon: Dumbbell, title: "Five Strengths", text: "We build physical, mental, social, emotional and spiritual strength.", accent: "#15803d", mirror: true, place: "xl:col-start-1 xl:row-start-3" },
  { icon: Users, title: "Team Spirit & Excellence", text: "We foster team spirit, and individual and group excellence.", accent: "#2743c9", place: "xl:col-start-3 xl:row-start-1" },
  { icon: Building2, title: "World Class Facilities", text: "We provide world class infrastructure and faculty.", accent: "#8a14c0", place: "xl:col-start-3 xl:row-start-2" },
  { icon: Brain, title: "Multiple Intelligences", text: "We bring up children with a focus on Multiple Intelligences.", accent: "#c2410c", place: "xl:col-start-3 xl:row-start-3" },
  { icon: HeartHandshake, title: "Human Values", text: "We inculcate human values that help students face life’s challenges and succeed in life.", accent: "#c01048", place: "sm:col-span-2 xl:col-span-1 xl:col-start-2 xl:row-start-3" },
];

function Label({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div className="flex items-center justify-center gap-3">
      <span className="h-[2px] w-10 sm:w-14 bg-[#d4a437]" />
      <span className={`text-xs sm:text-sm font-bold uppercase tracking-[0.2em] ${light ? "text-white" : "text-[#14183a]"}`}>{children}</span>
      <span className="h-[2px] w-10 sm:w-14 bg-[#d4a437]" />
    </div>
  );
}

// Fine maroon line icons for the Educational Promise
function LotusIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d="M24 10c5 5 6.500 12 0 22-6.500-10-5-17 0-22z" />
      <path d="M13 16c6 1 10 6 11 16-8-1-13-7-11-16z" />
      <path d="M35 16c-6 1-10 6-11 16 8-1 13-7 11-16z" />
      <path d="M4 25c6-1 12 1 20 7-8 4-16 2-20-7z" />
      <path d="M44 25c-6-1-12 1-20 7 8 4 16 2 20-7z" />
      <path d="M12 39c8 2 16 2 24 0" />
    </svg>
  );
}

function PotentialIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d="M24 2.500l1.900 4 4.400.6-3.200 3 .8 4.300-3.900-2.100-3.900 2.100.8-4.300-3.200-3 4.400-.6z" fill="currentColor" stroke="none" />
      <circle cx="24" cy="21" r="5.500" />
      <path d="M12 38c0-7.500 5-11.500 12-11.500S36 30.500 36 38" />
      <path d="M7 44h34M12 38h24M18 32l-3 6M30 32l3 6" />
    </svg>
  );
}

// Silky gold ribbon that sweeps in from the side of the Motto band
function GoldRibbon({ flip }: { flip?: boolean }) {
  const id = flip ? "vm-ribbon-r" : "vm-ribbon-l";
  return (
    <svg
      className={`vm-ribbon hidden lg:block pointer-events-none absolute top-0 h-[64%] w-[27%] ${flip ? "right-0 -scale-x-100" : "left-0"}`}
      viewBox="0 0 400 300"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f2c744" />
          <stop offset="55%" stopColor="#ffd968" />
          <stop offset="100%" stopColor="#d99a1c" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      {/* Fine fanned lines */}
      {Array.from({ length: 34 }, (_, i) => {
        const t = i / 33;
        const d = `M0 ${6 + t * 190}C${90 + t * 40} ${30 + t * 150} ${190 - t * 30} ${130 + t * 70} 300 276`;
        return (
          // Each line swings a little behind the one before it, so the fan moves like a wave
          <g key={i} className="vm-ribbon-line" style={{ animationDelay: `${i * -0.2}s` }}>
            <path
              d={d}
              stroke={`url(#${id})`}
              strokeOpacity={0.25 + 0.45 * Math.sin(t * Math.PI)}
              strokeWidth="0.7"
              vectorEffect="non-scaling-stroke"
            />
          </g>
        );
      })}
      {/* Bright core of the ribbon, swinging from where it meets the cards */}
      <path className="vm-ribbon-core" d="M-70 94L0 100C84 106 170 164 300 276C176 184 88 128 0 114L-70 108Z" fill={`url(#${id})`} />
    </svg>
  );
}

export default function VisionMissionPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", name: pageTitle, description: pageDescription, url: absoluteUrl("/visionmission"), about: { "@id": ORG_ID } }} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About Us", path: "/about" }, { name: "Vision and Mission", path: "/visionmission" }])} />
      <JsonLd data={webPageSchema({ title: String(metadata.title), description: String(metadata.description), path: String(metadata.alternates?.canonical), type: "AboutPage" })} />
      <ScrollEnter />
      <AboutHero
        label="Purpose • Promise • Possibility"
        title="Vision and Mission"
        subtitle="Why ACHARIYA exists, and who we help every child become."
        trail={[{ label: "About Us", href: "/about" }]}
        current="Vision and Mission"
        photo="/images/banner-vision-mission.webp"
        photoPosition="object-[85%_40%]"
      />

      {/* Vision and Mission */}
      {/* Page body on the same academic certificate background as Rankings & Records; it stays still while scrolling on desktop */}
      <div className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_50%_30%,#ffffff_0%,#fdf8ef_55%,#f7ead2_100%)]">
        {/* Moving gold backdrop behind the content, in place of the old swirl image */}
        <CreamDecor id="vm-decor" className="-z-10" />
        <FlowArt id="vm-flow" lines={false} className="-z-10" />
        {/* Animated gold medals down both sides, as on the Academics pages */}
        <StageArt tone="medal" kind="trophy" className="aw-float left-[3%] top-[18%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="star" className="sg-bob right-[3%] top-[18%] w-16 h-16" delay="-0.8s" />
        <StageArt tone="medal" kind="cap" className="sg-bob left-[4%] top-[66%] w-14 h-14" delay="-1.6s" />
        <StageArt tone="medal" kind="book" className="aw-float right-[4%] top-[66%] w-14 h-14" delay="-2.4s" />
      {/* Vision and Mission cards on plain cream, without the wave background */}
      <section className="relative pt-12 pb-8 lg:pt-20 lg:pb-12">
        <div className="site-container grid lg:grid-cols-2 gap-6 lg:gap-8">
          {STATEMENTS.map((s, i) => (
            // Gold frame around a rich colour card
            <div style={{ animationDelay: `${(i % 2) * 0.12}s` }} key={s.title} className={`${enter(i, 2)} relative rounded-3xl`}>
            <div
              className="group h-full rounded-3xl p-[2px] bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)] shadow-[0_30px_55px_-28px_rgba(60,20,0,0.85)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_38px_60px_-26px_rgba(120,80,0,0.9)]"
            >
              <article className={`relative h-full overflow-hidden rounded-[calc(1.5rem-2px)] ${s.bg} p-7 sm:p-10 flex flex-col text-white`}>
                {/* Fine inner frame */}
                <span className="pointer-events-none absolute inset-2.5 rounded-2xl border border-[#e3b64a]/30" aria-hidden="true" />
                {/* Rising gold sparks */}
                <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 overflow-hidden" aria-hidden="true">
                  <SideSparks rise={520} pace={1.4} stars={false} />
                </div>
                {/* Band of light that crosses on hover */}
                <span className="pointer-events-none absolute inset-y-0 left-0 w-1/4 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-1000 group-hover:translate-x-[500%]" aria-hidden="true" />

                <span className="relative w-16 h-16 sm:w-[72px] sm:h-[72px] shrink-0 rounded-full p-[3px] bg-[linear-gradient(135deg,#fff0a8_0%,#e8b531_45%,#a86a05_100%)] shadow-[0_12px_22px_-8px_rgba(0,0,0,0.7)]">
                  <span className="w-full h-full rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff8d6,#f0cf7a_70%)] text-[#14183a] flex items-center justify-center">
                    <s.icon className="w-8 h-8" strokeWidth={1.7} />
                  </span>
                </span>

                <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] relative mt-5 font-bold uppercase tracking-wide">
                  Our <span className="bg-[linear-gradient(180deg,#ffe28a_0%,#f0bf3c_60%,#d99a1c_100%)] bg-clip-text text-transparent">{s.title}</span>
                </h2>
                <span className="relative mt-3 block h-[3px] w-16 rounded-full bg-gradient-to-r from-[#fff0a8] to-[#c9962c]" aria-hidden="true" />

                <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/15 to-transparent" style={{ animationDelay: `${2 + i * 1.5}s` }} aria-hidden="true" />
                <p className="relative mt-5 mb-6 text-base sm:text-lg font-medium leading-relaxed">{s.lead}</p>

                {/* Key words from the statement above */}
                <div className="relative mt-auto pt-5 border-t border-[#e3b64a]/30">
                  <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-white/70">{s.tagsLabel}</span>
                  <ul className="mt-2.5 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <li key={t} className="rounded-full border border-[#e3b64a]/60 bg-white/[0.08] px-3 py-1 text-xs sm:text-[13px] font-semibold text-white">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </div>
            </div>
          ))}
        </div>
      </section>

      {/* Motto */}
      <section className="relative overflow-hidden pt-5 pb-8 lg:pt-6 lg:pb-12 text-white bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.018)_0,rgba(255,255,255,0.018)_1px,transparent_1px,transparent_7px),radial-gradient(ellipse_at_center,#1d2760_0%,#121a48_60%,#0c1236_100%)]">
        <GoldRibbon />
        <GoldRibbon flip />
        <div className="relative site-container">
          <Reveal className="text-center">
            <Label light>Our Motto</Label>
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-4 font-bold uppercase tracking-wide">
              <span className="bg-[linear-gradient(180deg,#ffe28a_0%,#f0bf3c_55%,#d99a1c_100%)] bg-clip-text text-transparent">Change : Evolve : Transcend</span>
            </h2>
            <p className="mt-5 max-w-3xl mx-auto text-sm sm:text-base font-medium text-white/90 leading-relaxed">
              At ACHARIYA, we make appropriate changes in every child’s physical, mental, intellectual, emotional and
              spiritual personality. We then develop and elevate them to lead a higher life, to excel in their own nature,
              and to become an Achariyan.
            </p>
          </Reveal>
          <div className="mt-8 lg:mt-12 grid md:grid-cols-3 gap-9 md:gap-6">
            {MOTTO.map((m, i) => (
              <div style={{ animationDelay: `${(i % 3) * 0.12}s` }} key={m.word} className={`${enter(i, 3)} relative h-full`}>
              <div
                className="group relative h-full rounded-2xl p-[1.5px] bg-[linear-gradient(150deg,#f0cf7a_0%,#8f6c22_45%,#e3b64a_100%)] shadow-[0_24px_44px_-22px_rgba(0,0,0,0.8)] transition-transform duration-300 hover:-translate-y-1.5"
              >
                <span className="absolute z-10 -top-4 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_55%,#b57f12_100%)] ring-2 ring-[#121a48] text-[#14183a] text-sm font-black flex items-center justify-center shadow-[0_6px_12px_-4px_rgba(0,0,0,0.7)]">
                  0{i + 1}
                </span>
                <div className="relative h-full overflow-hidden rounded-[calc(1rem-1.5px)] bg-[linear-gradient(160deg,#242e6b_0%,#161e50_55%,#111840_100%)] px-6 pt-10 pb-7 text-center">
                  {/* Glossy sheen across the top-left */}
                  <span className="pointer-events-none absolute -top-16 -left-10 w-3/4 h-40 rotate-[-18deg] bg-gradient-to-b from-white/[0.09] to-transparent" aria-hidden="true" />
                  <m.icon size={46} strokeWidth={2.2} className="relative mx-auto text-[#f2c744] drop-shadow-[0_3px_8px_rgba(242,199,68,0.35)] transition-transform duration-500 group-hover:scale-110" />
                  <h3 className="relative mt-3 font-bold uppercase text-xl sm:text-2xl tracking-wide">{m.word}</h3>
                  <p className="relative mt-2 text-sm sm:text-[15px] text-white/85 leading-relaxed">{m.text}</p>
                  <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent" style={{ animationDelay: `${i * 1.1}s` }} aria-hidden="true" />
                </div>
              </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Educational promise */}
      <section className="relative overflow-hidden pt-5 lg:pt-6">
        {/* Both sides: rising gold sparks, and swaying gold lines with light running along them */}
        {[false, true].map((flip) => (
          <div key={String(flip)} className={`hidden md:block pointer-events-none absolute inset-y-0 w-1/4 ${flip ? "right-0 -scale-x-100" : "left-0"}`} aria-hidden="true">
            <div className="absolute inset-y-0 left-0 w-[60%] overflow-hidden">
              <SideSparks rise={560} pace={1.5} />
            </div>
            <svg
              className="absolute bottom-0 left-0 w-full h-3/5 [mask-image:linear-gradient(90deg,#000_45%,transparent_100%)]"
              viewBox="0 0 300 300"
              preserveAspectRatio="none"
              fill="none"
            >
              {Array.from({ length: 14 }, (_, i) => {
                const d = `M0 ${20 + i * 20}C90 ${50 + i * 20} 190 ${150 + i * 12} 300 ${300 + i * 4}`;
                return (
                  <g key={i} className="growth-wave" style={{ animationDelay: `${i * -0.4}s` }}>
                    <path d={d} stroke="#d4a437" strokeOpacity={0.7 - i * 0.03} strokeWidth="1" vectorEffect="non-scaling-stroke" />
                    {i % 3 === 0 && (
                      <path d={d} pathLength={100} className="growth-light" stroke="#b98519" strokeWidth="1.6" strokeLinecap="round" style={{ animationDelay: `${i * -0.8}s` }} />
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        ))}
        <div className="relative site-container">
          <Reveal className="text-center">
            <Label>Our Educational Promise</Label>
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-4 font-bold uppercase leading-tight tracking-wide text-[#14183a]">
              More Than Education,
              <br />
              A <span className="text-[#98141a]">Complete Life Preparation</span>
            </h2>
            <p className="mt-4 max-w-3xl mx-auto text-sm sm:text-base font-medium text-[#14183a]/80 leading-relaxed">
              At ACHARIYA, education goes beyond academics. We nurture well-rounded individuals who are confident,
              compassionate, capable and ready for the opportunities of tomorrow.
            </p>
          </Reveal>
          <div className="mt-8 lg:mt-10 grid md:grid-cols-3 gap-9 md:gap-0">
            {PROMISE.map((p, i) => (
              <div style={{ animationDelay: `${(i % 3) * 0.12}s` }} key={p.title} className={`${enter(i, 3)} group relative text-center md:px-8`}>
                {i > 0 && (
                  <span className="hidden md:block absolute left-0 inset-y-2 w-[2px] bg-gradient-to-b from-transparent via-[#d4a437] to-transparent" aria-hidden="true" />
                )}
                <span className="legacy-float relative mx-auto w-[92px] h-[92px] rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffffff,#fbe9e4)] ring-1 ring-[#f3d9cf] text-[#98141a] flex items-center justify-center shadow-[0_14px_26px_-14px_rgba(150,40,20,0.55)]" style={{ animationDelay: `${i * 0.7}s` }}>
                  <p.icon className="w-12 h-12 transition-transform duration-500 group-hover:scale-110" />
                </span>
                <h3 className="mt-4 font-bold text-xl sm:text-2xl text-[#14183a]">{p.title}</h3>
                <p className="mt-2 max-w-xs mx-auto text-sm sm:text-[15px] text-slate-700 leading-relaxed">{p.text}</p>
              </div>
            ))}
          </div>
          {/* Campus illustration, blended into the page */}
          <Reveal className="mt-8 sm:mt-10 -mx-4 sm:-mx-[9%] [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent),linear-gradient(180deg,transparent,#000_16%)] [mask-composite:intersect] [-webkit-mask-composite:source-in]">
            <Image src="/images/09 More Than Education.webp" alt="Illustration of an ACHARIYA campus" width={2000} height={271} sizes="(min-width: 1280px) 1520px, 118vw" className="w-full h-auto mix-blend-multiply" />
          </Reveal>
        </div>
      </section>

      {/* What we focus on */}
      <section className="pt-8 pb-8 lg:pt-8 lg:pb-12">
        {/* Centre panel with the seven cards around it: three each side and the last one underneath */}
        <div className="site-container grid sm:grid-cols-2 xl:grid-cols-3 xl:auto-rows-fr gap-4 sm:gap-5">
          <Reveal className="relative overflow-hidden rounded-3xl p-[2px] sm:col-span-2 xl:col-span-1 xl:col-start-2 xl:row-start-1 xl:row-span-2 bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)]">
            <div className="relative h-full overflow-hidden rounded-[calc(1.5rem-2px)] bg-[radial-gradient(ellipse_at_50%_0%,#b3262c_0%,#98141a_45%,#7a0f14_100%)] px-6 py-8 flex flex-col items-center justify-center text-center text-white">
              <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                <SideSparks rise={340} stars={false} />
              </div>
              {/* Gold medal with a slowly turning ring */}
              <span className="relative w-28 h-28 flex items-center justify-center" aria-hidden="true">
                <span className="cv-spin absolute inset-0 rounded-full border-2 border-dashed border-[#f0cf7a]/70" />
                <span className="w-[88px] h-[88px] rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_50%,#b57f12_100%)] text-[#7a0f14] shadow-[0_12px_22px_-8px_rgba(0,0,0,0.7)] flex items-center justify-center font-bold text-4xl sm:text-5xl lg:text-6xl leading-none lining-nums" style={{ fontFamily: "var(--font-founder), serif" }}>
                  7
                </span>
              </span>
              <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] relative mt-4 font-bold uppercase leading-[1.15] tracking-wide">
                What We
                <br />
                <span className="bg-[linear-gradient(180deg,#ffe28a_0%,#f0bf3c_60%,#d99a1c_100%)] bg-clip-text text-transparent">Focus On</span>
              </h2>
              <span className="relative mt-3 block h-[3px] w-16 rounded-full bg-gradient-to-r from-[#fff0a8] to-[#c9962c]" aria-hidden="true" />
              <p className="relative mt-3 text-sm sm:text-base font-medium text-white/90">At ACHARIYA, our focus is on seven things.</p>
            </div>
          </Reveal>

          {FOCUS.map((f, i) => (
            <div
              key={f.title}
              style={{
                animationDelay: `${(i % 2) * 0.12}s`,
                ["--accent" as string]: f.accent,
                background: `linear-gradient(135deg, color-mix(in srgb, ${f.accent} 90%, white), ${f.accent} 50%, color-mix(in srgb, ${f.accent} 70%, black))`,
              }}
              className={`${enter(i, 2)} group relative overflow-hidden rounded-2xl p-5 flex items-center gap-4 text-white shadow-[0_18px_32px_-20px_var(--accent)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_26px_40px_-18px_var(--accent)] ${f.mirror ? "xl:flex-row-reverse xl:text-right" : ""} ${f.place}`}
            >
              {/* Large faint icon on the outer edge */}
              <f.icon size={120} strokeWidth={1.2} className={`pointer-events-none absolute -bottom-7 text-white/[0.12] transition-transform duration-500 group-hover:scale-110 ${f.mirror ? "-right-6 xl:right-auto xl:-left-6" : "-right-6"}`} aria-hidden="true" />
              {/* Band of light that crosses on hover */}
              <span className="pointer-events-none absolute inset-y-0 left-0 w-1/4 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-[500%]" aria-hidden="true" />
              <span className="relative w-14 h-14 shrink-0 rounded-full bg-white text-[var(--accent)] ring-4 ring-white/25 shadow-[0_10px_18px_-8px_rgba(0,0,0,0.6)] flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                <f.icon size={26} strokeWidth={1.9} />
              </span>
              <div className="relative">
                <h3 className="font-bold text-lg sm:text-xl leading-snug">{f.title}</h3>
                <p className="mt-1 text-sm font-medium text-white/90 leading-relaxed">{f.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How we bring the vision to life */}
      <section className="relative overflow-hidden pt-5 pb-8 lg:pt-6 lg:pb-12">
        {/* Fine gold contour lines in the upper corners */}
        {[false, true].map((flip) => (
          <svg
            key={String(flip)}
            className={`hidden md:block pointer-events-none absolute top-0 h-1/2 w-1/4 opacity-50 ${flip ? "right-0 -scale-x-100" : "left-0"}`}
            viewBox="0 0 300 200"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            {Array.from({ length: 10 }, (_, i) => (
              <path key={i} d={`M0 ${10 + i * 16}C90 ${20 + i * 12} 190 ${10 + i * 7} 300 ${-20 + i * 6}`} stroke="#d4a437" strokeOpacity={0.5 - i * 0.035} strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
            ))}
          </svg>
        ))}
        <div className="relative site-container">
          <Reveal className="text-center">
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] font-bold uppercase tracking-wide text-[#14183a]">
              How We Bring Our <span className="text-[#98141a]">Vision to Life</span>
            </h2>
            <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base font-medium text-[#14183a]/80 leading-relaxed">
              A structured and purposeful learning journey that transforms young learners into confident, capable and
              compassionate individuals.
            </p>
          </Reveal>
          <ol className="mt-10 lg:mt-16 grid sm:grid-cols-2 xl:grid-cols-4 gap-x-8 gap-y-14">
            {STEPS.map((s, i) => (
              <li style={{ animationDelay: `${(i % 4) * 0.12}s` }}
                key={s.title}
                className={`${enter(i, 4)} group relative rounded-3xl bg-[linear-gradient(160deg,#ffffff_0%,#fffaf2_100%)] ring-1 ring-[#f1e6d2] px-5 pt-14 pb-7 text-center shadow-[0_22px_44px_-26px_rgba(120,80,0,0.55)] transition-all duration-300 hover:-translate-y-1.5 hover:ring-[#d4a437] hover:shadow-[0_30px_54px_-26px_rgba(120,80,0,0.7)]`}
              >
                {/* Glossy gold medallion on the card's top edge */}
                <span className="legacy-float absolute -top-9 left-1/2 -ml-9 w-[72px] h-[72px]" style={{ animationDelay: `${i * 0.6}s` }}>
                  <span className="w-full h-full rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_50%,#a86a05_100%)] ring-[3px] ring-white text-[#fffbe6] shadow-[0_12px_22px_-8px_rgba(150,95,0,0.75)] flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                    <s.icon size={32} strokeWidth={2} className="drop-shadow-[0_1px_1px_rgba(90,50,0,0.7)]" />
                  </span>
                </span>
                <h3 className="font-bold text-xl sm:text-2xl leading-snug text-[#14183a]">{s.title}</h3>
                <p className="mt-2 text-sm sm:text-[15px] font-medium text-[#14183a]/70 leading-relaxed">{s.text}</p>
                {i < STEPS.length - 1 && (
                  <span className="hidden xl:flex absolute top-1/2 -right-[30px] -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_60%,#b57f12_100%)] text-white shadow-[0_6px_12px_-4px_rgba(150,95,0,0.8)] items-center justify-center" aria-hidden="true">
                    <ChevronRight size={16} strokeWidth={3} />
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      </div>


      {/* Call to action: text on maroon, campus photo behind a slanted edge */}
      <section className="relative overflow-hidden bg-[linear-gradient(110deg,#7a0f14,#98141a)] text-white">
        {/* Rising gold sparks and stars on the red side */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-full lg:w-[60%] overflow-hidden" aria-hidden="true">
          <SideSparks rise={360} pace={1.3} />
        </div>
        <div className="hidden lg:block absolute inset-y-0 right-0 w-[42%] [clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)]">
          <Image src="/images/infrastructure/ssv-villianur-campus.webp" alt="ACHARIYA Sri Sampourna Vidyalayam, a blue and yellow school building, seen from the front" fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover object-[55%_50%]" />
        </div>
        <Reveal className="relative site-container py-12 sm:py-14 lg:pr-[44%]">
          <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] font-bold uppercase leading-tight tracking-wide">
            Be a Part of the
            <br />
            <span className="text-[#e3b64a]">ACHARIYA Journey</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-white/90 leading-relaxed">
            Experience an education that develops character, capability and a great future for every child.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link href="/about" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#f0cf7a] to-[#c9962c] text-[#14183a] font-bold text-sm px-6 py-3 shadow-lg transition-transform hover:-translate-y-0.5">
              Explore ACHARIYA <ArrowRight size={16} />
            </Link>
            <Link href="/#find-campuses" className="inline-flex items-center gap-2 rounded-full ring-1 ring-white/80 hover:bg-white/10 text-white font-bold text-sm px-6 py-3 transition-colors">
              Discover Our Institutions <ArrowRight size={16} />
            </Link>
          </div>
        </Reveal>
      </section>
      <PageFaqs path="/visionmission" />
    </main>
  );
}
