import Image from "@/components/ui/SmartImage";
import { Bot, Brain, GraduationCap, Lightbulb, MessagesSquare, MonitorPlay, Quote, ShieldCheck, TrendingUp, Users } from "lucide-react";
import { GOLD_BORDER, IVORY } from "@/components/home/PremiumParts";
import PhotoSlider from "@/components/academics/PhotoSlider";
import AboutHero from "@/components/about/AboutHero";
import { pageSerif } from "@/components/about/PageHero";
import Reveal from "@/components/ui/Reveal";
import CountUp from "@/components/awards/CountUp";
import SparklesBg from "@/components/awards/Sparkles";
import { PAGE_BANNERS } from "@/data/pageBanners";
import FaqAccordion from "@/components/awards/FaqAccordion";
import { FACULTY_FAQS } from "@/data/pageFaqs";
import JsonLd from "@/components/seo/JsonLd";
import { FlowArt } from "@/components/beyond-academics/StageArt";
import ScrollEnter from "@/components/ui/ScrollEnter";
import { breadcrumbSchema, faqSchema, pageMeta, webPageSchema } from "@/lib/seo";

// Content from the ACHARIYA core content, "4. Faculty", and nothing else

export const metadata = pageMeta({
  title: "Faculty | Mentors Who Empower, Enliven and Enrich | ACHARIYA",
  description:
    "1,000+ ACHARIYA teachers, many with two decades at ACHARIYA, in a class ratio of 20 students to 1 teacher, trained and certified by the ACHARIYA Centre of Excellence.",
  path: "/academics/faculty",
});

const SERIF = { fontFamily: "var(--font-founder), serif" };
// Scroll-in entrance for a card in a row of `cols`: the first swings in from the left, the last from the right,
// the ones between rise from below (.he-enter in globals.css, started by ScrollEnter)
const enter = (i: number, cols: number) => `he-enter ${i % cols === 0 ? "he-enter-0" : i % cols === cols - 1 ? "he-enter-2" : "he-enter-1"}`;
const enterDelay = (i: number, cols: number) => ({ animationDelay: `${(i % cols) * 0.12}s` });
const RED_MEDAL = "bg-[radial-gradient(circle_at_40%_30%,#d23a40_0%,#a8161d_55%,#6e0b10_100%)] ring-[3px] ring-[#f0cf7a] text-[#fbe7b0] shadow-[0_8px_16px_-6px_rgba(110,11,16,0.8)]";
const LAUREL = "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032743/laurel-left-v2_spdos6.webp";
const GOLD_TEXT = "bg-[linear-gradient(180deg,#ffe28a_0%,#f0bf3c_60%,#d99a1c_100%)] bg-clip-text text-transparent";

