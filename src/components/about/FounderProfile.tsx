import React from "react";
import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  Globe,
  GraduationCap,
  Presentation,
  Settings,
  Target,
  Trophy,
  Users,
} from "lucide-react";
import LeadershipStats from "./LeadershipStats";
import { LeadershipPhilosophy } from "./LegacySections";
import AwardEmblem, { type EmblemType } from "./AwardEmblems";
import AboutHero from "./AboutHero";
import SideAnimation, { SideSparks } from "./SideAnimation";
import { CreamDecor } from "@/components/beyond-academics/PremiumKit";
import { FlowArt, StageArt } from "@/components/beyond-academics/StageArt";
import { assetImg } from "@/data/assetImages";

const founderPhoto = assetImg("md/chief-mentor-portrait.webp");

// Scroll-in entrance for a card in a row of `cols`: the first swings in from the left, the last from the right,
// the ones between rise from below (see .he-enter in globals.css; ScrollEnter on the page starts each one in view)
const enter = (i: number, cols: number) => `he-enter ${i % cols === 0 ? "he-enter-0" : i % cols === cols - 1 ? "he-enter-2" : "he-enter-1"}`;
const enterDelay = (i: number, cols: number) => ({ animationDelay: `${(i % cols) * 0.12}s` });

const MAROON = "text-[#98141a]";

const CREDENTIALS = [
  { icon: GraduationCap, title: "25 Years", text: "in Education" },
  { icon: Settings, title: "Engineer", text: "(Mechanical)" },
  { icon: Trophy, title: "Architect", text: "Dasavadani Curriculum" },
];

const IMPACT = [
  { icon: Users, stat: "10,000+", unit: "Parents", href: "/academics/academic-initiatives/wow-in-me", title: "WOW Parenting Programme", text: "Directly engaged and empowered 10,000+ parents, strengthening parent–child alignment and learning outcomes." },
  { icon: Target, stat: "9", unit: "Centres", href: "/academics", title: "Heguru Centres", text: "9 centres are running, with expansion planned through 21 new strategic partnerships across regions." },
  { icon: Presentation, stat: "500+", unit: "Doctors Trained", href: "/colleges", title: "Professional Development", text: "Trained 500+ doctors and 10,000+ engineers and teachers, extending ACHARIYA’s impact across higher education, healthcare and professional sectors." },
  { icon: Trophy, stat: "600+", unit: "World Records", href: "/awards", title: "Student Achievement", text: "600+ world records, 300+ national champions and 1,000+ state-level champions across the ACHARIYA ecosystem." },
];


const AWARDS: { name: string; by: string; note: string; emblem: EmblemType }[] = [
  { emblem: "holistic", name: "Holistic Education Award", by: "News7, Aatral Migu Asiriyar Virudhugal 2026", note: "Recognising his work in holistic education." },
  { emblem: "trendsetter", name: "Trendsetter Award", by: "Times Interact", note: "Honouring his leadership in setting new directions in education." },
  { emblem: "eduIcon", name: "Edu Icon Award", by: "The Times of India", note: "Recognising his contribution to the education sector." },
  { emblem: "swachh", name: "Swachh Puraskar Award", by: "", note: "Honouring his contribution to society." },
  { emblem: "ratna", name: "Rashtriya Ratna Award", by: "Global Economic Council", note: "Recognising his service in education and leadership." },
  { emblem: "sadbhavana", name: "Indira Gandhi Sadbhavana Award", by: "Global Economic Council", note: "Honouring his contribution to social development." },
  { emblem: "educator", name: "Best Educator Award", by: "Youth Peace Centre, Puducherry", note: "Recognising his dedication to teaching and learning." },
  { emblem: "youth", name: "Outstanding Youth Award in Academics & Leadership", by: "Junior Chamber International (JCI), India", note: "Honouring his leadership in academics." },
  { emblem: "alumnus", name: "Alumnus of the Decade Award", by: "Infinite Thoughts Journal", note: "Recognising his achievements as an alumnus." },
];

// Book stack drawn in code so it stays sharp at any size and its title stays real text.

export function FounderHero() {
  return <AboutHero label="Leadership • Vision • Excellence" title="Founder & Chief Mentor" subtitle="Dr. J. Arawindhan, Founder, Chief Mentor and Managing Director." trail={[{ label: "About Us", href: "/about" }]} current="Founder & Chief Mentor" photo="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033425/banner-founder_eo5ywx.webp" photoPosition="object-[80%_30%]" />;
}

