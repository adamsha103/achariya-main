import Image from "@/components/ui/SmartImage";
import type { StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight, Dumbbell, Footprints, MessagesSquare, Quote, ShieldCheck, Target, Trophy, Users, Zap, type LucideIcon } from "lucide-react";
import { GOLD_BORDER, IVORY } from "@/components/home/PremiumParts";
import Reveal from "@/components/ui/Reveal";
import { QuoteFlow } from "@/components/beyond-academics/PremiumKit";
import SparklesBg from "@/components/awards/Sparkles";
import FaqAccordion from "@/components/awards/FaqAccordion";
import JsonLd from "@/components/seo/JsonLd";
import { SPORTS_FAQS } from "@/data/pageFaqs";
import { faqSchema } from "@/lib/seo";
import { assetImg } from "@/data/assetImages";

const athleticsPhoto = assetImg("sports/sports-1.webp");
const footballPhoto = assetImg("sports/sports-2.webp");
const javelinPhoto = assetImg("sports/sports-3.webp");
const highJumpPhoto = assetImg("sports/sports-4.webp");
const khoKhoPhoto = assetImg("sports/sports-5.webp");
const skatingPhoto = assetImg("sports/sports-7.webp");
const hockeyPhoto = assetImg("sports/sports-9.webp");
const karatePhoto = assetImg("sports/sports-10.webp");
const boxingPhoto = assetImg("sports/sports-11.webp");
const archeryPhoto = assetImg("sports/sports-12.webp");
const tableTennisPhoto = assetImg("sports/sports-13.webp");
const mallakhambPhoto = assetImg("sports/art-2.webp");

// Sports Infrastructure (ACHARIYA core content, "8. Sports Infrastructure")
// The core content also asks for campus-wise facilities (ground size, number of courts, indoor arena, coaches);
// add them here as a fifth card once those details are available.

const SERIF = { fontFamily: "var(--font-founder), serif" };

type Photo = { src: StaticImageData; alt: string; label: string };
type Group = { icon: LucideIcon; title: string; sports: string[]; photos: Photo[]; note?: { text: string; href: string; label: string } };

const GROUPS: Group[] = [
  {
    icon: Footprints,
    title: "Track and Field",
    sports: ["Athletics", "Javelin", "High Jump"],
    photos: [
      { src: athleticsPhoto, label: "Athletics", alt: "ACHARIYA students racing on a running track" },
      { src: javelinPhoto, label: "Javelin", alt: "A student throwing the javelin" },
      { src: highJumpPhoto, label: "High Jump", alt: "A student clearing the high jump bar" },
    ],
  },
  {
    icon: Users,
    title: "Team Games",
    sports: ["Football", "Hockey", "Basketball", "Kho-Kho"],
    photos: [
      { src: footballPhoto, label: "Football", alt: "A student kicking a football on the school ground" },
      { src: hockeyPhoto, label: "Hockey", alt: "A student playing hockey on the field" },
      { src: khoKhoPhoto, label: "Kho-Kho", alt: "Students playing kho-kho" },
    ],
  },
  {
    icon: Target,
    title: "Skill Sports",
    sports: ["Archery", "Roller Skating", "Table Tennis"],
    photos: [
      { src: archeryPhoto, label: "Archery", alt: "Students practising archery with bows" },
      { src: skatingPhoto, label: "Roller Skating", alt: "A student roller skating with a ball" },
      { src: tableTennisPhoto, label: "Table Tennis", alt: "Students playing table tennis" },
    ],
  },
  {
    icon: Dumbbell,
    title: "Martial Arts",
    sports: ["Karate", "Boxing"],
    photos: [
      { src: karatePhoto, label: "Karate", alt: "Two students in karate uniforms practising together" },
      { src: boxingPhoto, label: "Boxing", alt: "Two students sparring with boxing gloves" },
      { src: mallakhambPhoto, label: "Mallakhamb", alt: "A student performing Mallakhamb on the pole" },
    ],
    note: { text: "Alongside Silambam and Mallakhamb from the 5 Arts.", href: "/campus-life/five-arts", label: "Explore the 5 Arts" },
  },
];