// Photos showing teachers come first, then the laboratories
const SLIDES = [
  { src: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796020832/computer-lab-mentoring_iv4b7s.webp", alt: "Faculty guiding learners in a computer lab" },
  { src: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796020832/computer-lab-class_xapvvy.webp", alt: "Teacher supervising students working on computers" },
  { src: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796020834/science-lab_ma0rgr.webp", alt: "Science laboratory with glassware on the benches" },
  { src: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796020834/physics-lab_nijep5.webp", alt: "Physics laboratory with apparatus and a green board" },
];

const PILLARS = [
  { icon: Users, title: "Mentors First", text: "Every teacher knows the child before teaching the chapter." },
  { icon: GraduationCap, title: "Trained in the ACHARIYA XYZ – 3D Method", text: "Learning facilitators, energy creators and emotional connectors, not just subject instructors." },
  { icon: TrendingUp, title: "Continuous Training", text: "Through national workshops, certifications and value-based programmes." },
  { icon: ShieldCheck, title: "Integrity – Authenticity – Responsibility", text: "Lived in the classroom every day." },
];

const AREAS = [
  { icon: Lightbulb, label: "Classroom Innovation" },
  { icon: Brain, label: "Emotional Intelligence" },
  { icon: Users, label: "Student Psychology" },
  { icon: MonitorPlay, label: "Blended Learning" },
  { icon: Bot, label: "The Use of AI in Teaching" },
];

export default function FacultyPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={webPageSchema({ title: "Faculty – Mentors Who Empower, Enliven and Enrich", description: "1,000+ faculty members in a class ratio of 20 students to 1 teacher, trained and certified by the ACHARIYA Centre of Excellence.", path: "/academics/faculty", about: ["Teachers","Teacher training","Student–teacher ratio"] })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Academics", path: "/academics" }, { name: "Faculty", path: "/academics/faculty" }])} />
      <ScrollEnter />
      <AboutHero
        {...PAGE_BANNERS["/academics/faculty"]}
        label="Academics"
        title="Faculty"
        subtitle="Mentors Who Empower, Enliven and Enrich"
        trail={[{ label: "Academics", href: "/academics" }]}
        current="Faculty"
      />

      {/* Introduction beside the photos */}
      <section className="relative isolate overflow-hidden pt-8 pb-8 lg:pt-10 lg:pb-14 bg-[radial-gradient(ellipse_at_50%_30%,#ffffff_0%,#fdf8ef_55%,#f7ead2_100%)]">
        <FlowArt id="faculty-flow-1" lines={false} className="-z-10" />
        {/* Red corners with gold arcs at the top */}
        <svg viewBox="0 0 1440 240" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 w-full h-28 sm:h-40" aria-hidden="true">
          <defs>
            <linearGradient id="in-red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6e0b10" /><stop offset="1" stopColor="#a8161d" /></linearGradient>
            <linearGradient id="in-gold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff0a8" /><stop offset="0.35" stopColor="#d9a21b" /><stop offset="0.7" stopColor="#fff4c2" /><stop offset="1" stopColor="#d9a21b" /></linearGradient>
            <linearGradient id="in-fadel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e8b531" /><stop offset="1" stopColor="#e8b531" stopOpacity="0" /></linearGradient>
            <linearGradient id="in-fader" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#e8b531" /><stop offset="1" stopColor="#e8b531" stopOpacity="0" /></linearGradient>
          </defs>
          <path d="M0 0H330C220 30 110 70 0 140Z" fill="url(#in-red)" />
          <path d="M0 150C110 80 230 34 370 0" fill="none" stroke="url(#in-gold)" strokeWidth="7" />
          <path d="M0 175C130 100 260 50 430 0" fill="none" stroke="url(#in-fadel)" strokeWidth="2" />
          <path d="M1440 0H1110C1220 30 1330 70 1440 140Z" fill="url(#in-red)" />
          <path d="M1440 150C1330 80 1210 34 1070 0" fill="none" stroke="url(#in-gold)" strokeWidth="7" />
          <path d="M1440 175C1310 100 1180 50 1010 0" fill="none" stroke="url(#in-fader)" strokeWidth="2" />
        </svg>
        {/* Faint flowing gold lines */}
        <svg viewBox="0 0 1440 900" preserveAspectRatio="none" className="hidden md:block pointer-events-none absolute inset-0 w-full h-full opacity-60" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <path key={k} d={`M0 ${520 + k * 14}C360 ${430 + k * 14} 760 ${640 + k * 14} 1440 ${470 + k * 14}`} fill="none" stroke="#e8c97a" strokeOpacity="0.35" strokeWidth="1" />
          ))}
        </svg>
        <SparklesBg />
        <span className="aw-float hidden xl:block pointer-events-none absolute right-0 top-[30%] w-72 h-72" aria-hidden="true">
          <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796020835/shelf-books_dbiugp.webp" alt="" fill sizes="320px" className="object-contain mix-blend-multiply [mask-image:radial-gradient(closest-side,#000_82%,transparent_100%)]" />
        </span>
        <span style={{ animationDelay: "-3s" }} className="aw-float hidden xl:block pointer-events-none absolute left-0 top-[26%] w-40 h-80" aria-hidden="true">
          <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796020831/books-leaves_mj9cuu.webp" alt="" fill sizes="320px" className="object-contain mix-blend-multiply [mask-image:radial-gradient(closest-side,#000_82%,transparent_100%)]" />
        </span>
        <div className="relative site-container">
          <Reveal className="relative text-center max-w-[72rem] mx-auto lg:px-28">
            <Image src={LAUREL} alt="" width={246} height={342} className="aw-sway hidden lg:block pointer-events-none absolute left-0 top-6 h-32 w-auto" aria-hidden="true" />
            <Image src={LAUREL} alt="" width={246} height={342} style={{ animationDelay: "-2.5s" }} className="aw-sway hidden lg:block pointer-events-none absolute right-0 top-6 h-32 w-auto -scale-x-100" aria-hidden="true" />
            <span className="mb-4 flex items-center justify-center gap-4" aria-hidden="true">
              <span className="h-[2px] w-20 sm:w-36 bg-gradient-to-r from-transparent to-[#c9962c]" />
              <span className={`aw-float flex items-center justify-center w-14 h-14 rounded-full ${RED_MEDAL}`}>
                <GraduationCap size={26} strokeWidth={1.9} />
              </span>
              <span className="h-[2px] w-20 sm:w-36 bg-gradient-to-l from-transparent to-[#c9962c]" />
            </span>
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] font-bold lg:whitespace-nowrap leading-tight text-[#14183a]" style={SERIF}>
              Mentors Who <em className="text-[#98141a]" style={SERIF}>Empower, Enliven and Enrich</em>
            </h2>
            <p className="mt-2 text-base sm:text-lg italic text-[#1f2550]" style={SERIF}>
              The name ACHARIYA means Guru. That is the standard every one of our teachers lives up to.
            </p>
            <span className="mt-5 mx-auto flex items-center justify-center gap-2" aria-hidden="true">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#c9962c]" />
              <span className="w-2 h-2 rotate-45 bg-[#c9962c]" />
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#c9962c]" />
            </span>
          </Reveal>

          <div className="mt-9 grid lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16 items-center max-w-[76rem] mx-auto">
            <Reveal from="left">
              <div className="relative rounded-[1.6rem] bg-white p-2 shadow-[0_26px_50px_-24px_rgba(120,60,0,0.6)] ring-1 ring-[#ecd9ae]">
                <PhotoSlider slides={SLIDES} tone="red" />
                <svg viewBox="0 0 200 60" preserveAspectRatio="none" className="pointer-events-none absolute right-2 bottom-2 z-10 w-3/5 h-14 rounded-br-[1.2rem]" aria-hidden="true">
                  <path d="M200 0C150 30 90 50 0 60H200Z" fill="#98141a" />
                  <path d="M200 8C150 36 90 54 10 60" fill="none" stroke="#e8b531" strokeWidth="5" />
                  <path d="M200 20C160 42 110 56 50 60" fill="none" stroke="#fff0a8" strokeWidth="1.5" />
                </svg>
              </div>
            </Reveal>
            <Reveal from="right" delay={0.1} className="relative border-l-[2px] border-[#e8b531] pl-12 sm:pl-16">
              <span className="absolute -left-[38px] top-0 flex items-center justify-center w-[4.75rem] h-[4.75rem] rounded-full bg-[radial-gradient(circle_at_50%_35%,#fffdf6_0%,#fbeccb_60%,#f0d391_100%)] ring-[3px] ring-[#e8b531] text-[#7a0f14] shadow-[0_6px_14px_-6px_rgba(150,95,0,0.8)]" aria-hidden="true">
                <GraduationCap size={34} strokeWidth={2} />
              </span>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                At ACHARIYA, a teacher does not simply deliver lessons. A teacher is a{" "}
                <strong className="font-bold text-[#98141a]">Teacher, a Trainer and a Transformer</strong> – a carrier of values
                as much as of knowledge.
              </p>
              <p className="mt-4 text-base sm:text-lg text-slate-700 leading-relaxed">
                Our family of <strong className="font-bold text-[#98141a]"><CountUp value="1,000+" /> faculty members</strong>, many of whom have
                walked with ACHARIYA for two decades, gives every child attention in a class ratio of{" "}
                <strong className="font-bold text-[#98141a]"><CountUp value="20" /> students to 1 teacher</strong>.
              </p>
            </Reveal>
          </div>

          {/* The four points */}
          <ul className="mt-10 lg:mt-16 grid sm:grid-cols-2 xl:grid-cols-4 gap-x-5 gap-y-14 max-w-[76rem] mx-auto">
            {PILLARS.map((p, i) => (
              <li key={p.title} style={enterDelay(i, 4)} className={`${enter(i, 4)} group relative rounded-2xl p-[1.5px] shadow-[0_22px_40px_-24px_rgba(120,80,0,0.7)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_0_26px_rgba(240,191,60,0.4),0_26px_44px_-24px_rgba(120,80,0,0.75)] ${GOLD_BORDER}`}>
                <div className={`relative h-full overflow-hidden rounded-[calc(1rem-1.5px)] px-6 pt-14 pb-14 text-center ${IVORY}`}>
                  <span className="pointer-events-none absolute inset-y-0 left-0 w-1/4 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/80 to-transparent transition-transform duration-1000 group-hover:translate-x-[520%]" aria-hidden="true" />
                  <h3 className="relative font-bold text-lg sm:text-xl leading-snug text-[#14183a]" style={SERIF}>{p.title}</h3>
                  <span className="relative mx-auto mt-3 block h-[3px] w-10 rounded-full bg-gradient-to-r from-[#f2cf63] to-[#c9962c] transition-all duration-500 group-hover:w-16" aria-hidden="true" />
                  <p className="relative mt-3 text-sm text-slate-600 leading-relaxed">{p.text}</p>
                  <svg viewBox="0 0 300 60" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-12" aria-hidden="true">
                    <defs>
                      <linearGradient id={`card-gold-${i}`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e8b531" stopOpacity="0" /><stop offset="0.4" stopColor="#f6d77a" /><stop offset="1" stopColor="#d9a21b" /></linearGradient>
                    </defs>
                    <path d="M0 52C100 50 200 34 300 6V60H0Z" fill={`url(#card-gold-${i})`} />
                    <path d="M60 60C150 54 230 40 300 22V60Z" fill="#98141a" />
                  </svg>
                </div>
                <span className={`absolute z-10 -top-8 left-1/2 -translate-x-1/2 flex items-center justify-center w-16 h-16 rounded-full ring-4 transition-transform duration-700 group-hover:rotate-[360deg] ${RED_MEDAL}`} aria-hidden="true">
                  <p.icon size={28} strokeWidth={1.9} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ACHARIYA Centre of Excellence */}
      <section className="relative isolate overflow-hidden pt-8 pb-8 lg:pt-14 lg:pb-14 text-white bg-[radial-gradient(ellipse_at_top,#2a3270_0%,#14183a_60%,#0e1130_100%)]">
        <FlowArt id="faculty-flow-2" lines={false} className="-z-10" />
        {/* Gold waves on the top and bottom edges */}
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 w-full h-8 sm:h-12" aria-hidden="true">
          <defs>
            <linearGradient id="coe-gold" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff0a8" />
              <stop offset="0.3" stopColor="#d9a21b" />
              <stop offset="0.6" stopColor="#fff4c2" />
              <stop offset="1" stopColor="#d9a21b" />
            </linearGradient>
          </defs>
          <path d="M0 0H1440V14C1080 48 360 -6 0 34Z" fill="#fdf8ef" />
          <path d="M0 34C360 -6 1080 48 1440 14" fill="none" stroke="url(#coe-gold)" strokeWidth="5" />
        </svg>
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-8 sm:h-12" aria-hidden="true">
          <path d="M0 60H1440V26C1080 66 360 -6 0 46Z" fill="#fdf8ef" />
          <path d="M0 46C360 -6 1080 66 1440 26" fill="none" stroke="url(#coe-gold)" strokeWidth="5" />
        </svg>
        {/* Gold and red sweeps in the corners */}
        <svg viewBox="0 0 1440 500" preserveAspectRatio="none" className="hidden md:block pointer-events-none absolute inset-0 w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="coe-sweep" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff4c2" />
              <stop offset="0.5" stopColor="#e8b531" />
              <stop offset="1" stopColor="#c9962c" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="coe-sweep-r" x1="1" y1="0" x2="0" y2="0">
              <stop offset="0" stopColor="#fff4c2" />
              <stop offset="0.5" stopColor="#e8b531" />
              <stop offset="1" stopColor="#c9962c" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 0H420C270 30 120 90 0 190Z" fill="#98141a" />
          <path d="M0 150C120 70 250 22 380 0H0Z" fill="#b3262c" opacity="0.7" />
          <path d="M0 205C130 100 280 32 450 0" fill="none" stroke="url(#coe-sweep)" strokeWidth="10" />
          <path d="M0 225C140 120 300 48 500 0" fill="none" stroke="url(#coe-sweep)" strokeWidth="2" opacity="0.8" />
          <path d="M1440 500H1020C1170 470 1320 410 1440 310Z" fill="#98141a" />
          <path d="M1440 350C1320 430 1190 478 1060 500H1440Z" fill="#b3262c" opacity="0.7" />
          <path d="M1440 295C1310 400 1160 468 990 500" fill="none" stroke="url(#coe-sweep-r)" strokeWidth="10" />
          <path d="M1440 275C1300 380 1140 452 940 500" fill="none" stroke="url(#coe-sweep-r)" strokeWidth="2" opacity="0.8" />
        </svg>
        <span className="hidden lg:block pointer-events-none absolute left-0 bottom-0 w-[38%] h-40 bg-[radial-gradient(#e8b531_1px,transparent_1.4px)] [background-size:9px_9px] [mask-image:radial-gradient(ellipse_at_20%_100%,#000_10%,transparent_65%)] opacity-50" aria-hidden="true" />
        <span className="hidden lg:block pointer-events-none absolute right-0 top-0 w-[30%] h-32 bg-[radial-gradient(#e8b531_1px,transparent_1.4px)] [background-size:9px_9px] [mask-image:radial-gradient(ellipse_at_90%_0%,#000_10%,transparent_65%)] opacity-40" aria-hidden="true" />
        {/* Trophy on the left */}
        <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014567/art-trophy-books_nh5azl.webp" alt="" width={700} height={685} sizes="260px" className="aw-float hidden xl:block pointer-events-none absolute left-[5%] top-[28%] w-[12rem] min-[1700px]:w-[15rem] h-auto drop-shadow-[0_0_28px_rgba(240,191,60,0.35)]" aria-hidden="true" />
        <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014577/strip-campus-night_xajy6j.webp" alt="" width={1240} height={358} sizes="420px" style={{ animationDelay: "-3s" }} className="aw-float hidden xl:block pointer-events-none absolute right-[3%] top-[24%] w-[17rem] min-[1700px]:w-[24rem] h-auto drop-shadow-[0_0_26px_rgba(240,191,60,0.35)]" aria-hidden="true" />
        {[8, 24, 42, 60, 78, 92].map((x, i) => (
          <span key={x} className="cta-spark pointer-events-none absolute bottom-0 rounded-full bg-[#f2cf63] shadow-[0_0_8px_2px_rgba(242,207,99,0.5)]" style={{ left: `${x}%`, width: 3, height: 3, animationDelay: `${-i * 1.5}s`, animationDuration: `${8 + (i % 3)}s` }} aria-hidden="true" />
        ))}
        <div className="relative site-container">
          <Reveal className="relative text-center max-w-[52rem] mx-auto sm:px-24">
            <Image src={LAUREL} alt="" width={246} height={342} className="aw-sway hidden sm:block pointer-events-none absolute left-0 top-10 h-24 lg:h-32 w-auto" aria-hidden="true" />
            <Image src={LAUREL} alt="" width={246} height={342} style={{ animationDelay: "-2.5s" }} className="aw-sway hidden sm:block pointer-events-none absolute right-0 top-10 h-24 lg:h-32 w-auto -scale-x-100" aria-hidden="true" />
            <span className="mb-3 flex items-center justify-center gap-3 text-[#f6c945]" aria-hidden="true">
              <span className="h-[2px] w-16 sm:w-32 bg-gradient-to-r from-transparent to-[#e8b531]" />
              <GraduationCap size={48} strokeWidth={1.6} className="fill-[#f6c945]/60 drop-shadow-[0_0_8px_rgba(246,201,69,0.5)]" />
              <span className="h-[2px] w-16 sm:w-32 bg-gradient-to-l from-transparent to-[#e8b531]" />
            </span>
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] font-bold leading-tight" style={SERIF}>
              The ACHARIYA <span className={GOLD_TEXT}>Centre of Excellence</span>
            </h2>
            <span className="mt-4 mx-auto flex items-center justify-center gap-2" aria-hidden="true">
              <span className="h-[2px] w-24 sm:w-36 bg-gradient-to-r from-transparent to-[#e8b531]" />
              <span className="w-2.5 h-2.5 rotate-45 bg-gradient-to-br from-[#fff0a8] to-[#c9962c]" />
              <span className="h-[2px] w-24 sm:w-36 bg-gradient-to-l from-transparent to-[#e8b531]" />
            </span>
            <p className="mt-4 lg:-mx-20 text-sm sm:text-base text-white/85 leading-relaxed">
              Because a school can rise only as high as its teachers, ACHARIYA invests in them without pause. The ACHARIYA
              Centre of Excellence trains, assesses and certifies our educators in:
            </p>
          </Reveal>
          <ul className="mt-9 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 max-w-[56rem] mx-auto">
            {AREAS.map((a, i) => (
              <li key={a.label} style={enterDelay(i, 5)} className={`${enter(i, 5)} group flex flex-col items-center gap-3 rounded-2xl border-[1.5px] border-[#f0c35a] shadow-[0_0_22px_rgba(240,191,60,0.35),inset_0_0_18px_rgba(240,191,60,0.15)] bg-[linear-gradient(170deg,rgba(255,255,255,0.10)_0%,rgba(40,30,90,0.35)_100%)] px-3 py-5 text-center text-sm sm:text-base font-bold leading-snug text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#f0cf7a] hover:shadow-[0_0_24px_rgba(240,191,60,0.3)]`}>
                <span className="text-[#f6c945] drop-shadow-[0_0_8px_rgba(246,201,69,0.5)] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" aria-hidden="true">
                  <a.icon size={42} strokeWidth={1.5} />
                </span>
                {a.label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Closing line and quick answers */}
      <section className="relative isolate overflow-hidden pt-8 lg:pt-12 pb-10 lg:pb-24 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_70%,#faf3e6_100%)]">
        <FlowArt id="faculty-flow-3" lines={false} className="-z-10" />
        <JsonLd data={faqSchema(FACULTY_FAQS)} />
        <SparklesBg />
        <span className="aw-float hidden xl:block pointer-events-none absolute left-[6%] top-12 w-52 h-40" aria-hidden="true">
          <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796020831/cap-books_cmjehu.webp" alt="" fill sizes="360px" className="object-contain mix-blend-multiply [mask-image:radial-gradient(closest-side,#000_78%,transparent_100%)]" />
        </span>
        <span style={{ animationDelay: "-2s" }} className="aw-float hidden xl:block pointer-events-none absolute right-[10%] top-10 w-32 h-36" aria-hidden="true">
          <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014566/art-pencil-cup_cwwhsv.webp" alt="" fill sizes="160px" className="object-contain drop-shadow-[0_14px_20px_rgba(120,80,0,0.28)]" />
        </span>
        <span style={{ animationDelay: "-4s" }} className="aw-float hidden xl:block pointer-events-none absolute left-[3%] bottom-24 w-48 h-36 min-[1700px]:w-64 min-[1700px]:h-48" aria-hidden="true">
          <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014565/art-open-book_nxsvqq.webp" alt="" fill sizes="300px" className="object-contain drop-shadow-[0_14px_20px_rgba(120,80,0,0.28)]" />
        </span>
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-14 sm:h-24" aria-hidden="true">
          <defs>
            <linearGradient id="fq-gold" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff0a8" />
              <stop offset="0.3" stopColor="#d9a21b" />
              <stop offset="0.6" stopColor="#fff4c2" />
              <stop offset="1" stopColor="#d9a21b" />
            </linearGradient>
          </defs>
          <path d="M0 120H1440V80C1080 10 360 10 0 80Z" fill="#98141a" />
          <path d="M0 80C360 10 1080 10 1440 80" fill="none" stroke="url(#fq-gold)" strokeWidth="6" />
        </svg>
        <Reveal className="relative site-container flex items-center justify-center gap-6">
          <Image src={LAUREL} alt="" width={246} height={342} className="aw-sway hidden lg:block shrink-0 h-28 w-auto" aria-hidden="true" />
          <blockquote className="relative w-full max-w-4xl rounded-full bg-[linear-gradient(100deg,#7a0f14_0%,#98141a_45%,#b3262c_100%)] px-8 sm:px-14 py-8 text-center text-white shadow-[0_24px_50px_-24px_rgba(122,15,20,0.9)] ring-[3px] ring-[#e8b531]">
            <Quote className="aw-float absolute -top-7 left-12 w-12 h-12 rotate-180 text-[#e8b531] fill-[#e8b531]" aria-hidden="true" />
            <span className="absolute inset-0 overflow-hidden rounded-full pointer-events-none" aria-hidden="true"><span className="ll-shine absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/20 to-transparent" style={{ animationDelay: "2s" }} /></span>
            <p className="relative text-lg sm:text-2xl italic" style={SERIF}>
              Our teachers do not finish a syllabus. They sculpt<br className="hidden sm:block" /> <span className="font-bold text-[#fad000]">character and capability.</span>
            </p>
          </blockquote>
          <Image src={LAUREL} alt="" width={246} height={342} style={{ animationDelay: "-2.5s" }} className="aw-sway hidden lg:block shrink-0 h-28 w-auto -scale-x-100" aria-hidden="true" />
        </Reveal>

        <div className="relative site-container mt-12 sm:mt-14 max-w-5xl">
          <Reveal className="text-center">
            <span className="mx-auto flex items-center justify-center w-11 h-11 rounded-full bg-[radial-gradient(circle_at_40%_30%,#d23a40_0%,#a8161d_55%,#6e0b10_100%)] ring-2 ring-[#f0cf7a] text-[#fbe7b0]" aria-hidden="true">
              <MessagesSquare size={20} strokeWidth={2} />
            </span>
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-3 flex items-center justify-center gap-4 font-bold uppercase tracking-wide text-[#14183a]" style={SERIF}>
              <span className="hidden sm:block h-[2px] w-16 bg-gradient-to-r from-transparent to-[#c9962c]" aria-hidden="true" />
              <span style={SERIF}>Faculty: <span className="text-[#98141a]">Quick Answers</span></span>
              <span className="hidden sm:block h-[2px] w-16 bg-gradient-to-l from-transparent to-[#c9962c]" aria-hidden="true" />
            </h2>
          </Reveal>
          <div className="mt-7">
            <FaqAccordion faqs={FACULTY_FAQS} enter />
          </div>
        </div>
      </section>
    </main>
  );
}