// Full profile of the Founder, from the "Founder & Chief Mentor" content document.
export default function FounderProfile() {
  return (
    <>
      {/* Founder profile */}
      <section id="profile" className="relative isolate overflow-hidden pt-12 pb-8 lg:pt-16 lg:pb-12 scroll-mt-28 bg-[radial-gradient(ellipse_at_50%_30%,#ffffff_0%,#fdf8ef_55%,#f7ead2_100%)]">
        {/* Red corners and the moving gold backdrop, as on the other inner pages */}
        <CreamDecor id="profile-decor" bottom={false} className="-z-10" />
        <FlowArt id="profile-flow" lines={false} className="-z-10" />
        {/* Animated gold medals down both sides, as on the Academics pages */}
        <StageArt tone="medal" kind="trophy" className="aw-float left-[3%] top-[18%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="star" className="sg-bob right-[3%] top-[18%] w-16 h-16" delay="-0.8s" />
        <StageArt tone="medal" kind="cap" className="sg-bob left-[4%] top-[66%] w-14 h-14" delay="-1.6s" />
        <StageArt tone="medal" kind="book" className="aw-float right-[4%] top-[66%] w-14 h-14" delay="-2.4s" />
        {/* Stars and sparks in the space on both sides */}
        {[false, true].map((flip) => (
          <div key={String(flip)} className={`hidden min-[1400px]:block pointer-events-none absolute inset-y-0 w-[calc((100%-var(--site-width))/2)] overflow-hidden ${flip ? "right-0 -scale-x-100" : "left-0"}`} aria-hidden="true">
            <SideSparks rise={520} pace={1.5} />
          </div>
        ))}
        <div className="relative site-container grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none lg:mr-3">
              {/* Offset gold arch behind the photo */}
              <span className="absolute inset-0 translate-x-3 translate-y-3 [border-radius:50%_50%_32px_32px/48%_48%_32px_32px] bg-gradient-to-br from-[#f0cf7a] to-[#c9962c] opacity-40" aria-hidden="true" />
              {/* Gold arch frame */}
              <div className="relative [border-radius:50%_50%_32px_32px/48%_48%_32px_32px] bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)] p-[5px] shadow-[0_34px_60px_-26px_rgba(120,80,0,0.75)]">
                <div className="[border-radius:50%_50%_27px_27px/48%_48%_27px_27px] bg-white p-[5px]">
                  <div className="relative aspect-[20/21] overflow-hidden [border-radius:50%_50%_22px_22px/48%_48%_22px_22px]">
                    <Image
                      src={founderPhoto}
                      alt="Dr. J. Arawindhan, Founder, Chief Mentor and Managing Director of ACHARIYA World Class Education"
                      fill
                      sizes="(min-width: 1024px) 40vw, 90vw"
                      className="object-cover object-[50%_30%]"
                      priority
                    />
                  </div>
                </div>
              </div>
              {/* 25 Years seal */}
              <span className="legacy-float absolute top-[12%] -right-1 sm:-right-5 w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
                <span className="cv-spin absolute inset-0 rounded-full border-2 border-dashed border-[#c9962c]" aria-hidden="true" />
                <span className="w-[80px] h-[80px] sm:w-[94px] sm:h-[94px] rounded-full bg-[radial-gradient(circle_at_35%_28%,#27306f,#14183a_75%)] ring-[3px] ring-[#e8b531] shadow-[0_14px_24px_-10px_rgba(20,24,58,0.8)] text-center flex flex-col items-center justify-center">
                  <span className="font-bold text-3xl sm:text-4xl leading-none lining-nums text-[#f0cf7a]" style={{ fontFamily: "var(--font-founder), serif" }}>25</span>
                  <span className="mt-0.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.18em] text-white">Years</span>
                </span>
              </span>
              {/* Ribbon across the foot of the photo */}
              <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-[#e8b531] bg-[linear-gradient(140deg,#b3262c_0%,#98141a_60%,#7a0f14_100%)] px-5 sm:px-6 py-2 text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-white shadow-[0_12px_22px_-10px_rgba(120,0,8,0.8)]">
                Leadership • Vision • Excellence
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-10 bg-gradient-to-r from-transparent to-[#c9962c]" />
              <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#14183a]">Founder &amp; Chief Mentor</span>
              <span className="h-[2px] w-10 bg-gradient-to-l from-transparent to-[#c9962c]" />
            </div>
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-3 font-bold uppercase whitespace-nowrap min-[400px]:text-3xl leading-tight tracking-wide bg-[linear-gradient(180deg,#b3262c_0%,#98141a_55%,#7a0f14_100%)] bg-clip-text text-transparent">Dr. J. Arawindhan</h2>
            <p className="mt-2 font-bold text-[#14183a] text-base sm:text-lg">Founder, Chief Mentor &amp; Managing Director</p>
            <p className="text-sm sm:text-base text-slate-600">ACHARIYA World Class Education</p>
            <span className="mt-4 block h-[3px] w-16 rounded-full bg-gradient-to-r from-[#e3b64a] to-[#c9962c]" aria-hidden="true" />
            <div className="mt-4 space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
              <p>
                Dr. J. Arawindhan is the Founder, Chief Mentor and Managing Director of ACHARIYA World Class Education. He
                brings <strong className={`font-bold ${MAROON}`}>25 years of leadership</strong> in the education sector, and has built a high-impact education ecosystem since
                2000. The name ACHARIYA means <strong className={`font-bold ${MAROON}`}>“Guru”</strong>.
              </p>
              <p>
                A <strong className={`font-bold ${MAROON}`}>Mechanical Engineer</strong> by training, he brings a structured, systems-oriented approach to institutional
                leadership and educational innovation. His vision was to build a future-ready, value-driven education
                ecosystem.
              </p>
            </div>
            {/* His own website, opened in a new tab */}
            <a href="https://arawindhan.com" target="_blank" rel="noopener noreferrer" className="group relative overflow-hidden mt-5 inline-flex items-center gap-2.5 rounded-full bg-[linear-gradient(180deg,#b51c22_0%,#7a0f14_100%)] px-6 py-3 text-sm font-bold text-white ring-1 ring-[#e8b531] shadow-[0_14px_26px_-12px_rgba(122,15,20,0.9)] transition-all hover:-translate-y-0.5">
              <span className="ll-shine absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent" aria-hidden="true" />
              <Globe size={17} className="relative text-[#f6d77a]" aria-hidden="true" />
              <span className="relative">Visit arawindhan.com</span>
              <ArrowRight size={16} className="relative transition-transform group-hover:translate-x-1" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {CREDENTIALS.map((c, i) => (
                <li key={c.title} style={enterDelay(i, 3)} className={`${enter(i, 3)} relative group flex items-center gap-2 xl:gap-3 rounded-2xl border border-[#e6cf9a] bg-[linear-gradient(180deg,#ffffff_0%,#fffaf1_100%)] p-2.5 xl:p-3 shadow-[0_16px_30px_-22px_rgba(120,80,0,0.6)] transition-all duration-300 hover:-translate-y-1 hover:border-[#d4a437]`}>
                  <span className="w-10 h-10 xl:w-12 xl:h-12 shrink-0 rounded-full p-[2px] bg-[linear-gradient(135deg,#fff0a8_0%,#e8b531_45%,#a86a05_100%)]">
                    <span className="w-full h-full rounded-full bg-[radial-gradient(circle_at_35%_28%,#27306f,#14183a_75%)] text-[#f0cf7a] flex items-center justify-center">
                      <c.icon size={22} strokeWidth={1.7} className="transition-transform duration-300 group-hover:scale-110" />
                    </span>
                  </span>
                  <span className="leading-tight min-w-0">
                    <span className="block font-bold text-sm text-[#14183a]">{c.title}</span>
                    <span className="block text-xs text-slate-600">{c.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Growth under his leadership */}
      <section className="relative overflow-hidden py-8 lg:py-10 bg-[radial-gradient(ellipse_at_center,#1b2556_0%,#111a44_60%,#0c1336_100%)] text-white">
        <SideAnimation className="hidden sm:block w-[30%]" zoneClassName="w-[55%]" />
        <div className="relative site-container">
          <div className="grid lg:grid-cols-[auto_1fr] gap-5 lg:gap-12 items-start">
            <div>
              <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] font-bold uppercase leading-tight tracking-wide">
                Growth Under
                <br />
                <span className="text-[#e3b64a]">His Leadership</span>
              </h2>
              <span className="mt-4 block h-[3px] w-16 rounded-full bg-[#e3b64a]" aria-hidden="true" />
            </div>
            <p className="text-sm sm:text-base text-white/90 leading-relaxed lg:pl-12 lg:border-l lg:border-[#e3b64a]/70">
              Under his strategic direction, ACHARIYA has grown into a network of 43 schools and 3 college streams. ACHARIYA Schools have
              transformed tens of thousands of students through a structured blend of academics, skills and holistic
              development.
            </p>
          </div>
          <LeadershipStats />
        </div>
      </section>

      {/* Beyond the classroom */}
      <section className="relative isolate overflow-hidden pt-6 pb-8 lg:pt-8 lg:pb-12 bg-[radial-gradient(ellipse_at_50%_30%,#ffffff_0%,#fdf8ef_55%,#f7ead2_100%)]">
        {/* Moving gold backdrop behind the content, in place of the old swirl image */}
        <CreamDecor id="founder-decor" className="-z-10" />
        <FlowArt id="founder-flow" lines={false} className="-z-10" />
        {/* Animated gold medals down both sides, as on the Academics pages */}
        <StageArt tone="medal" kind="lotus" className="aw-float left-[3%] top-[18%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="bulb" className="sg-bob right-[3%] top-[18%] w-16 h-16" delay="-0.8s" />
        <StageArt tone="medal" kind="badge" className="sg-bob left-[4%] top-[66%] w-14 h-14" delay="-1.6s" />
        <StageArt tone="medal" kind="shield" className="aw-float right-[4%] top-[66%] w-14 h-14" delay="-2.4s" />
        {/* Stars and sparks in the space on both sides */}
        {[false, true].map((flip) => (
          <div key={String(flip)} className={`hidden min-[1400px]:block pointer-events-none absolute inset-y-0 w-[calc((100%-var(--site-width))/2)] overflow-hidden ${flip ? "right-0 -scale-x-100" : "left-0"}`} aria-hidden="true">
            <SideSparks rise={520} pace={1.5} />
          </div>
        ))}
        <div className="relative site-container">
          <div className="text-center">
            <span className="mb-3 flex items-center justify-center gap-3" aria-hidden="true">
              <span className="h-[2px] w-14 bg-gradient-to-r from-transparent to-[#c9962c]" />
              <span className="w-2.5 h-2.5 rotate-45 bg-gradient-to-br from-[#f0cf7a] to-[#c9962c]" />
              <span className="h-[2px] w-14 bg-gradient-to-l from-transparent to-[#c9962c]" />
            </span>
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] font-bold uppercase leading-tight tracking-wide text-[#14183a]">
              A Vision That Goes Beyond
              <br />
              <span className={MAROON}>the Classroom</span>
            </h2>
          </div>
          <div className="mt-8 sm:mt-10 grid lg:grid-cols-2 gap-4 sm:gap-5">
            {IMPACT.map((item, i) => (
              // Gold frame around a maroon figure panel and the white text panel
              <Link
                key={item.title}
                href={item.href}
                style={enterDelay(i, 2)}
                className={`${enter(i, 2)} relative group block rounded-2xl p-[1.5px] bg-[linear-gradient(145deg,#f0cf7a_0%,#e6cf9a_45%,#c9962c_100%)] shadow-[0_20px_40px_-26px_rgba(120,80,0,0.7)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_46px_-22px_rgba(120,80,0,0.8)]`}
              >
                <span className="relative h-full flex flex-col sm:flex-row overflow-hidden rounded-[calc(1rem-1.5px)] bg-[linear-gradient(180deg,#ffffff_0%,#fffaf1_100%)]">
                  <span className="relative overflow-hidden sm:w-[150px] shrink-0 flex sm:flex-col items-center justify-center gap-3 sm:gap-1 px-4 py-4 text-center bg-[radial-gradient(ellipse_at_30%_0%,#b3262c_0%,#98141a_50%,#7a0f14_100%)] text-white">
                    <item.icon size={120} strokeWidth={1.1} className="pointer-events-none absolute -right-7 -bottom-8 text-white/[0.09]" aria-hidden="true" />
                    <item.icon size={22} strokeWidth={1.8} className="relative shrink-0 text-[#f0cf7a]" aria-hidden="true" />
                    <span className="relative font-bold text-2xl sm:text-3xl leading-tight lining-nums bg-[linear-gradient(180deg,#ffe28a_0%,#f0bf3c_60%,#d99a1c_100%)] bg-clip-text text-transparent" style={{ fontFamily: "var(--font-founder), serif" }}>{item.stat}</span>
                    <span className="relative text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-white/90">{item.unit}</span>
                  </span>
                  <span className="flex-1 flex items-center gap-3 p-4 sm:p-5">
                    <span className="flex-1">
                      <span className="block font-bold text-lg sm:text-xl text-[#14183a]" style={{ fontFamily: "var(--font-founder), serif" }}>{item.title}</span>
                      <span className="mt-1.5 block h-[2px] w-8 rounded-full bg-[#d4a437] transition-all duration-500 group-hover:w-16" aria-hidden="true" />
                      <span className="mt-2 block text-sm text-slate-600 leading-relaxed">{item.text}</span>
                    </span>
                    <span className="w-9 h-9 shrink-0 rounded-full bg-[#fbeed3] text-[#98141a] flex items-center justify-center transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#98141a] group-hover:text-[#f0cf7a]">
                      <ArrowRight size={16} />
                    </span>
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Dasavadani curriculum */}
      <section className="pb-8 lg:pb-12">
        <div className="site-container">
          <div className="relative overflow-hidden rounded-3xl lg:pr-[37%] xl:pr-[35%] bg-[linear-gradient(110deg,#7a0f14_0%,#98141a_55%,#7a0f14_100%)] text-white p-6 sm:p-10 shadow-[0_24px_50px_-24px_rgba(120,0,8,0.7)]">
            <span className="pointer-events-none absolute right-40 -top-10 w-72 h-72 rounded-full bg-[#e3b64a]/20 blur-3xl" aria-hidden="true" />
            <div className="relative flex flex-col sm:flex-row gap-5">
              <span className="w-16 h-16 shrink-0 rounded-full ring-2 ring-[#e3b64a] text-[#e3b64a] flex items-center justify-center">
                <BookOpen size={30} strokeWidth={1.5} />
              </span>
              <div>
                <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] font-bold uppercase tracking-wide">The Dasavadani Curriculum</h2>
                <div className="mt-3 space-y-3 text-sm sm:text-base text-white/90 leading-relaxed">
                  <p>
                    Dr. J. Arawindhan is the architect of the proprietary Dasavadani multiple-intelligence-based curriculum. It is
                    implemented across ACHARIYA Schools, WOW Programmes and Heguru Centres. It brings together academics,
                    leadership, creativity, physical development and life skills, and reflects his vision of holistic education.
                  </p>
                  <p>
                    He has led international academic collaborations and pioneered initiatives such as WOW Schooling, which
                    focuses on student well-being and joyful learning. He continues to lead ACHARIYA with a focus on measurable
                    outcomes, institutional growth, innovation and long-term educational impact.
                  </p>
                </div>
                <Link href="/academics/curriculum" className="mt-4 inline-flex items-center gap-2 font-bold text-sm text-[#f0cf7a] underline underline-offset-4 hover:gap-3 transition-all">
                  Explore the Curriculum <ChevronRight size={16} />
                </Link>
              </div>
            </div>
            {/* Book photo: below the text on small screens, fading into the panel on large ones */}
            <div className="relative mt-6 -mx-6 -mb-6 sm:-mx-10 sm:-mb-10 aspect-[248/228] lg:aspect-auto lg:m-0 lg:absolute lg:inset-y-0 lg:right-0 lg:w-[36%] xl:w-[34%] [mask-image:linear-gradient(180deg,transparent,#000_18%)] lg:[mask-image:linear-gradient(90deg,transparent,#000_30%)]">
              <Image
                src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033411/08_The_Dasavadani_Curriculum_Book_Stack_movg5z.webp"
                alt="The Dasavadani Curriculum book"
                fill
                sizes="(min-width: 1024px) 34vw, 100vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="relative overflow-hidden pt-8 pb-8 lg:pt-10 lg:pb-12 bg-[radial-gradient(ellipse_at_top,#b3262c_0%,#98141a_45%,#7a0f14_100%)]">
        <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#e3b64a] to-transparent" aria-hidden="true" />
        <span className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#e3b64a] to-transparent" aria-hidden="true" />
        {/* Stars and sparks in the space on both sides */}
        {[false, true].map((flip) => (
          <div key={String(flip)} className={`hidden min-[1400px]:block pointer-events-none absolute inset-y-0 w-[calc((100%-var(--site-width))/2)] overflow-hidden ${flip ? "right-0 -scale-x-100" : "left-0"}`} aria-hidden="true">
            <SideSparks rise={600} pace={1.6} />
          </div>
        ))}
        <div className="relative site-container">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-[2px] w-10 sm:w-14 bg-gradient-to-r from-transparent to-[#e3b64a]" />
              <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#f0cf7a]">Recognition</span>
              <span className="h-[2px] w-10 sm:w-14 bg-gradient-to-l from-transparent to-[#e3b64a]" />
            </div>
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-3 font-bold uppercase tracking-wide text-white">
              Awards &amp; <span className="text-[#f0cf7a]">Honours</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/75">
              His contributions to education, leadership and social development have been recognised with several honours.
            </p>
          </div>
          <ul className="mt-8 sm:mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {AWARDS.map((a, i) => (
              <li key={a.name} style={enterDelay(i, 3)} className={`${enter(i, 3)} relative`}>
                {/* Certificate plaque: gold corner brackets grow into a full frame on hover */}
                <div className="aw-plaque ll-lift group relative flex h-full flex-col xl:flex-row items-center gap-4 overflow-hidden rounded-xl border border-[#e3b64a]/40 bg-[linear-gradient(135deg,rgba(255,255,255,0.13)_0%,rgba(255,255,255,0.03)_100%)] p-5 text-center xl:text-left shadow-[0_22px_40px_-24px_rgba(0,0,0,0.9)]">
                  <span
                    className="ll-shine absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#f0cf7a]/20 to-transparent"
                    style={{ animationDelay: `${i * 1.1}s` }}
                    aria-hidden="true"
                  />
                  <span className="relative flex shrink-0 items-center justify-center gap-0.5">
                    <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014856/laurel-left_nngvz4.webp" alt="" width={52} height={82} className="aw-laurel-left w-7 h-auto" />
                    <span className="relative">
                      <span className="aw-glow absolute -inset-3 rounded-full bg-[radial-gradient(circle,rgba(250,208,0,0.5)_0%,transparent_68%)]" style={{ animationDelay: `${i * 0.4}s` }} aria-hidden="true" />
                      <span className="ll-icon relative block">
                        <AwardEmblem type={a.emblem} />
                      </span>
                    </span>
                    <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014858/laurel-right_qqvevj.webp" alt="" width={52} height={82} className="aw-laurel-right w-7 h-auto" />
                  </span>
                  <div className="relative min-w-0">
                    <h3 className="font-bold text-lg leading-snug text-white">{a.name}</h3>
                    {a.by && <p className="mt-1 text-[11px] font-semibold uppercase leading-snug tracking-[0.08em] text-[#f0cf7a]">{a.by}</p>}
                    <p className="mt-1.5 text-sm text-white/80 leading-relaxed">{a.note}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <LeadershipPhilosophy />
    </>
  );
}

// Closing call to action, shown after the profile.
export function FounderCTA() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_12%_0%,#b3262c_0%,#98141a_42%,#7a0f14_100%)] text-white py-8 lg:py-12">
      {/* Campus tinted red, fading in from the middle of the band */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[45%] opacity-20 lg:opacity-50 mix-blend-luminosity [mask-image:linear-gradient(270deg,#000_35%,transparent),linear-gradient(180deg,transparent,#000_45%)] [mask-composite:intersect] [-webkit-mask-composite:source-in]">
        <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796021454/cta-building_qtgxqb.webp" alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover object-[50%_75%]" />
      </div>
      <div className="relative site-container text-center">
        <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] font-bold uppercase tracking-wide">
          Inspired by a Vision. Empowered to <span className="text-[#f2cf63]">Achieve.</span>
        </h2>
        <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base text-white/90 leading-relaxed">
          Be a part of the ACHARIYA learning ecosystem that creates confident, compassionate and future-ready global citizens.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <Link href="/about" className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-b from-[#f6dc8f] to-[#c9962c] ring-1 ring-[#fff0b8]/60 text-[#14183a] font-bold text-sm px-7 py-3.5 shadow-[0_10px_22px_-8px_rgba(60,0,0,0.7)] transition-transform hover:-translate-y-0.5">
            Explore ACHARIYA <ChevronRight size={16} />
          </Link>
          <Link href="/#find-campuses" className="inline-flex items-center gap-2 rounded-lg ring-1 ring-white/85 hover:bg-white/10 text-white font-bold text-sm px-7 py-3.5 transition-colors">
            Discover Our Institutions <ChevronRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
