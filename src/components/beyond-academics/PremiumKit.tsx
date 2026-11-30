import type { ReactNode } from "react";
import Image from "@/components/ui/SmartImage";
import { MessagesSquare, Quote, type LucideIcon } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { FlowArt } from "@/components/beyond-academics/StageArt";
import SparklesBg from "@/components/awards/Sparkles";
import FaqAccordion, { type FaqIcon } from "@/components/awards/FaqAccordion";
import JsonLd from "@/components/seo/JsonLd";
import { faqSchema, type Faq } from "@/lib/seo";

// Shared pieces for the Infrastructure pages, in the same style as Think Rooms, Centre of Excellence and Sports

export const SERIF = { fontFamily: "var(--font-founder), serif" };
export const RED_MEDAL = "bg-[radial-gradient(circle_at_40%_30%,#d23a40_0%,#a8161d_55%,#6e0b10_100%)] ring-[3px] ring-[#f0cf7a] text-[#fbe7b0] shadow-[0_8px_16px_-6px_rgba(110,11,16,0.8)]";
export const GOLD_TEXT = "bg-[linear-gradient(180deg,#ffe28a_0%,#f0bf3c_60%,#d99a1c_100%)] bg-clip-text text-transparent";
export const GOLD_FRAME = "bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_35%,#a86a05_60%,#f6d77a_100%)]";
export const GLOW_CARD = "border-[1.5px] border-[#f0c35a] shadow-[0_0_26px_rgba(240,191,60,0.3),inset_0_0_18px_rgba(240,191,60,0.12)] bg-[linear-gradient(170deg,rgba(255,255,255,0.10)_0%,rgba(40,30,90,0.35)_100%)]";
export const LAUREL = "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032743/laurel-left-v2_spdos6.webp";

export function Diamond({ dark = false }: { dark?: boolean }) {
  const c = dark ? "#e8b531" : "#c9962c";
  return (
    <span className="mt-4 mx-auto flex items-center justify-center gap-2" aria-hidden="true">
      <span className="h-[2px] w-24 sm:w-40" style={{ background: `linear-gradient(to right, transparent, ${c})` }} />
      <span className="w-2.5 h-2.5 rotate-45 bg-gradient-to-br from-[#fff0a8] to-[#c9962c]" />
      <span className="h-[2px] w-24 sm:w-40" style={{ background: `linear-gradient(to left, transparent, ${c})` }} />
    </span>
  );
}

// A medal with an icon
export function RedMedal({ icon: Icon, size = "w-14 h-14", iconSize = 24, spin = false }: { icon: LucideIcon; size?: string; iconSize?: number; spin?: boolean }) {
  return (
    <span className={`shrink-0 flex items-center justify-center rounded-full ring-4 ${size} ${RED_MEDAL} ${spin ? "transition-transform duration-700 group-hover:rotate-[360deg]" : ""}`} aria-hidden="true">
      <Icon size={iconSize} strokeWidth={1.8} />
    </span>
  );
}

