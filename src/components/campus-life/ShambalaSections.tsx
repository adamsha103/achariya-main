import Image from "@/components/ui/SmartImage";
import type { CSSProperties } from "react";
import { Ban, CameraOff, ChevronRight, CircleCheck, Flame, Globe, ShieldAlert, Sparkles, Sun, UserCheck, Users, VolumeX, type LucideIcon } from "lucide-react";
import { pageSerif } from "@/components/about/PageHero";
import SectionHeading from "@/components/academics/curriculum/SectionHeading";
import CountUp from "@/components/ui/CountUp";
import Reveal from "@/components/ui/Reveal";
import ShambalaTestimonials from "@/components/campus-life/ShambalaTestimonials";
import "./shambala.css";
import { shambalaImg } from "@/data/shambalaImages";

// Shambala page sections. Happy Shambala content is from divyayogam.org/happy-shambala.

const CREAM = "bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_60%,#f9f1e1_100%)]";
const NAVY = "bg-[radial-gradient(ellipse_at_20%_0%,#2a3270_0%,#14183a_60%,#0e1130_100%)] text-white";
const CARD = "rounded-3xl bg-white ring-1 ring-[#ecdfc6] shadow-[0_20px_40px_-34px_rgba(120,80,0,0.8)]";
const GOLD_DISC = "bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_50%,#b57f12_100%)] text-[#14183a]";
const DIVYA = "https://www.divyayogam.org";
const pic = shambalaImg;

// Candle embers drifting up through a dark section
const EMBERS = Array.from({ length: 44 }, (_, i) => ({
  left: `${(i * 37 + (i % 7) * 5) % 100}%`,
  s: `${3 + (i % 5) * 2}px`,
  d: `${7 + (i % 6) * 2}s`,
  delay: `${-((i * 0.9) % 14)}s`,
  x: `${(i % 2 ? 1 : -1) * (10 + (i % 4) * 14)}px`,
}));

// Twinkling points of light scattered over the whole section
const STARS = Array.from({ length: 60 }, (_, i) => ({
  left: `${(i * 53 + 7) % 100}%`,
  top: `${(i * 29 + (i % 5) * 11) % 100}%`,
  s: `${2 + (i % 3)}px`,
  d: `${2 + (i % 5) * 0.8}s`,
  delay: `${-((i * 0.37) % 4)}s`,
}));

function Embers() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {STARS.map((s, i) => (
        <span key={`s${i}`} className={`sh-star ${i % 3 ? "max-sm:hidden" : ""}`} style={{ left: s.left, top: s.top, "--s": s.s, "--d": s.d, "--delay": s.delay } as CSSProperties} />
      ))}
      {EMBERS.map((e, i) => (
        <span key={i} className={`sh-ember ${i % 3 ? "max-sm:hidden" : ""}`} style={{ left: e.left, "--s": e.s, "--d": e.d, "--delay": e.delay, "--x": e.x } as CSSProperties} />
      ))}
    </div>
  );
}

// Animated layer for the Shambala page banner: candle glow, sparks, stars and a turning mandala
const GLOWS = [
  { left: "62%", top: "38%", size: "w-40 h-40", delay: "0s" },
  { left: "78%", top: "22%", size: "w-32 h-32", delay: "-1.1s" },
  { left: "88%", top: "55%", size: "w-44 h-44", delay: "-2.2s" },
  { left: "70%", top: "68%", size: "w-36 h-36", delay: "-0.6s" },
];

export function ShambalaHeroDecor() {
  return (
    <div className="pointer-events-none absolute inset-0 bottom-[26px] sm:bottom-[38px] overflow-hidden" aria-hidden="true">
      {/* Candle glows pulsing over the photo */}
      {GLOWS.map((g, i) => (
        <span key={i} className={`sh-flicker absolute hidden md:block ${g.size} -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,196,90,0.38),transparent_65%)] mix-blend-screen`} style={{ left: g.left, top: g.top, animationDelay: g.delay }} />
      ))}
      {/* Light beam slowly sweeping across */}
      <span className="sh-beam absolute -top-1/2 left-0 h-[200%] w-40 rotate-[18deg] bg-gradient-to-r from-transparent via-[#fff0a8]/15 to-transparent" />
      {/* Turning mandala behind the title */}
      <div className="absolute left-[2%] top-1/2 w-[22rem] h-[22rem] -translate-y-1/2 opacity-40 hidden sm:block">
        <div className="sh-spin-slow absolute inset-0 rounded-full border-2 border-dashed border-[#e8b531]/40" />
        <div className="sh-spin-rev absolute inset-[14%] rounded-full border border-dotted border-[#f2cf63]/50" />
        <div className="sh-rays absolute inset-[-8%] rounded-full opacity-40" />
      </div>
      <Embers />
    </div>
  );
}