const RED_MEDAL = "bg-[radial-gradient(circle_at_40%_30%,#d23a40_0%,#a8161d_55%,#6e0b10_100%)] ring-[3px] ring-[#f0cf7a] text-[#fbe7b0] shadow-[0_8px_16px_-6px_rgba(110,11,16,0.8)]";
const LAUREL = "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032743/laurel-left-v2_spdos6.webp";
const GOLD_TEXT = "bg-[linear-gradient(180deg,#ffe28a_0%,#f0bf3c_60%,#d99a1c_100%)] bg-clip-text text-transparent";
const GOLD_FRAME = "bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_35%,#a86a05_60%,#f6d77a_100%)]";
// "Sport here is not a break from learning. It is learning – of energy, teamwork and self-discipline."
const LESSONS = [
  { icon: Zap, label: "Energy" },
  { icon: Users, label: "Teamwork" },
  { icon: ShieldCheck, label: "Self-Discipline" },
];

// Gold line drawings of the sports on the page, for the empty space on both sides of Our Sports Offerings
const SPORT_ART: Record<string, React.ReactNode> = {
  football: (
    <>
      <circle cx="32" cy="32" r="26" />
      <path d="M32 20L42 27L38 39H26L22 27Z" fill="currentColor" fillOpacity="0.35" />
      <path d="M32 20V8M42 27L55 22M38 39L46 52M26 39L18 52M22 27L9 22" />
    </>
  ),
  hockey: (
    <>
      <path d="M44 6L22 48C20 53 16 56 10 56H6" strokeWidth="4" />
      <path d="M6 56V50H12" />
      <circle cx="46" cy="52" r="5" fill="currentColor" fillOpacity="0.4" />
    </>
  ),
  basketball: (
    <>
      <circle cx="32" cy="32" r="26" />
      <path d="M6 32H58M32 6V58" />
      <path d="M14 13C22 22 22 42 14 51M50 13C42 22 42 42 50 51" />
    </>
  ),
  tableTennis: (
    <>
      <circle cx="26" cy="26" r="17" fill="currentColor" fillOpacity="0.2" />
      <path d="M38 38L52 52" strokeWidth="6" />
      <circle cx="50" cy="16" r="5" fill="currentColor" fillOpacity="0.5" />
    </>
  ),
  archery: (
    <>
      <circle cx="32" cy="32" r="26" />
      <circle cx="32" cy="32" r="17" />
      <circle cx="32" cy="32" r="8" fill="currentColor" fillOpacity="0.4" />
      <path d="M32 32L56 8M50 8H56V14" />
    </>
  ),
  trophy: (
    <>
      <path d="M20 8H44V22C44 30 38 36 32 36C26 36 20 30 20 22Z" fill="currentColor" fillOpacity="0.3" />
      <path d="M20 12H10C10 22 14 26 20 26M44 12H54C54 22 50 26 44 26" />
      <path d="M32 36V46M22 56H42L40 46H24Z" />
    </>
  ),
};

function SportArt({ kind, className, delay }: { kind: string; className: string; delay: string }) {
  return (
    <span style={{ animationDelay: delay }} className={`hidden xl:block pointer-events-none absolute text-[#f6c945] drop-shadow-[0_0_10px_rgba(246,201,69,0.45)] ${className}`} aria-hidden="true">
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        {SPORT_ART[kind]}
      </svg>
    </span>
  );
}

