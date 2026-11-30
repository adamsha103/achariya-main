import Image from "@/components/ui/SmartImage";
import { BookOpen, Quote, Trophy } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import Reveal from "@/components/ui/Reveal";
import { faqSchema, type Faq } from "@/lib/seo";
import CountUp from "./CountUp";
import FaqAccordion from "./FaqAccordion";
import Sparkles from "./Sparkles";
import HelpCards from "./NeedMoreInfo";

// The closing block of the Awards page on one background: the FAQs with the story in numbers,
// the "Need More Information?" and "Rankings & Records" cards, and the closing quote.
// It also carries the FAQ data for search engines and AI answer tools.
const SERIF = { fontFamily: "var(--font-founder), serif" };
const GOLD_TEXT = "bg-[linear-gradient(180deg,#ffe28a_0%,#f0bf3c_60%,#d99a1c_100%)] bg-clip-text text-transparent";
const MEDAL = "bg-[radial-gradient(circle_at_50%_30%,#fff3a6_0%,#ffd84a_35%,#f2b51c_70%,#d18f0a_100%)]";
const NUMBERS = [
  { value: "600+", label: "World Records" },
  { value: "540+", label: "National Awards" },
  { value: "300+", label: "National Champions" },
];

function Laurel({ className = "", flip }: { className?: string; flip?: boolean }) {
  return (
    <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032743/laurel-left-v2_spdos6.webp" alt="" width={246} height={342} className={`pointer-events-none ${flip ? "-scale-x-100" : ""} ${className}`} aria-hidden="true" />
  );
}

function LaurelTrophy() {
  return (
    <span className="relative mx-auto flex items-center justify-center w-14 h-11" aria-hidden="true">
      <Laurel className="absolute left-0 bottom-0 h-full w-auto" />
      <Laurel flip className="absolute right-0 bottom-0 h-full w-auto" />
      <Trophy size={20} strokeWidth={2.2} className="relative text-[#f6c945] fill-[#f6c945]/30" />
    </span>
  );
}

// Gold dot pattern that fades out at its edges
function Dots({ className = "" }: { className?: string }) {
  return (
    <span
      className={`pointer-events-none absolute w-40 h-72 bg-[radial-gradient(#d9b45a_1.3px,transparent_1.6px)] [background-size:14px_14px] [mask-image:radial-gradient(ellipse,#000_20%,transparent_70%)] opacity-70 ${className}`}
      aria-hidden="true"
    />
  );
}