// Faint turning mandala rings for the cream sections
function Mandala({ className }: { className: string }) {
  return (
    <div className={`pointer-events-none absolute ${className}`} aria-hidden="true">
      <div className="sh-spin-slow absolute inset-0 rounded-full border-2 border-dashed border-[#e8b531]/30" />
      <div className="sh-spin-rev absolute inset-[12%] rounded-full border border-dotted border-[#c9962c]/40" />
      <div className="sh-rays absolute inset-[-10%] rounded-full opacity-50" />
    </div>
  );
}

// ── Happy Shambala 2026 ──
const PILLARS: { title: string; icon: LucideIcon; text: string }[] = [
  { title: "One Humanity", icon: Users, text: "All ages, all walks of life" },
  { title: "Higher Consciousness", icon: Sparkles, text: "Awaken the infinite within" },
  { title: "Global Meditation", icon: Globe, text: "Seekers worldwide as one" },
  { title: "A Better World", icon: Sun, text: "Peace within, progress beyond" },
];

export function HappyShambalaIntro() {
  return (
    <section className={`relative overflow-hidden pt-8 lg:pt-14 ${CREAM}`}>
      <Mandala className="-left-32 top-10 w-80 h-80" />
      <Mandala className="-right-32 bottom-0 w-96 h-96" />
      <div className="site-container relative">
        <Reveal>
          <SectionHeading label="Meditate • Celebrate • Transform" intro="Join Dr. J. Arawindhan and thousands of seekers worldwide for the Maha Shambala initiation, collective meditation, and spiritual awakening.">
            Happy <span className="text-[#98141a]">Shambala 2026</span>
          </SectionHeading>
        </Reveal>
        <div className="mt-10 lg:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-12 sm:gap-x-5">
          {PILLARS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.12}>
              <div className="group relative h-full rounded-2xl bg-[linear-gradient(180deg,#ffffff_0%,#fdf6e8_100%)] ring-1 ring-[#ecd9ad] text-center shadow-[0_22px_40px_-26px_rgba(120,60,0,0.6)] transition-all duration-500 hover:-translate-y-2 hover:ring-[#e8b531] hover:shadow-[0_0_34px_rgba(240,191,60,0.45)]">
                {/* Gold medallion sitting on the top edge */}
                <span className="absolute left-1/2 -top-8 flex w-16 h-16 -translate-x-1/2 items-center justify-center">
                  <span className="sh-spin-slow absolute inset-0 rounded-full border-2 border-dashed border-[#e8b531]/80" aria-hidden="true" />
                  <span className={`sh-wiggle relative flex w-12 h-12 items-center justify-center rounded-full shadow-[0_6px_14px_-4px_rgba(168,106,5,0.7)] ${GOLD_DISC}`}><p.icon size={21} strokeWidth={1.8} aria-hidden="true" /></span>
                </span>
                <div className="sh-shine overflow-hidden rounded-2xl px-3 pt-12 pb-12 sm:pb-14">
                  <span className={`${pageSerif.className} block font-bold text-base sm:text-xl text-[#14183a]`}>{p.title}</span>
                  <span className="mx-auto mt-2 block h-0.5 w-8 bg-[#e8b531] transition-all duration-500 group-hover:w-16" aria-hidden="true" />
                  {/* Navy and maroon wave with a gold line along the bottom */}
                  <svg className="absolute inset-x-0 bottom-0 w-full h-10 sm:h-12" viewBox="0 0 300 48" preserveAspectRatio="none" aria-hidden="true">
                    <defs>
                      <linearGradient id={`pillar-wave-${i}`} x1="0" x2="1">
                        <stop offset="0" stopColor="#14183a" />
                        <stop offset="0.55" stopColor="#3a1450" />
                        <stop offset="1" stopColor="#98141a" />
                      </linearGradient>
                    </defs>
                    <path d="M0 30 C80 6 170 44 300 14 L300 48 L0 48 Z" fill={`url(#pillar-wave-${i})`} />
                    <path d="M0 30 C80 6 170 44 300 14" fill="none" stroke="#e8b531" strokeWidth="2.5" />
                  </svg>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.4} className="relative z-10 mt-8 lg:mt-10 flex flex-wrap justify-center gap-3">
          <a href={`${DIVYA}/maala/`} target="_blank" rel="noopener noreferrer" className="sh-shine sh-btn-shine inline-flex items-center gap-2 rounded-full bg-[#14183a] px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-white shadow-[0_12px_24px_-12px_rgba(20,24,58,0.8)] transition-transform duration-300 hover:-translate-y-0.5">Maala Contribution <ChevronRight size={16} /></a>
          <a href={`${DIVYA}/shambala-contribution/`} target="_blank" rel="noopener noreferrer" className="sh-shine sh-btn-shine inline-flex items-center gap-2 rounded-full bg-[linear-gradient(100deg,#f6d77a,#e8b531_50%,#c9962c)] px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-[#14183a] shadow-[0_12px_24px_-12px_rgba(168,106,5,0.8)] transition-transform duration-300 hover:-translate-y-0.5">Shambala Contribution <ChevronRight size={16} /></a>
        </Reveal>
      </div>

      {/* Sunrise over the hills, closing with a gold wave into the next section */}
      <div className="pointer-events-none relative -mt-6 h-40 sm:h-52 lg:h-64" aria-hidden="true">
        <span className="sh-sun absolute left-1/2 bottom-[34%] w-24 h-24 sm:w-32 sm:h-32 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,#fffbe6_0%,#ffd76a_25%,rgba(255,170,60,0.55)_45%,transparent_70%)]" />
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1440 260" preserveAspectRatio="none">
          <defs>
            <linearGradient id="sh-hill-back" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9c3d6" stopOpacity="0.55" /><stop offset="1" stopColor="#b79bb8" stopOpacity="0.4" /></linearGradient>
            <linearGradient id="sh-hill-mid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a5f8f" stopOpacity="0.7" /><stop offset="1" stopColor="#4a2a5c" stopOpacity="0.85" /></linearGradient>
            <linearGradient id="sh-hill-front" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a1d55" /><stop offset="1" stopColor="#1c1440" /></linearGradient>
            <linearGradient id="sh-band" x1="0" x2="1"><stop offset="0" stopColor="#98141a" /><stop offset="0.5" stopColor="#b3262c" /><stop offset="1" stopColor="#7a0f14" /></linearGradient>
            <linearGradient id="sh-gold" x1="0" x2="1"><stop offset="0" stopColor="#b57f12" /><stop offset="0.5" stopColor="#fff0a8" /><stop offset="1" stopColor="#e8b531" /></linearGradient>
          </defs>
          <path d="M0 150 C160 90 300 120 430 95 C560 70 640 120 760 100 C900 76 1040 60 1180 92 C1300 118 1380 96 1440 104 L1440 260 L0 260 Z" fill="url(#sh-hill-back)" />
          <path d="M0 190 C140 150 260 170 400 140 C540 112 620 165 720 150 C840 132 960 120 1100 150 C1240 178 1340 150 1440 158 L1440 260 L0 260 Z" fill="url(#sh-hill-mid)" />
          <path d="M0 225 C220 200 420 238 720 214 C1020 190 1220 232 1440 210 L1440 260 L0 260 Z" fill="url(#sh-hill-front)" />
          <path d="M0 236 C260 214 500 252 760 230 C1020 208 1240 246 1440 226 L1440 260 L0 260 Z" fill="url(#sh-band)" />
          <path d="M0 246 C300 226 520 262 780 240 C1040 218 1250 254 1440 236" fill="none" stroke="url(#sh-gold)" strokeWidth="5" />
          <path d="M0 254 C300 236 520 270 780 250 C1040 230 1250 262 1440 248 L1440 260 L0 260 Z" fill="#1c1a4a" />
        </svg>
      </div>
    </section>
  );
}