export default function SportsFields() {
  const diamond = (
    <span className="mt-4 mx-auto flex items-center justify-center gap-2" aria-hidden="true">
      <span className="h-[2px] w-24 sm:w-40 bg-gradient-to-r from-transparent to-[#c9962c]" />
      <span className="w-2.5 h-2.5 rotate-45 bg-gradient-to-br from-[#fff0a8] to-[#c9962c]" />
      <span className="h-[2px] w-24 sm:w-40 bg-gradient-to-l from-transparent to-[#c9962c]" />
    </span>
  );
  return (
    <>
      {/* Introduction */}
      <section id="sports-infrastructure" className="relative overflow-hidden pt-8 pb-10 lg:pt-12 lg:pb-20 scroll-mt-36 bg-[radial-gradient(ellipse_at_50%_30%,#ffffff_0%,#fdf8ef_55%,#f7ead2_100%)]">
        <svg viewBox="0 0 1440 240" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 w-full h-24 sm:h-36" aria-hidden="true">
          <defs>
            <linearGradient id="sp-red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6e0b10" /><stop offset="1" stopColor="#a8161d" /></linearGradient>
            <linearGradient id="sp-gold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff0a8" /><stop offset="0.35" stopColor="#d9a21b" /><stop offset="0.7" stopColor="#fff4c2" /><stop offset="1" stopColor="#d9a21b" /></linearGradient>
          </defs>
          <path d="M0 0H330C220 30 110 70 0 140Z" fill="url(#sp-red)" />
          <path d="M0 150C110 80 230 34 370 0" fill="none" stroke="url(#sp-gold)" strokeWidth="7" />
          <path d="M1440 0H1110C1220 30 1330 70 1440 140Z" fill="url(#sp-red)" />
          <path d="M1440 150C1330 80 1210 34 1070 0" fill="none" stroke="url(#sp-gold)" strokeWidth="7" />
        </svg>
        <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-16 sm:h-24" aria-hidden="true">
          <path d="M0 40C120 110 260 150 420 160H0Z" fill="url(#sp-red)" />
          <path d="M0 26C130 104 280 146 470 160" fill="none" stroke="url(#sp-gold)" strokeWidth="6" />
          <path d="M1440 40C1320 110 1180 150 1020 160H1440Z" fill="url(#sp-red)" />
          <path d="M1440 26C1310 104 1160 146 970 160" fill="none" stroke="url(#sp-gold)" strokeWidth="6" />
          <path d="M300 160C600 128 840 128 1140 160" fill="none" stroke="url(#sp-gold)" strokeWidth="2" opacity="0.7" />
        </svg>
        <svg viewBox="0 0 1440 900" preserveAspectRatio="none" className="hidden md:block pointer-events-none absolute inset-0 w-full h-full opacity-60" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <path key={k} d={`M0 ${520 + k * 14}C360 ${430 + k * 14} 760 ${640 + k * 14} 1440 ${470 + k * 14}`} fill="none" stroke="#e8c97a" strokeOpacity="0.35" strokeWidth="1" />
          ))}
        </svg>
        <SparklesBg />

        <div className="relative site-container">
          <Reveal className="relative text-center max-w-[60rem] mx-auto lg:px-32">
            <Image src={LAUREL} alt="" width={246} height={342} className="aw-sway hidden lg:block pointer-events-none absolute left-0 top-2 h-32 w-auto" aria-hidden="true" />
            <Image src={LAUREL} alt="" width={246} height={342} style={{ animationDelay: "-2.5s" }} className="aw-sway hidden lg:block pointer-events-none absolute right-0 top-2 h-32 w-auto -scale-x-100" aria-hidden="true" />
            <p className="flex items-center justify-center gap-4 text-sm sm:text-base font-extrabold uppercase tracking-[0.35em] text-[#98141a]">
              <span className="h-[2px] w-14 sm:w-24 bg-gradient-to-r from-transparent to-[#c9962c]" aria-hidden="true" />
              ACHARIYA
              <span className="h-[2px] w-14 sm:w-24 bg-gradient-to-l from-transparent to-[#c9962c]" aria-hidden="true" />
            </p>
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-2 font-bold leading-tight text-[#14183a]" style={SERIF}>
              Fields of <em className="text-[#98141a]" style={SERIF}>Focus</em>
            </h2>
            {diamond}
          </Reveal>

          <div className="mt-8 lg:mt-10 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center max-w-[72rem] mx-auto">
            {/* Photos in gold frames */}
            <Reveal from="left">
              <div className={`group rounded-[1.4rem] p-[3px] ${GOLD_FRAME} shadow-[0_26px_50px_-24px_rgba(120,60,0,0.7)]`}>
                <div className="relative aspect-[16/10] overflow-hidden rounded-[calc(1.4rem-3px)]">
                  <Image src={athleticsPhoto} alt="ACHARIYA students racing on a stadium running track" fill sizes="(min-width: 1024px) 560px, 92vw" className="object-cover transition-transform duration-[1500ms] group-hover:scale-105" />
                  <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent" aria-hidden="true" />
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4">
                {[
                  { src: footballPhoto, alt: "A student kicking a football on the school ground" },
                  { src: hockeyPhoto, alt: "A student playing hockey on the field" },
                ].map((p) => (
                  <div key={p.alt} className={`group rounded-2xl p-[3px] ${GOLD_FRAME} shadow-[0_16px_30px_-20px_rgba(120,60,0,0.6)]`}>
                    <div className="relative aspect-[16/10] overflow-hidden rounded-[calc(1rem-3px)]">
                      <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 280px, 46vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* The story */}
            <Reveal from="right" delay={0.1} className="relative pl-20 sm:pl-24">
              <span className="absolute left-7 sm:left-9 top-16 bottom-0 w-[2px] bg-gradient-to-b from-[#e8b531] via-[#e8b531]/60 to-transparent" aria-hidden="true" />
              <span className={`absolute left-0 sm:left-2 top-0 flex items-center justify-center w-16 h-16 rounded-full ring-4 ${RED_MEDAL}`} aria-hidden="true">
                <Trophy size={28} strokeWidth={1.8} />
              </span>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                ACHARIYA campuses are <strong className="font-bold text-[#98141a]">built for movement</strong>. Wide grounds, dedicated
                courts and trained coaches give every child a sport to love and a discipline to grow in.
              </p>
              <p className="mt-4 text-base sm:text-lg text-slate-700 leading-relaxed">
                Sport here is not a break from learning. It is learning – of{" "}
                <strong className="font-bold text-[#98141a]">energy, teamwork and self-discipline</strong>.
              </p>
              <ul className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
                {LESSONS.map((l, i) => (
                  <Reveal as="li" key={l.label} delay={0.2 + i * 0.1} className={`group relative rounded-2xl p-[1.5px] shadow-[0_18px_32px_-22px_rgba(120,80,0,0.7)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_22px_rgba(240,191,60,0.4)] ${GOLD_BORDER}`}>
                    <div className={`relative h-full overflow-hidden rounded-[calc(1rem-1.5px)] px-2 pt-5 pb-8 flex flex-col items-center gap-3 text-center ${IVORY}`}>
                      <span className={`flex items-center justify-center w-14 h-14 rounded-full ring-4 transition-transform duration-700 group-hover:rotate-[360deg] ${RED_MEDAL}`} aria-hidden="true">
                        <l.icon size={24} strokeWidth={1.8} />
                      </span>
                      <span className="relative block font-bold text-xs sm:text-sm uppercase tracking-[0.14em] text-[#14183a]">{l.label}</span>
                      <svg viewBox="0 0 300 60" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-6" aria-hidden="true">
                        <path d="M0 52C100 50 200 34 300 6V60H0Z" fill="#e8b531" fillOpacity="0.8" />
                        <path d="M60 60C150 54 230 40 300 22V60Z" fill="#98141a" />
                      </svg>
                    </div>
                  </Reveal>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* The four groups of sport */}
      <section className="relative overflow-hidden pt-8 pb-10 lg:pt-14 lg:pb-16 text-white bg-[radial-gradient(ellipse_at_50%_30%,#2a3270_0%,#14183a_60%,#0e1130_100%)]">
        {/* Gold sweeps across the corners */}
        <svg viewBox="0 0 1440 700" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="sg-gold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff4c2" /><stop offset="0.45" stopColor="#e8b531" /><stop offset="1" stopColor="#c9962c" stopOpacity="0" /></linearGradient>
            <linearGradient id="sg-gold-r" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#fff4c2" /><stop offset="0.45" stopColor="#e8b531" /><stop offset="1" stopColor="#c9962c" stopOpacity="0" /></linearGradient>
          </defs>
          <path d="M0 300C120 160 260 70 480 0" fill="none" stroke="url(#sg-gold)" strokeWidth="14" />
          {/* A football rolling up the gold ribbon */}
          <g className="sg-mover">
            <g>
              <circle r="15" fill="#fffbe6" stroke="#c9962c" strokeWidth="2" />
              <path d="M0 -6L6 -2L4 5H-4L-6 -2Z" fill="#14183a" />
              <path d="M0 -6V-15M6 -2L14 -5M4 5L9 12M-4 5L-9 12M-6 -2L-14 -5" stroke="#14183a" strokeWidth="1.5" />
              <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="2s" repeatCount="indefinite" />
            </g>
            <animateMotion dur="8s" repeatCount="indefinite" path="M0 300C120 160 260 70 480 0" />
          </g>
          <path d="M0 340C140 200 300 100 540 0" fill="none" stroke="url(#sg-gold)" strokeWidth="3" opacity="0.8" />
          <path d="M1440 420C1320 560 1180 640 960 700" fill="none" stroke="url(#sg-gold-r)" strokeWidth="14" />
          {/* A gold cup travelling down the other ribbon */}
          <g className="sg-mover">
            <g fill="#f6c945" stroke="#a86a05" strokeWidth="1.5" strokeLinejoin="round">
              <path d="M-12 -18H12V-6C12 2 6 7 0 7C-6 7 -12 2 -12 -6Z" />
              <path d="M-12 -14H-19C-19 -6 -16 -3 -12 -3M12 -14H19C19 -6 16 -3 12 -3" fill="none" />
              <path d="M-3 7H3V13H-3Z" />
              <path d="M-10 13H10V18H-10Z" />
            </g>
            <animateMotion dur="9s" begin="-3s" repeatCount="indefinite" path="M1440 420C1320 560 1180 640 960 700" />
          </g>
          <path d="M1440 380C1300 520 1140 620 900 700" fill="none" stroke="url(#sg-gold-r)" strokeWidth="3" opacity="0.8" />
          <path d="M0 640C400 700 1000 600 1440 660V700H0Z" fill="#fdf8ef" />
          <path d="M0 640C400 700 1000 600 1440 660" fill="none" stroke="#e8b531" strokeWidth="4" />
        </svg>
        <span className="hidden lg:block pointer-events-none absolute right-0 top-0 w-[30%] h-40 bg-[radial-gradient(#f2cf63_1.2px,transparent_1.6px)] [background-size:12px_12px] [mask-image:radial-gradient(ellipse_at_90%_0%,#000_10%,transparent_65%)] opacity-50" aria-hidden="true" />
        <span className="hidden lg:block pointer-events-none absolute left-0 bottom-10 w-[30%] h-40 bg-[radial-gradient(#f2cf63_1.2px,transparent_1.6px)] [background-size:12px_12px] [mask-image:radial-gradient(ellipse_at_10%_100%,#000_10%,transparent_65%)] opacity-40" aria-hidden="true" />
        {/* Football, hockey, basketball, table tennis, archery and a trophy, moving gently on both sides */}
        <SportArt kind="football" className="sg-roll left-[3%] top-[22%] w-20 h-20" delay="0s" />
        <SportArt kind="hockey" className="sg-swing left-[6%] top-[48%] w-24 h-24" delay="-1s" />
        <SportArt kind="tableTennis" className="sg-bob left-[2.5%] top-[74%] w-16 h-16" delay="-2s" />
        <SportArt kind="basketball" className="sg-bounce right-[4%] top-[18%] w-20 h-20" delay="-0.6s" />
        <SportArt kind="archery" className="sg-bob right-[2.5%] top-[44%] w-20 h-20" delay="-1.5s" />
        <SportArt kind="trophy" className="aw-float right-[7%] top-[60%] w-20 h-20" delay="-3s" />
        {[8, 24, 42, 60, 78, 92].map((x, i) => (
          <span key={x} className="cta-spark pointer-events-none absolute bottom-0 rounded-full bg-[#f2cf63] shadow-[0_0_8px_2px_rgba(242,207,99,0.5)]" style={{ left: `${x}%`, width: 3, height: 3, animationDelay: `${-i * 1.5}s`, animationDuration: `${8 + (i % 3)}s` }} aria-hidden="true" />
        ))}

        <div className="relative site-container">
          <Reveal className="relative text-center max-w-[52rem] mx-auto sm:px-28">
            <Image src={LAUREL} alt="" width={246} height={342} className="aw-sway hidden sm:block pointer-events-none absolute left-0 top-4 h-24 lg:h-28 w-auto" aria-hidden="true" />
            <Image src={LAUREL} alt="" width={246} height={342} style={{ animationDelay: "-2.5s" }} className="aw-sway hidden sm:block pointer-events-none absolute right-0 top-4 h-24 lg:h-28 w-auto -scale-x-100" aria-hidden="true" />
            <span className="flex items-center justify-center gap-4 text-[#f6c945]" aria-hidden="true">
              <span className="h-[2px] w-16 sm:w-32 bg-gradient-to-r from-transparent to-[#e8b531]" />
              <Trophy size={34} strokeWidth={1.6} className="aw-float sg-glow fill-[#f6c945]/50" />
              <span className="h-[2px] w-16 sm:w-32 bg-gradient-to-l from-transparent to-[#e8b531]" />
            </span>
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-1 font-bold leading-tight" style={SERIF}>
              Our Sports <span className={GOLD_TEXT}>Offerings</span>
            </h2>
          </Reveal>

          <div className="mt-8 lg:mt-10 grid md:grid-cols-2 gap-6 lg:gap-8 max-w-[74rem] mx-auto">
            {GROUPS.map((g, gi) => (
              <Reveal key={g.title} from={gi % 2 ? "right" : "left"} delay={(gi % 2) * 0.12} className={`group rounded-3xl p-[3px] ${GOLD_FRAME} shadow-[0_0_28px_rgba(246,201,69,0.45),0_24px_44px_-22px_rgba(0,0,0,0.7)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_0_38px_rgba(246,201,69,0.65),0_24px_44px_-22px_rgba(0,0,0,0.7)]`}>
                <div className="relative h-full overflow-hidden rounded-[calc(1.5rem-3px)] bg-[linear-gradient(180deg,#fffdf8_0%,#fbf0da_100%)] p-4 sm:p-5 text-[#14183a]">
                  <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 z-20 w-1/4 bg-gradient-to-r from-transparent via-white/50 to-transparent" style={{ animationDelay: `${gi * 2.5}s` }} aria-hidden="true" />
                  {/* Photos of the sports in this group */}
                  <ul className="grid grid-cols-3 gap-2.5">
                    {g.photos.map((p, pi) => (
                      <Reveal as="li" key={p.label} delay={0.15 + pi * 0.12} className="group/p relative aspect-square overflow-hidden rounded-xl ring-2 ring-[#e8b531] shadow-[0_10px_18px_-10px_rgba(110,11,16,0.7)] transition-shadow duration-300 hover:shadow-[0_0_18px_rgba(246,201,69,0.7)]">
                        <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 190px, 30vw" className="object-cover transition-transform duration-700 group-hover/p:scale-110" />
                        <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(122,15,20,0.95)_100%)]" aria-hidden="true" />
                        <span className="absolute inset-x-0 bottom-0 px-2 pb-1.5 text-center text-xs sm:text-sm font-bold text-white">{p.label}</span>
                      </Reveal>
                    ))}
                  </ul>
                  {/* The group's name on a red ribbon */}
                  <div className="relative mt-5 flex items-center">
                    <span className={`sg-glow relative z-10 flex items-center justify-center w-14 h-14 rounded-full ring-4 transition-transform duration-700 group-hover:rotate-[360deg] ${RED_MEDAL}`} aria-hidden="true">
                      <g.icon size={24} strokeWidth={1.9} />
                    </span>
                    <h3 className="-ml-5 flex-1 py-2 pl-8 pr-14 font-bold text-xl sm:text-2xl leading-tight text-white bg-[linear-gradient(90deg,#7a0f14_0%,#a8161d_60%,#b3262c_80%,transparent_100%)] [clip-path:polygon(0_0,88%_0,80%_100%,0_100%)]" style={SERIF}>
                      {g.title}
                    </h3>
                    <span className="sg-glint pointer-events-none absolute right-[8%] top-0 h-full w-14 bg-[linear-gradient(90deg,#e8b531,#fff8d6,#e8b531,#fff0a8)] [clip-path:polygon(40%_0,100%_0,60%_100%,0_100%)] opacity-90" aria-hidden="true" />
                  </div>
                  <ul className="mt-4 flex flex-wrap justify-center gap-2">
                    {g.sports.map((s, si) => (
                      <Reveal as="li" key={s} delay={0.4 + si * 0.08} className="rounded-full p-[1.5px] transition-transform duration-300 hover:-translate-y-0.5 bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_50%,#c9962c_100%)] shadow-[0_6px_12px_-8px_rgba(120,60,0,0.8)]">
                        <span className="block rounded-full bg-[linear-gradient(180deg,#ffffff_0%,#fdf3dc_100%)] px-4 py-1.5 text-sm font-bold text-[#14183a] transition-colors hover:bg-[#fbeccb]">{s}</span>
                      </Reveal>
                    ))}
                  </ul>
                  {g.note && (
                    <p className="mt-4 text-center text-sm italic text-[#14183a]/85">
                      {g.note.text}{" "}
                      <Link href={g.note.href} className="inline-flex items-center gap-1 not-italic font-bold text-[#98141a] hover:text-[#14183a] transition-colors">
                        {g.note.label} <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing line and quick answers */}
      <section className="relative overflow-hidden pt-8 lg:pt-12 pb-8 lg:pb-14 bg-[radial-gradient(ellipse_at_50%_30%,#ffffff_0%,#fdf8ef_60%,#f7ead2_100%)]">
        <JsonLd data={faqSchema(SPORTS_FAQS)} />
        <SparklesBg />
        <QuoteFlow id="sp-q" />
        <svg viewBox="0 0 1440 300" preserveAspectRatio="none" className="hidden md:block pointer-events-none absolute inset-x-0 top-0 w-full h-56" aria-hidden="true">
          <defs>
            <linearGradient id="sq-gold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d9a21b" /><stop offset="0.5" stopColor="#fff0a8" /><stop offset="1" stopColor="#d9a21b" stopOpacity="0" /></linearGradient>
            <linearGradient id="sq-gold-r" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#d9a21b" /><stop offset="0.5" stopColor="#fff0a8" /><stop offset="1" stopColor="#d9a21b" stopOpacity="0" /></linearGradient>
            <linearGradient id="sq-band" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff0a8" /><stop offset="0.3" stopColor="#d9a21b" /><stop offset="0.6" stopColor="#fff4c2" /><stop offset="1" stopColor="#d9a21b" /></linearGradient>
            <linearGradient id="sq-red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8161d" /><stop offset="1" stopColor="#6e0b10" /></linearGradient>
          </defs>
          <path d="M0 120C180 60 360 30 560 24" fill="none" stroke="url(#sq-gold)" strokeWidth="5" />
          <path d="M1440 120C1260 60 1080 30 880 24" fill="none" stroke="url(#sq-gold-r)" strokeWidth="5" />
        </svg>
        <Reveal className="relative site-container flex items-center justify-center gap-6 pt-8">
          <Image src={LAUREL} alt="" width={246} height={342} className="aw-sway hidden lg:block shrink-0 h-32 w-auto" aria-hidden="true" />
          <div className="relative w-full max-w-4xl">
            <blockquote className={`relative rounded-full p-[3px] ${GOLD_FRAME} shadow-[0_26px_50px_-22px_rgba(122,15,20,0.85),0_0_30px_rgba(240,191,60,0.35)]`}>
              <div className="relative rounded-full bg-[radial-gradient(ellipse_at_50%_0%,#b3262c_0%,#98141a_45%,#6e0b10_100%)] p-2">
                <div className="relative rounded-full ring-1 ring-[#f0cf7a]/80 px-8 sm:px-16 pt-9 pb-7 text-center text-white">
                  <span className="absolute inset-0 overflow-hidden rounded-full pointer-events-none" aria-hidden="true"><span className="ll-shine absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/20 to-transparent" style={{ animationDelay: "2s" }} /></span>
                  <p className="relative text-xl sm:text-[1.7rem] italic leading-snug" style={SERIF}>
                    Every champion was once a child who was given a ground.<br className="hidden sm:block" /> <span className="font-bold text-[#fad000]">At ACHARIYA, every child is given one.</span>
                  </p>
                </div>
              </div>
            </blockquote>
            <span className="absolute inset-x-0 -top-8 flex justify-center pointer-events-none" aria-hidden="true">
              <Quote className="aw-float w-14 h-14 rotate-180 text-[#e8b531] fill-[#f6c945] drop-shadow-[0_4px_6px_rgba(120,60,0,0.4)]" />
            </span>
          </div>
          <Image src={LAUREL} alt="" width={246} height={342} style={{ animationDelay: "-2.5s" }} className="aw-sway hidden lg:block shrink-0 h-32 w-auto -scale-x-100" aria-hidden="true" />
        </Reveal>
        <div className="relative mt-6 flex items-center justify-center gap-1.5" aria-hidden="true">
          <span className="h-[2px] w-28 sm:w-56 bg-gradient-to-r from-transparent to-[#c9962c]" />
          <span className="w-2.5 h-2.5 rotate-45 border-2 border-[#c9962c]" />
          <span className="w-3.5 h-3.5 rotate-45 bg-gradient-to-br from-[#fff0a8] to-[#c9962c]" />
          <span className="w-2.5 h-2.5 rotate-45 border-2 border-[#c9962c]" />
          <span className="h-[2px] w-28 sm:w-56 bg-gradient-to-l from-transparent to-[#c9962c]" />
        </div>

        <div className="relative site-container mt-10 sm:mt-12 max-w-5xl">
          <span style={{ animationDelay: "-3s" }} className="aw-float hidden xl:block pointer-events-none absolute -right-52 min-[1700px]:-right-80 top-20 w-48 h-48 min-[1700px]:w-64 min-[1700px]:h-64" aria-hidden="true">
            <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014564/art-cap-pencils_fjsura.webp" alt="" fill sizes="260px" className="object-contain drop-shadow-[0_16px_20px_rgba(120,80,0,0.28)]" />
          </span>
          <Reveal className="text-center">
            <span className={`mx-auto flex items-center justify-center w-11 h-11 rounded-full ${RED_MEDAL}`} aria-hidden="true">
              <MessagesSquare size={20} strokeWidth={2} />
            </span>
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-3 flex items-center justify-center gap-4 font-bold uppercase tracking-wide text-[#14183a]" style={SERIF}>
              <span className="hidden sm:block h-[2px] w-16 bg-gradient-to-r from-transparent to-[#c9962c]" aria-hidden="true" />
              <span style={SERIF}>Sports Infrastructure: <span className="text-[#98141a]">Quick Answers</span></span>
              <span className="hidden sm:block h-[2px] w-16 bg-gradient-to-l from-transparent to-[#c9962c]" aria-hidden="true" />
            </h2>
          </Reveal>
          <Reveal className="mt-7">
            <FaqAccordion faqs={SPORTS_FAQS} icons={["q"]} chevron />
          </Reveal>
        </div>
      </section>
    </>
  );
}