export default function AwardsFaq({ faqs }: { faqs: Faq[] }) {
  return (
    <section aria-label="Frequently Asked Questions" className="relative overflow-hidden pt-8 lg:pt-12 pb-8 lg:pb-14 bg-[radial-gradient(ellipse_at_50%_0%,#ffffff_0%,#fdf8ef_45%,#f7ecd6_100%)]">
      <JsonLd data={faqSchema(faqs)} />

      {/* Gold sweeps in the top corners, navy and gold waves in the bottom corners */}
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="hidden md:block pointer-events-none absolute inset-x-0 top-0 w-full h-16 lg:h-20" aria-hidden="true">
        <defs>
          <linearGradient id="af-gold-t" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff4c2" />
            <stop offset="0.5" stopColor="#e8b531" />
            <stop offset="1" stopColor="#c9962c" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="af-gold-tr" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0" stopColor="#fff4c2" />
            <stop offset="0.5" stopColor="#e8b531" />
            <stop offset="1" stopColor="#c9962c" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 70C170 20 330 14 520 0H0Z" fill="url(#af-gold-t)" opacity="0.85" />
        <path d="M0 88C200 34 380 26 600 0" fill="none" stroke="url(#af-gold-t)" strokeWidth="2" />
        <path d="M1440 70C1270 20 1110 14 920 0H1440Z" fill="url(#af-gold-tr)" opacity="0.85" />
        <path d="M1440 88C1240 34 1060 26 840 0" fill="none" stroke="url(#af-gold-tr)" strokeWidth="2" />
      </svg>
      <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="hidden md:block pointer-events-none absolute inset-x-0 bottom-0 w-full h-56 lg:h-72" aria-hidden="true">
        <defs>
          <linearGradient id="af-gold" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff4c2" />
            <stop offset="0.5" stopColor="#e8b531" />
            <stop offset="1" stopColor="#c9962c" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="af-gold-r" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0" stopColor="#fff4c2" />
            <stop offset="0.5" stopColor="#e8b531" />
            <stop offset="1" stopColor="#c9962c" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="af-navy" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#26307a" />
            <stop offset="1" stopColor="#0d1240" />
          </linearGradient>
        </defs>
        {/* Left corner */}
        <path d="M0 40C180 30 330 110 560 200H0Z" fill="url(#af-gold)" opacity="0.35" />
        <path d="M0 95C170 80 330 140 470 200H0Z" fill="url(#af-navy)" />
        <path d="M0 62C190 50 360 128 540 200" fill="none" stroke="url(#af-gold)" strokeWidth="6" />
        <path d="M0 125C150 115 290 160 400 200" fill="none" stroke="url(#af-gold)" strokeWidth="1.5" opacity="0.8" />
        {/* Right corner */}
        <path d="M1440 40C1260 30 1110 110 880 200H1440Z" fill="url(#af-gold-r)" opacity="0.35" />
        <path d="M1440 95C1270 80 1110 140 970 200H1440Z" fill="url(#af-navy)" />
        <path d="M1440 62C1250 50 1080 128 900 200" fill="none" stroke="url(#af-gold-r)" strokeWidth="6" />
        <path d="M1440 125C1290 115 1150 160 1040 200" fill="none" stroke="url(#af-gold-r)" strokeWidth="1.5" opacity="0.8" />
      </svg>
      <Sparkles />
      <Dots className="hidden lg:block left-0 top-[42%]" />
      <Dots className="hidden lg:block right-0 top-[30%]" />

      <div className="relative site-container">
        {/* FAQs */}
        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-8 lg:gap-12 items-start">
          <div className="text-center">
            <div className="relative lg:px-16">
              <Laurel className="hidden lg:block absolute left-0 top-4 w-14 h-auto" />
              <Laurel flip className="hidden lg:block absolute right-0 top-4 w-14 h-auto" />
              <span className="inline-flex items-center gap-3 text-xs sm:text-sm font-extrabold uppercase tracking-[0.3em] text-[#b8862a]">
                <span className="h-px w-8 bg-[#c9962c]" aria-hidden="true" />
                Got Questions?
                <span className="h-px w-8 bg-[#c9962c]" aria-hidden="true" />
              </span>
              <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-3 font-bold uppercase leading-[1.1] tracking-wide text-[#98141a]" style={SERIF}>
                Frequently Asked Questions
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-700">
                Quick answers about ACHARIYA&apos;s awards, world records and rankings, and the honours conferred on Dr. J. Arawindhan.
              </p>
              <svg viewBox="0 0 200 14" className="mt-3 mx-auto block w-40 h-auto" aria-hidden="true">
                <path d="M2 10C60 0 140 0 198 10" fill="none" stroke="#c9962c" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>

            {/* A story written in numbers */}
            <div className="relative mt-7 overflow-hidden rounded-3xl p-[1.5px] bg-[linear-gradient(150deg,#f0cf7a_0%,#8f6c22_45%,#e3b64a_100%)] shadow-[0_24px_44px_-24px_rgba(13,18,64,0.8)] text-left">
              <div className="relative overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-[radial-gradient(ellipse_at_20%_0%,#2a3270_0%,#161d5a_55%,#0d1240_100%)] px-5 sm:px-6 pt-5 pb-7 text-white">
                <div className="relative flex items-center gap-3">
                  <span className={`shrink-0 flex items-center justify-center w-11 h-11 rounded-full ${MEDAL} text-[#14183a] shadow-[0_8px_16px_-8px_rgba(0,0,0,0.6)]`} aria-hidden="true">
                    <BookOpen size={20} strokeWidth={2.2} />
                  </span>
                  <p className="font-bold text-lg sm:text-xl leading-snug" style={SERIF}>
                    A Story Written in <span className={GOLD_TEXT} style={SERIF}>Numbers</span>
                  </p>
                </div>
                <dl className="relative mt-5 grid grid-cols-3 divide-x divide-white/15">
                  {NUMBERS.map((n) => (
                    <div key={n.label} className="px-2 text-center">
                      <LaurelTrophy />
                      <dt className="sr-only">{n.label}</dt>
                      <dd><CountUp value={n.value} className={`mt-1 block font-bold text-2xl sm:text-3xl lining-nums ${GOLD_TEXT}`} style={SERIF} /></dd>
                      <dd className="mt-0.5 text-[11px] sm:text-xs leading-tight text-white/85">{n.label}</dd>
                    </div>
                  ))}
                </dl>
                {/* Gold wave along the bottom */}
                <svg viewBox="0 0 400 30" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-5" aria-hidden="true">
                  <path d="M0 26C120 10 260 34 400 12" fill="none" stroke="#e8b531" strokeWidth="2" opacity="0.8" />
                </svg>
              </div>
            </div>
          </div>

          <FaqAccordion faqs={faqs} />
        </div>

        {/* Need More Information? and Rankings & Records */}
        <div className="mt-10 sm:mt-12">
          <HelpCards />
        </div>

        {/* Closing quote */}
        <Reveal className="relative mt-12 sm:mt-14 mx-auto max-w-5xl pt-9">
          <div className="relative rounded-[2rem] p-[2px] bg-[linear-gradient(120deg,#fff0a8_0%,#c9962c_30%,#f0cf7a_55%,#8f6c22_80%,#f0cf7a_100%)] shadow-[0_30px_60px_-28px_rgba(122,15,20,0.95)]">
            <blockquote className="relative overflow-hidden rounded-[calc(2rem-2px)] bg-[radial-gradient(ellipse_at_50%_0%,#c0272e_0%,#98141a_50%,#6e0b10_100%)] px-8 sm:px-28 pt-12 pb-9 text-center text-white">
              <span className="pointer-events-none absolute inset-3 rounded-[1.6rem] border border-[#e8b531]/30" aria-hidden="true" />
              <Laurel className="hidden sm:block absolute left-6 top-1/2 -translate-y-1/2 h-28 w-auto opacity-80" />
              <Laurel flip className="hidden sm:block absolute right-6 top-1/2 -translate-y-1/2 h-28 w-auto opacity-80" />
              <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/15 to-transparent" style={{ animationDelay: "2s" }} aria-hidden="true" />
              <Quote className="relative mx-auto w-8 h-8 rotate-180 text-[#f6c945] fill-[#f6c945]" aria-hidden="true" />
              <p className="relative mt-3 text-xl sm:text-2xl lg:text-[1.8rem] leading-snug italic" style={SERIF}>
                Awards honour what has been done.
                <br className="hidden sm:block" /> ACHARIYA honours{" "}
                <span className={`font-bold ${GOLD_TEXT}`} style={SERIF}>what is still possible in every child.</span>
              </p>
            </blockquote>
          </div>
          {/* Crown medal sitting on the top edge */}
          <span className={`legacy-float absolute left-1/2 top-0 -translate-x-1/2 flex items-center justify-center w-[4.5rem] h-[4.5rem] rounded-full ${MEDAL} ring-4 ring-[#f9f1e1] shadow-[0_12px_24px_-8px_rgba(122,15,20,0.8)]`} aria-hidden="true">
            <svg viewBox="0 0 48 36" className="w-10 h-auto mt-1">
              <path d="M5 11l9 9 10-14 10 14 9-9-3 18H8z" fill="#14140f" />
              <rect x="8" y="30" width="32" height="4" rx="1.5" fill="#14140f" />
              <circle cx="5" cy="9.5" r="3" fill="#14140f" />
              <circle cx="24" cy="4" r="3.2" fill="#14140f" />
              <circle cx="43" cy="9.5" r="3" fill="#14140f" />
            </svg>
          </span>
        </Reveal>
      </div>
    </section>
  );
}