// ── Shambala (12.12.12) ──
const STATS = [
  { v: "12.12.12", t: "The First Oneness Meditation" },
  { v: "12,000", t: "Achariyans Came Together" },
  { v: "World Peace", t: "And Harmony" },
];
const ABOUT_SHAMBALA = [
  { title: "What is Shambala?", text: "Meditation in a unique spiral arrangement, with soul-stirring music specially chosen for the occasion and the elevated awareness of fellow meditators." },
  { title: "History", text: "On 12.12.12, 12,000 Achariyans came together for the first Oneness Meditation for world peace and harmony." },
  { title: "Motto", text: "Join us at Shambala to connect and commune with the cosmos. Together, happily, let's make the world a better place to live in." },
];

export function Shambala() {
  return (
    <section className={`relative overflow-hidden py-8 lg:py-14 ${NAVY}`}>
      <Embers />
      <div className="pointer-events-none absolute left-1/2 top-1/3 w-[60rem] h-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(232,181,49,0.14),transparent_60%)]" aria-hidden="true" />
      <div className="site-container relative">
        <Reveal>
          <SectionHeading label="Oneness Meditation" dark>
            <span className="sh-shimmer">Shambala</span>
          </SectionHeading>
        </Reveal>
        <div className="mt-8 grid sm:grid-cols-3 gap-3 sm:gap-4">
          {STATS.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.12}>
              <div className="group sh-gold-border h-full rounded-2xl bg-white/[0.06] backdrop-blur-sm px-4 py-6 text-center transition-transform duration-500 hover:-translate-y-1.5">
                <span className={`${pageSerif.className} sh-shimmer block font-bold text-3xl sm:text-4xl`}>{s.v === "12,000" ? <CountUp value={s.v} /> : s.v}</span>
                <span className="mt-1.5 block text-sm font-semibold text-white/90">{s.t}</span>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-6 grid lg:grid-cols-12 gap-5 lg:gap-8 items-stretch">
          <Reveal from="left" className="lg:col-span-7">
            <figure className="group relative h-full min-h-[280px] lg:min-h-[440px] overflow-hidden rounded-3xl ring-2 ring-[#e8b531]/60 shadow-[0_0_60px_rgba(232,181,49,0.25)]">
              <Image src={pic("mass-meditation")} alt="Hundreds of seekers holding candles in a circular mass meditation at night" fill sizes="(min-width: 1024px) 55vw, 94vw" className="sh-kenburns object-cover" />
              <span className="sh-flicker absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgba(255,190,80,0.25),transparent_60%)]" aria-hidden="true" />
              <figcaption className="absolute left-4 bottom-4 inline-flex items-center gap-2 rounded-full bg-[#0e1130]/75 ring-1 ring-[#e8b531]/70 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#f0cf7a] backdrop-blur-sm">
                <Flame size={14} aria-hidden="true" /> Mass Meditation
              </figcaption>
            </figure>
          </Reveal>
          <div className="lg:col-span-5 flex flex-col gap-3">
            {ABOUT_SHAMBALA.map((item, i) => (
              <Reveal key={item.title} from="right" delay={i * 0.15} className="flex-1">
                <div className="group relative h-full overflow-hidden rounded-2xl bg-white/[0.07] ring-1 ring-white/15 p-5 pl-6 transition-all duration-500 hover:bg-white/[0.11] hover:ring-[#e8b531]">
                  <span className="absolute left-0 top-0 h-full w-1 origin-top scale-y-[0.35] bg-gradient-to-b from-[#f6d77a] to-[#b57f12] transition-transform duration-500 group-hover:scale-y-100" aria-hidden="true" />
                  <h3 className={`${pageSerif.className} font-bold text-xl text-[#f0cf7a]`}>{item.title}</h3>
                  <p className="mt-1 text-sm sm:text-[15px] leading-relaxed text-white/90">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── The rest of the Happy Shambala content ──
const ABOUT_CARDS = [
  { tag: "Our Mission", title: "Know Our Mission!", photo: pic("card-mission"), alt: "Joined hands raised together at Happy Shambala", text: "Shambala in ACHARIYA brings people together of all ages and all areas of life who are interested in exploring their own minds, transforming experience, and awakening our potentials for an enlightened society." },
  { tag: "What You Learn", title: "What You Will Learn?", photo: pic("card-learn"), alt: "Seekers in Happy Shambala T-shirts seated together for meditation", text: "The inner search and the spiritual path are basic requirements like both sides of a coin to bring transformation in the behavior of mankind. Shambala creates a path towards oneness by awakening or expanding consciousness." },
  { tag: "Meditation Benefits", title: "Benefits of Meditation?", photo: pic("card-benefits"), alt: "Aerial view of thousands of seekers meditating in a spiral", text: "Activates swirling of energy through our Chakras, emerging and connecting to the movement of Celestial bodies in the cosmos and the spiraling journey of planet Earth as it travels through the Universe." },
];

const SEEKER_QUALITIES = ["Physically Healthy", "Mentally Strong", "Intellectually Sharp", "Emotionally Balanced", "Spiritually Aligned to ACHARIYA Culture"];

const GUIDELINES: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "Zero Camera Movement", text: "Recording devices and active photography are strictly prohibited inside the meditation sanctuary.", icon: CameraOff },
  { title: "No Movement After Start", text: "To maintain the collective energy field, movement is restricted once the initiation commences.", icon: Ban },
  { title: "Maintain Noble Silence", text: "Observe total noble silence before, during, and after the guided Shambala initiation.", icon: VolumeX },
  { title: "Strictly Adults Only", text: "For deep meditation concentration, infants and children below 12 years are not permitted.", icon: ShieldAlert },
  { title: "Designated Entry & Exit", text: "Please strictly follow specified movement pathways guided by Divya Yogam volunteers.", icon: UserCheck },
  { title: "Cleanliness & Zero Littering", text: "Respect the pristine sanctuary environment. Keep all personal belongings organized.", icon: CircleCheck },
];

// Bento layout: one large photo, one wide, two small
const GALLERY = [
  { src: "gallery-celebration", label: "Shambala Celebration", span: "col-span-2 lg:row-span-2 aspect-[4/3] lg:aspect-auto" },
  { src: "gallery-sadhana", label: "Oneness Sadhana Gathering", span: "col-span-2 aspect-[2/1]" },
  { src: "gallery-inner-peace", label: "Deep Inner Peace", span: "aspect-square" },
  { src: "gallery-awakening", label: "Divine Awakening", span: "aspect-square" },
];

export function HappyShambalaDetails() {
  return (
    <>
      {/* Global Grand Event */}
      <section className={`relative overflow-hidden py-8 lg:py-14 ${CREAM}`}>
        <Mandala className="-right-40 top-16 w-96 h-96" />
        <div className="site-container relative">
          <Reveal>
            <SectionHeading label="About Shambala" intro="Bringing together people of all ages to explore their minds, transform inner experiences, and awaken collective wisdom.">
              Global Grand Event on <span className="text-[#98141a]">Happy Shambala</span>
            </SectionHeading>
          </Reveal>
          <div className="mt-8 lg:mt-10 grid md:grid-cols-3 gap-5 lg:gap-6">
            {ABOUT_CARDS.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.15}>
                <article className={`group sh-shine flex h-full flex-col overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:ring-[#e8b531] hover:shadow-[0_0_40px_rgba(240,191,60,0.4)] ${CARD}`}>
                  {/* The number disc sits half over the photo and half over the text, so it is outside the clipped photo box */}
                  <div className="relative">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image src={c.photo} alt={c.alt} fill sizes="(min-width: 768px) 31vw, 94vw" className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110" />
                    <span className="absolute inset-0 bg-gradient-to-t from-[#14183a]/80 via-transparent to-transparent" aria-hidden="true" />
                    <span className="absolute left-4 bottom-4 rounded-full bg-[#14183a]/80 ring-1 ring-[#e8b531]/70 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#f0cf7a] backdrop-blur-sm">{c.tag}</span>
                  </div>
                    <span className={`absolute right-4 -bottom-5 z-10 flex w-11 h-11 items-center justify-center rounded-full ring-4 ring-white font-bold text-sm transition-transform duration-500 group-hover:rotate-[360deg] ${GOLD_DISC}`} aria-hidden="true">0{i + 1}</span>
                  </div>
                  <div className="flex-1 p-5 sm:p-6">
                    <h3 className={`${pageSerif.className} font-bold text-xl text-[#14183a] transition-colors duration-300 group-hover:text-[#98141a]`}>{c.title}</h3>
                    <span className="mt-2 block h-0.5 w-10 bg-[#e8b531] transition-all duration-500 group-hover:w-24" aria-hidden="true" />
                    <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-slate-600">{c.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Shambala @ ACHARIYA */}
      <section className="relative overflow-hidden py-8 lg:py-14 bg-[#f9f1e1]">
        <div className="site-container grid lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <Reveal from="left" className="lg:col-span-7">
            <div className={`h-full p-6 sm:p-8 ${CARD}`}>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#14183a] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#f0cf7a]"><Sparkles size={13} className="sh-spin-slow" aria-hidden="true" />Deep Inner Transformation</span>
              <h2 className={`${pageSerif.className} mt-4 font-bold text-[1.75rem] sm:text-4xl lg:text-[2.75rem] text-[#14183a]`}>Shambala @ <em className="text-[#98141a]">ACHARIYA</em></h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600">The human is a wonderful being, evolved through millions of forms and intrinsically endowed with tremendous qualities and infinite potentials. The physical body is fantastically sophisticated, with the capability of a vast spectrum of energy and action. At the same time, within each of us, the characters of past unconscious deeds also get accumulated.</p>
              <h3 className={`${pageSerif.className} mt-6 font-bold text-lg sm:text-xl text-[#14183a]`}>We Enrich &amp; Empower Our Seekers To Be:</h3>
              <ul className="mt-3 grid sm:grid-cols-2 gap-2.5">
                {SEEKER_QUALITIES.map((q, i) => (
                  <Reveal as="li" key={q} delay={0.2 + i * 0.1} className={i === SEEKER_QUALITIES.length - 1 ? "sm:col-span-2" : ""}>
                    <span className="group flex items-center gap-3 rounded-xl bg-[#fbf3e2] ring-1 ring-[#e6cf9a] px-4 py-2.5 text-sm sm:text-[15px] font-semibold text-[#14183a] transition-all duration-300 hover:bg-[#14183a] hover:text-white hover:ring-[#e8b531] hover:translate-x-1">
                      <CircleCheck size={18} className="sh-wiggle shrink-0 text-[#c9962c]" aria-hidden="true" />{q}
                    </span>
                  </Reveal>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal from="right" className="lg:col-span-5">
            <div className={`relative flex h-full items-center justify-center overflow-hidden p-6 ${CARD}`}>
              <div className="sh-rays absolute left-1/2 top-1/2 w-[140%] aspect-square -translate-x-1/2 -translate-y-1/2" aria-hidden="true" />
              <div className="sh-float relative w-full max-w-[400px] aspect-[2482/3509]">
                <Image src={pic("maha-shambala-2026-poster")} alt="Maha Shambala 21.12.26 poster" fill sizes="(min-width: 1024px) 30vw, 90vw" className="object-contain drop-shadow-[0_20px_30px_rgba(120,60,0,0.35)]" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Guidelines */}
      <section className={`relative overflow-hidden py-8 lg:py-14 ${CREAM}`}>
        <Mandala className="-left-40 bottom-10 w-96 h-96" />
        <div className="site-container relative">
          <Reveal>
            <SectionHeading label="Sanctuary Rules" intro="Kindly take this checklist into consideration for a peaceful initiation.">
              Oneness Meditation <span className="text-[#98141a]">Guidelines</span>
            </SectionHeading>
          </Reveal>
          <div className="mt-8 lg:mt-10 grid lg:grid-cols-12 gap-4 lg:gap-6 items-stretch">
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              {GUIDELINES.map((g, i) => (
                <Reveal key={g.title} delay={i * 0.08}>
                  <div className="group sh-shine relative flex h-full gap-4 items-start rounded-2xl bg-white ring-1 ring-[#ecdfc6] p-5 shadow-[0_20px_40px_-34px_rgba(120,80,0,0.8)] transition-all duration-500 hover:-translate-y-1.5 hover:ring-[#e8b531] hover:shadow-[0_0_30px_rgba(240,191,60,0.35)]">
                    <span className={`${pageSerif.className} absolute right-4 top-3 text-2xl sm:text-3xl font-bold text-[#e8b531]/20 transition-colors duration-500 group-hover:text-[#e8b531]/50`} aria-hidden="true">0{i + 1}</span>
                    <span className="sh-wiggle w-11 h-11 shrink-0 rounded-xl flex items-center justify-center bg-[#14183a] text-[#f0cf7a] transition-colors duration-300 group-hover:bg-[#98141a]"><g.icon size={20} strokeWidth={1.8} aria-hidden="true" /></span>
                    <span>
                      <span className={`${pageSerif.className} block pr-6 font-bold text-base sm:text-lg leading-snug text-[#14183a]`}>{g.title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-slate-600">{g.text}</span>
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal from="right" className="lg:col-span-5">
              <figure className="sh-gold-border flex h-full flex-col rounded-3xl bg-white p-3 sm:p-4 shadow-[0_20px_40px_-30px_rgba(120,80,0,0.8)]">
                <div className="relative flex-1 min-h-[260px] overflow-hidden rounded-2xl">
                  <Image src={pic("sanctuary-guidance")} alt="Seekers holding candles during Oneness Meditation guidance" fill sizes="(min-width: 1024px) 38vw, 94vw" className="sh-kenburns object-cover" />
                  <span className="sh-flicker absolute inset-0 bg-[radial-gradient(circle_at_45%_45%,rgba(255,190,80,0.3),transparent_60%)]" aria-hidden="true" />
                </div>
                <figcaption className="pt-3 text-center text-xs sm:text-sm font-bold uppercase tracking-[0.15em] text-[#14183a]">Sanctuary Orientation &amp; Guidance</figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className={`relative overflow-hidden py-8 lg:py-14 ${NAVY}`}>
        <Embers />
        <div className="site-container relative">
          <Reveal>
            <SectionHeading label="Photo Highlights" dark>
              Our <span className="sh-shimmer">Gallery</span>
            </SectionHeading>
          </Reveal>
          <div className="mt-8 lg:mt-10 grid grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 gap-3 sm:gap-4">
            {GALLERY.map((g, i) => (
              <Reveal key={g.src} delay={i * 0.12} className={`${g.span}`}>
                <figure className="group sh-shine relative h-full w-full overflow-hidden rounded-2xl sm:rounded-3xl ring-1 ring-[#e8b531]/50 transition-all duration-500 hover:ring-2 hover:ring-[#e8b531] hover:shadow-[0_0_40px_rgba(232,181,49,0.4)]">
                  <Image src={pic(g.src)} alt={`${g.label} at Happy Shambala`} fill sizes={i === 0 ? "(min-width: 1024px) 46vw, 94vw" : "(min-width: 1024px) 23vw, 47vw"} className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110" />
                  <span className="absolute inset-0 bg-gradient-to-t from-[#0e1130]/90 via-[#0e1130]/10 to-transparent transition-opacity duration-500 group-hover:opacity-70" aria-hidden="true" />
                  <figcaption className="absolute left-3 bottom-3 sm:left-5 sm:bottom-5 translate-y-1 transition-transform duration-500 group-hover:translate-y-0">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#14183a]/70 ring-1 ring-[#e8b531]/70 px-2.5 sm:px-3.5 py-1 text-[9px] sm:text-[11px] font-bold uppercase tracking-wider text-[#f0cf7a] backdrop-blur-sm">
                      <Flame size={12} aria-hidden="true" />{g.label}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className={`relative overflow-hidden py-8 lg:py-14 ${CREAM}`}>
        <Mandala className="-right-40 -top-10 w-96 h-96" />
        <div className="site-container relative">
          <Reveal>
            <SectionHeading label="Seeker Testimonials" intro="Real experiences and spiritual transformations shared by Happy Shambala participants.">
              Our Testimonial <span className="text-[#98141a]">Gallery</span>
            </SectionHeading>
          </Reveal>
          <ShambalaTestimonials />
        </div>
      </section>
    </>
  );
}