// A heading across the top of a section: ACHARIYA in spaced capitals, the title, laurels and a gold divider
export function KitHeading({ children, eyebrow = "ACHARIYA", dark = false, small = false }: { children: ReactNode; eyebrow?: string; dark?: boolean; small?: boolean }) {
  return (
    <Reveal className={`relative text-center mx-auto ${small ? "max-w-[52rem] sm:px-24" : "max-w-[64rem] lg:px-32"}`}>
      <Image src={LAUREL} alt="" width={246} height={342} className={`aw-sway hidden ${small ? "sm:block h-24" : "lg:block h-32"} pointer-events-none absolute left-0 top-2 w-auto`} aria-hidden="true" />
      <Image src={LAUREL} alt="" width={246} height={342} style={{ animationDelay: "-2.5s" }} className={`aw-sway hidden ${small ? "sm:block h-24" : "lg:block h-32"} pointer-events-none absolute right-0 top-2 w-auto -scale-x-100`} aria-hidden="true" />
      {eyebrow && (
        <p className={`flex items-center justify-center gap-4 text-[11px] sm:text-sm lg:text-base font-extrabold uppercase tracking-[0.2em] sm:tracking-[0.35em] ${dark ? "text-[#f0cf7a]" : "text-[#98141a]"}`}>
          <span className="h-[2px] w-6 sm:w-14 lg:w-24 shrink-0 bg-gradient-to-r from-transparent to-[#c9962c]" aria-hidden="true" />
          {eyebrow}
          <span className="h-[2px] w-6 sm:w-14 lg:w-24 shrink-0 bg-gradient-to-l from-transparent to-[#c9962c]" aria-hidden="true" />
        </p>
      )}
      <h2 className={`mt-2 font-bold leading-tight ${small ? "text-2xl sm:text-3xl lg:text-4xl" : "text-[1.75rem] sm:text-4xl lg:text-[3.2rem]"} ${dark ? "text-white" : "text-[#14183a]"}`} style={SERIF}>
        {children}
      </h2>
      <Diamond dark={dark} />
    </Reveal>
  );
}

// A cream section with red and gold corners, faint gold lines and sparkles
// Corner colours: maroon (default) or royal navy, both edged in gold
const CORNER_TONES = {
  red: ["#6e0b10", "#a8161d"],
  navy: ["#0f1233", "#2a2470"],
} as const;

// The cream section's look on its own: coloured corners top and bottom (the "wings"), faint gold wave lines and sparkles.
// It fills its parent behind the content, so it can be dropped into any section that is 'relative isolate'.
export function CreamDecor({ id, bottom = true, tone = "red", className = "" }: { id?: string; bottom?: boolean; tone?: keyof typeof CORNER_TONES; className?: string }) {
  const k = id ?? "cs";
  return (
    <span className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1440 240" preserveAspectRatio="none" className="absolute inset-x-0 top-0 w-full h-14 sm:h-24 lg:h-36">
        <defs>
          <linearGradient id={`${k}-red`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={CORNER_TONES[tone][0]} /><stop offset="1" stopColor={CORNER_TONES[tone][1]} /></linearGradient>
          <linearGradient id={`${k}-gold`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff0a8" /><stop offset="0.35" stopColor="#d9a21b" /><stop offset="0.7" stopColor="#fff4c2" /><stop offset="1" stopColor="#d9a21b" /></linearGradient>
        </defs>
        <path d="M0 0H330C220 30 110 70 0 140Z" fill={`url(#${k}-red)`} />
        <path d="M0 150C110 80 230 34 370 0" fill="none" stroke={`url(#${k}-gold)`} strokeWidth="7" />
        <path d="M1440 0H1110C1220 30 1330 70 1440 140Z" fill={`url(#${k}-red)`} />
        <path d="M1440 150C1330 80 1210 34 1070 0" fill="none" stroke={`url(#${k}-gold)`} strokeWidth="7" />
      </svg>
      {bottom && (
        <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 w-full h-16 sm:h-24">
          <path d="M0 40C120 110 260 150 420 160H0Z" fill={`url(#${k}-red)`} />
          <path d="M0 26C130 104 280 146 470 160" fill="none" stroke={`url(#${k}-gold)`} strokeWidth="6" />
          <path d="M1440 40C1320 110 1180 150 1020 160H1440Z" fill={`url(#${k}-red)`} />
          <path d="M1440 26C1310 104 1160 146 970 160" fill="none" stroke={`url(#${k}-gold)`} strokeWidth="6" />
          <path d="M300 160C600 128 840 128 1140 160" fill="none" stroke={`url(#${k}-gold)`} strokeWidth="2" opacity="0.7" />
        </svg>
      )}
      <svg viewBox="0 0 1440 900" preserveAspectRatio="none" className="hidden md:block absolute inset-0 w-full h-full opacity-60">
        {[0, 1, 2, 3, 4, 5].map((n) => (
          <path key={n} d={`M0 ${520 + n * 14}C360 ${430 + n * 14} 760 ${640 + n * 14} 1440 ${470 + n * 14}`} fill="none" stroke="#e8c97a" strokeOpacity="0.35" strokeWidth="1" />
        ))}
      </svg>
      <SparklesBg />
    </span>
  );
}

export function CreamSection({ id, children, className = "pt-10 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-28", bottom = true, tone = "red", flow = false }: { id?: string; children: ReactNode; className?: string; bottom?: boolean; tone?: keyof typeof CORNER_TONES; flow?: boolean }) {
  return (
    <section id={id} className={`relative isolate overflow-hidden scroll-mt-36 bg-[radial-gradient(ellipse_at_50%_30%,#ffffff_0%,#fdf8ef_55%,#f7ead2_100%)] ${className}`}>
      <CreamDecor id={id} bottom={bottom} tone={tone} />
      {/* flow: a drifting gold glow and rising gold dust behind the content */}
      {flow && <FlowArt id={`${id}-flow`} lines={false} />}
      <div className="relative">{children}</div>
    </section>
  );
}

// A navy (or maroon) band with gold waves on both edges, red and gold corner ribbons, gold dots and rising sparks
// ribbons: the red and gold ribbons in the corners (navy bands only)
export function Band({ id, children, tone = "navy", className = "pt-12 pb-12 sm:pt-14 sm:pb-14 lg:pt-24 lg:pb-24", ribbons = true, goldCurves = false }: { id: string; children: ReactNode; tone?: "navy" | "maroon"; className?: string; ribbons?: boolean; goldCurves?: boolean }) {
  const bg = tone === "navy" ? "bg-[radial-gradient(ellipse_at_top,#2a3270_0%,#14183a_60%,#0e1130_100%)]" : "bg-[radial-gradient(ellipse_at_50%_40%,#8e1424_0%,#6e0b1a_55%,#4a0610_100%)]";
  return (
    <section id={id} className={`relative overflow-hidden scroll-mt-36 text-white ${bg} ${className}`}>
      <svg viewBox="0 0 1440 70" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 w-full h-10 sm:h-14" aria-hidden="true">
        <defs>
          <linearGradient id={`${id}-band`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff0a8" /><stop offset="0.3" stopColor="#d9a21b" /><stop offset="0.6" stopColor="#fff4c2" /><stop offset="1" stopColor="#d9a21b" /></linearGradient>
          <linearGradient id={`${id}-sweep`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff4c2" /><stop offset="0.5" stopColor="#e8b531" /><stop offset="1" stopColor="#c9962c" stopOpacity="0" /></linearGradient>
          <linearGradient id={`${id}-sweep-r`} x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#fff4c2" /><stop offset="0.5" stopColor="#e8b531" /><stop offset="1" stopColor="#c9962c" stopOpacity="0" /></linearGradient>
        </defs>
        <path d="M0 0H1440V20C1080 60 360 6 0 44Z" fill="#f7ead2" />
        <path d="M0 44C360 6 1080 60 1440 20" fill="none" stroke={`url(#${id}-band)`} strokeWidth="8" />
      </svg>
      <svg viewBox="0 0 1440 70" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-10 sm:h-14" aria-hidden="true">
        <path d="M0 70H1440V36C1080 76 360 4 0 52Z" fill="#fdf8ef" />
        <path d="M0 52C360 4 1080 76 1440 36" fill="none" stroke={`url(#${id}-band)`} strokeWidth="8" />
      </svg>
      {tone === "navy" && ribbons && (
        <svg viewBox="0 0 1440 500" preserveAspectRatio="none" className="hidden md:block pointer-events-none absolute inset-0 w-full h-full" aria-hidden="true">
          <path d="M0 0H420C270 30 120 90 0 190Z" fill="#98141a" />
          <path d="M0 150C120 70 250 22 380 0H0Z" fill="#b3262c" opacity="0.7" />
          <path d="M0 205C130 100 280 32 450 0" fill="none" stroke={`url(#${id}-sweep)`} strokeWidth="10" />
          <path d="M1440 500H1020C1170 470 1320 410 1440 310Z" fill="#98141a" />
          <path d="M1440 350C1320 430 1190 478 1060 500H1440Z" fill="#b3262c" opacity="0.7" />
          <path d="M1440 295C1310 400 1160 468 990 500" fill="none" stroke={`url(#${id}-sweep-r)`} strokeWidth="10" />
        </svg>
      )}
      {goldCurves && (
        // Gold curves sweeping across the top-left and bottom-right corners, with light running along them
        <svg viewBox="0 0 1440 900" preserveAspectRatio="none" className="hidden md:block pointer-events-none absolute inset-0 w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id={`${id}-curve`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff4c2" /><stop offset="0.45" stopColor="#e8b531" /><stop offset="1" stopColor="#c9962c" stopOpacity="0" /></linearGradient>
            <linearGradient id={`${id}-curve-r`} x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#fff4c2" /><stop offset="0.45" stopColor="#e8b531" /><stop offset="1" stopColor="#c9962c" stopOpacity="0" /></linearGradient>
          </defs>
          <path d="M0 130C40 75 85 34 170 0" fill="none" stroke={`url(#${id}-curve)`} strokeWidth="4" />
          <path d="M0 150C46 86 100 40 196 0" fill="none" stroke={`url(#${id}-curve)`} strokeWidth="1.5" opacity="0.8" />
          <path d="M0 130C40 75 85 34 170 0" fill="none" stroke="#fffbe6" strokeWidth="2" strokeLinecap="round" className="sg-flow" />
          <path d="M1440 770C1400 827 1355 866 1270 900" fill="none" stroke={`url(#${id}-curve-r)`} strokeWidth="4" />
          <path d="M1440 752C1394 816 1340 862 1244 900" fill="none" stroke={`url(#${id}-curve-r)`} strokeWidth="1.5" opacity="0.8" />
          <path d="M1440 770C1400 827 1355 866 1270 900" fill="none" stroke="#fffbe6" strokeWidth="2" strokeLinecap="round" className="sg-flow" style={{ animationDelay: "-3.5s" }} />
        </svg>
      )}
      <span className="hidden lg:block pointer-events-none absolute left-0 bottom-0 w-[38%] h-40 bg-[radial-gradient(#e8b531_1px,transparent_1.4px)] [background-size:9px_9px] [mask-image:radial-gradient(ellipse_at_20%_100%,#000_10%,transparent_65%)] opacity-50" aria-hidden="true" />
      <span className="hidden lg:block pointer-events-none absolute right-0 top-0 w-[30%] h-32 bg-[radial-gradient(#e8b531_1px,transparent_1.4px)] [background-size:9px_9px] [mask-image:radial-gradient(ellipse_at_90%_0%,#000_10%,transparent_65%)] opacity-40" aria-hidden="true" />
      {[8, 24, 42, 60, 78, 92].map((x, i) => (
        <span key={x} className="cta-spark pointer-events-none absolute bottom-0 rounded-full bg-[#f2cf63] shadow-[0_0_8px_2px_rgba(242,207,99,0.5)]" style={{ left: `${x}%`, width: 3, height: 3, animationDelay: `${-i * 1.5}s`, animationDuration: `${8 + (i % 3)}s` }} aria-hidden="true" />
      ))}
      <div className="relative">{children}</div>
    </section>
  );
}

// A photo in a gold frame
export function GoldPhoto({ src, alt, aspect = "aspect-[16/10]", sizes, rounded = "rounded-[1.4rem]", label }: { src: Parameters<typeof Image>[0]["src"]; alt: string; aspect?: string; sizes: string; rounded?: string; label?: string }) {
  return (
    <div className={`group p-[3px] ${rounded} ${GOLD_FRAME} shadow-[0_22px_40px_-22px_rgba(120,60,0,0.7)]`}>
      <div className={`relative overflow-hidden ${aspect}`} style={{ borderRadius: "calc(1rem - 1px)" }}>
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
        {label && <span className="absolute left-2 bottom-2 rounded-full bg-[#98141a]/90 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#fbe7b0] ring-1 ring-[#e8b531]">{label}</span>}
      </div>
    </div>
  );
}

// Text beside a photo: a red medal with a gold line running down beside the text
export function Story({ icon, children, className = "" }: { icon: LucideIcon; children: ReactNode; className?: string }) {
  return (
    <div className={`relative pl-20 sm:pl-24 ${className}`}>
      <span className="absolute left-7 sm:left-9 top-16 bottom-0 w-[2px] bg-gradient-to-b from-[#e8b531] via-[#e8b531]/60 to-transparent" aria-hidden="true" />
      <span className="absolute left-0 sm:left-2 top-0"><RedMedal icon={icon} size="w-16 h-16" iconSize={28} /></span>
      {children}
    </div>
  );
}

// Flowing gold lines with light running along them, on both sides of a closing quote
export function QuoteFlow({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 1440 420" preserveAspectRatio="none" className="hidden md:block pointer-events-none absolute inset-x-0 top-0 w-full h-[26rem]" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-flow`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c9962c" stopOpacity="0" /><stop offset="0.5" stopColor="#e8b531" /><stop offset="1" stopColor="#c9962c" stopOpacity="0" /></linearGradient>
      </defs>
      {[0, 1, 2, 3].map((k) => (
        <g key={k}>
          <path d={`M-20 ${110 + k * 26}C120 ${40 + k * 26} 230 ${220 + k * 22} 400 ${150 + k * 24}`} fill="none" stroke={`url(#${id}-flow)`} strokeWidth={k === 1 ? 2.5 : 1.2} opacity={0.75 - k * 0.12} />
          <path d={`M1460 ${110 + k * 26}C1320 ${40 + k * 26} 1210 ${220 + k * 22} 1040 ${150 + k * 24}`} fill="none" stroke={`url(#${id}-flow)`} strokeWidth={k === 1 ? 2.5 : 1.2} opacity={0.75 - k * 0.12} />
        </g>
      ))}
      <path d="M-20 136C120 66 230 242 400 174" fill="none" stroke="#fff4c2" strokeWidth="3" strokeLinecap="round" className="sg-flow" />
      <path d="M1460 136C1320 66 1210 242 1040 174" fill="none" stroke="#fff4c2" strokeWidth="3" strokeLinecap="round" className="sg-flow" style={{ animationDelay: "-3.5s" }} />
      {[[150, 90], [300, 250], [1290, 90], [1140, 250]].map(([x, y], i) => (
        <path key={x} d={`M${x} ${y - 9}L${x + 2.5} ${y - 2.5}L${x + 9} ${y}L${x + 2.5} ${y + 2.5}L${x} ${y + 9}L${x - 2.5} ${y + 2.5}L${x - 9} ${y}L${x - 2.5} ${y - 2.5}Z`} fill="#e8b531" className="aw-twinkle" style={{ animationDelay: `${-i * 0.8}s`, transformOrigin: `${x}px ${y}px` }} />
      ))}
    </svg>
  );
}

// The closing line in a double gold-framed red pill, and the page's quick answers
// leftArt: a picture that floats on the left of the questions
// flow: flowing gold lines with light running along them on both sides of the quote
export function QuoteFaq({ id, quote, faqs, title, icons, leftArt, flow = true }: { id: string; quote?: ReactNode; faqs?: Faq[]; title: string; icons?: FaqIcon[]; leftArt?: string; flow?: boolean }) {
  return (
    <section className="relative overflow-hidden pt-8 lg:pt-12 pb-8 lg:pb-14 bg-[linear-gradient(180deg,#fdf8ef_0%,#faf3e6_100%)]">
      {faqs && <JsonLd data={faqSchema(faqs)} />}
      <SparklesBg />
      {flow && <QuoteFlow id={id} />}
      {quote && (
        <>
          <Reveal className="relative site-container flex items-center justify-center gap-6 pt-8">
            <Image src={LAUREL} alt="" width={246} height={342} className="aw-sway hidden lg:block shrink-0 h-32 w-auto" aria-hidden="true" />
            <div className="relative w-full max-w-4xl">
              <blockquote className={`relative rounded-[2.75rem] sm:rounded-full [&_.rounded-full]:max-sm:rounded-[2.5rem] p-[3px] ${GOLD_FRAME} shadow-[0_26px_50px_-22px_rgba(122,15,20,0.85),0_0_30px_rgba(240,191,60,0.35)]`}>
                <div className="relative rounded-full bg-[radial-gradient(ellipse_at_50%_0%,#b3262c_0%,#98141a_45%,#6e0b10_100%)] p-2">
                  <div className="relative rounded-full ring-1 ring-[#f0cf7a]/80 px-7 sm:px-16 pt-6 pb-4 sm:pt-9 sm:pb-7 text-center text-white">
                    <span className="absolute inset-0 overflow-hidden rounded-full pointer-events-none" aria-hidden="true"><span className="ll-shine absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/20 to-transparent" style={{ animationDelay: "2s" }} /></span>
                    <p className="relative text-[1.0625rem] sm:text-[1.7rem] italic leading-snug" style={SERIF}>{quote}</p>
                  </div>
                </div>
              </blockquote>
              <span className="absolute inset-x-0 -top-8 flex justify-center pointer-events-none" aria-hidden="true">
                <Quote className="aw-float w-10 h-10 sm:w-14 sm:h-14 max-sm:mt-2 rotate-180 text-[#e8b531] fill-[#f6c945] drop-shadow-[0_4px_6px_rgba(120,60,0,0.4)]" />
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
        </>
      )}
      {faqs && (
        <div id={`${id}-faq`} className={`relative site-container max-w-5xl ${quote ? "mt-10 sm:mt-12" : ""}`}>
          <span style={{ animationDelay: "-3s" }} className="aw-float hidden xl:block pointer-events-none absolute -right-52 min-[1700px]:-right-80 top-20 w-48 h-48 min-[1700px]:w-64 min-[1700px]:h-64" aria-hidden="true">
            <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014564/art-cap-pencils_fjsura.webp" alt="" fill sizes="260px" className="object-contain drop-shadow-[0_16px_20px_rgba(120,80,0,0.28)]" />
          </span>
          {leftArt && (
            <span className="kit-sway hidden xl:block pointer-events-none absolute -left-52 min-[1700px]:-left-80 top-24 w-48 h-48 min-[1700px]:w-64 min-[1700px]:h-64" aria-hidden="true">
              <Image src={leftArt} alt="" fill sizes="260px" className="object-contain drop-shadow-[0_16px_20px_rgba(120,80,0,0.28)]" />
            </span>
          )}
          <Reveal className="text-center">
            <span className={`mx-auto flex items-center justify-center w-11 h-11 rounded-full ${RED_MEDAL}`} aria-hidden="true">
              <MessagesSquare size={20} strokeWidth={2} />
            </span>
            <h2 className="text-[1.375rem] min-[400px]:text-[1.75rem] sm:text-4xl lg:text-[2.75rem] leading-tight mt-2 sm:mt-3 flex items-center justify-center gap-4 font-bold uppercase tracking-wide text-[#14183a]" style={SERIF}>
              <span className="hidden sm:block h-[2px] w-16 bg-gradient-to-r from-transparent to-[#c9962c]" aria-hidden="true" />
              <span style={SERIF}>{title}: <span className="text-[#98141a]">Quick Answers</span></span>
              <span className="hidden sm:block h-[2px] w-16 bg-gradient-to-l from-transparent to-[#c9962c]" aria-hidden="true" />
            </h2>
          </Reveal>
          <Reveal className="mt-4 sm:mt-7">
            <FaqAccordion faqs={faqs} icons={icons ?? ["search", "award", "chart"]} />
          </Reveal>
        </div>
      )}
    </section>
  );
}
