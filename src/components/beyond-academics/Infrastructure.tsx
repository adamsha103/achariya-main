import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { CtaDecor } from "@/components/ui/Premium";
import {
  ArrowRight, Award, BadgeCheck, BookOpen, Brain, MessagesSquare, Scale, Building2, BusFront, Cctv, ChevronRight, Crown, FileText, FlaskConical, Flower2, GraduationCap, HandHeart, HeartHandshake, HeartPulse, Landmark, Layers, Leaf, MapPin, Mic, MonitorPlay, Music2, PartyPopper, Quote, Settings, ShieldCheck, Sparkles, Star, TrendingUp, Trophy, Users, Utensils,
} from "lucide-react";
import { GOLD_BORDER, IVORY } from "@/components/home/PremiumParts";
import Reveal from "@/components/ui/Reveal";
import SparklesBg from "@/components/awards/Sparkles";
import FaqAccordion from "@/components/awards/FaqAccordion";
import JsonLd from "@/components/seo/JsonLd";
import { AUDITORIUM_FAQS, CAMPUS_FAQS, CENTRE_OF_EXCELLENCE_FAQS, THINK_ROOM_FAQS } from "@/data/pageFaqs";
import { Band, CreamSection, Diamond, GOLD_TEXT, GoldPhoto, KitHeading, LAUREL, QuoteFaq, RedMedal, Story, QuoteFlow } from "@/components/beyond-academics/PremiumKit";
import { faqSchema } from "@/lib/seo";
import { StageArt } from "@/components/beyond-academics/StageArt";
export { StageArt };
import SectionHeading from "@/components/academics/curriculum/SectionHeading";
import { assetImg } from "@/data/assetImages";

const introPhoto = assetImg("campus/TT-Building.webp");
import {
  AUDITORIUM, CAFETERIA_PHOTOS, CENTRE_OF_EXCELLENCE, ENRICHING_LAB, HEALTH_EQUIPMENT, HEALTH_PHOTO, HEALTH_TEXT, HOSTEL_PHOTOS, ICT_LAB, OTHER_CAMPUSES, PILLARS,
  PUDUCHERRY_CAMPUSES, RESIDENTIAL_FACILITIES, RESIDENTIAL_MORE, SECURITY, SPORTS_FACILITIES, THINK_PHOTOS, TRANSPORT_PHOTOS, TRANSPORT_POINTS, TRANSPORT_TEXT, type Photo,
} from "@/data/infrastructure";

const CREAM = "bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_60%,#f9f1e1_100%)]";
const NAVY = "bg-[radial-gradient(ellipse_at_20%_0%,#2a3270_0%,#14183a_60%,#0e1130_100%)] text-white";
const MAROON = "bg-[radial-gradient(ellipse_at_12%_0%,#b3262c_0%,#98141a_42%,#7a0f14_100%)] text-white";

// A photo that fills its box, so every photo in a row has the same height
function PhotoBox({ photo, className = "", sizes = "(min-width: 1024px) 25vw, 50vw" }: { photo: Photo; className?: string; sizes?: string }) {
  return (
    <figure className={`group relative overflow-hidden rounded-2xl bg-[#14183a] ring-1 ring-[#c9962c]/50 shadow-[0_18px_32px_-22px_rgba(60,30,0,0.8)] ${className}`}>
      <Image src={photo.src} alt={photo.alt} fill sizes={sizes} className={`object-cover ${photo.position ?? "object-center"} transition-transform duration-700 group-hover:scale-105`} />
      {photo.label && (
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0e1130]/95 via-[#0e1130]/70 to-transparent px-3 pt-8 pb-2.5 text-white">
          <span className="block font-bold text-sm leading-snug">{photo.label}</span>
          {photo.note && <span className="block mt-0.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#f0cf7a]">{photo.note}</span>}
        </figcaption>
      )}
    </figure>
  );
}

// One large photo with the rest beside it, all fitting the same fixed height on wide screens
function Mosaic({ photos }: { photos: Photo[] }) {
  const small = photos.length === 3 ? "lg:col-span-2" : "";
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 gap-3 lg:h-[460px]">
      {photos.map((photo, i) => (
        <PhotoBox
          key={photo.src}
          photo={photo}
          sizes={i === 0 ? "(min-width: 1024px) 50vw, 94vw" : "(min-width: 1024px) 25vw, 47vw"}
          className={i === 0 ? "col-span-2 lg:row-span-2 aspect-[3/2] lg:aspect-auto" : `aspect-[4/3] lg:aspect-auto ${small}`}
        />
      ))}
    </div>
  );
}

function Bullets({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className={`flex gap-3 text-sm sm:text-[15px] leading-relaxed ${dark ? "text-white/90" : "text-slate-700"}`}>
          <span className={`mt-[7px] w-2 h-2 shrink-0 rotate-45 ${dark ? "bg-[#e8b531]" : "bg-[#c9962c]"}`} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item, i) => (
        <span key={item} style={{ "--i": i } as React.CSSProperties} className="cur-chip rounded-full bg-[#fbf3e2] ring-1 ring-[#e6cf9a] px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-[#14183a]">
          {item}
        </span>
      ))}
    </div>
  );
}

export function InfrastructureIntro() {
  return (
    <section className={`py-8 lg:py-10 ${CREAM}`}>
      <div className="site-container grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
        <div>
          <SectionHeading label="State-of-the-Art Campuses" align="left">
            Infrastructure <span className="text-[#98141a]">&amp; Facilities</span>
          </SectionHeading>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-700">
            ACHARIYA&apos;s infrastructure blends world class facilities with Indian values, offering serene, green and secure campuses
            designed to inspire learning and holistic growth. We believe that the environment is the third teacher.
          </p>
          <ul className="mt-5 space-y-2.5">
            {PILLARS.map((pillar) => (
              <li key={pillar} className="flex gap-3 items-start font-semibold text-sm sm:text-base leading-snug text-[#14183a]">
                <Sparkles size={17} className="mt-0.5 shrink-0 text-[#c9962c]" aria-hidden="true" />
                <span>{pillar}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="group rounded-3xl p-[5px] prem-sheen relative bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)] shadow-[0_28px_50px_-28px_rgba(120,80,0,0.75)]">
          <div className="relative aspect-[3/2] overflow-hidden rounded-[calc(1.5rem-5px)]">
            <Image src={introPhoto} alt="Aerial view of an ACHARIYA campus" fill preload sizes="(min-width: 1024px) 45vw, 92vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
        </div>
      </div>
    </section>
  );
}

const SERIF = { fontFamily: "var(--font-founder), serif" };

// Our Campuses (ACHARIYA core content, "11. Our Campus")
const CAMPUS_QUALITIES = [
  { icon: Leaf, text: "Green surroundings calm the mind." },
  { icon: MonitorPlay, text: "Smart classrooms sharpen it." },
  { icon: Flower2, text: "Meditation halls still it." },
  { icon: ShieldCheck, text: "Safe, well-supervised premises, with transport and hostel facilities, let parents trust it completely." },
];
const CAMPUS_PLACES = ["Puducherry", "Chennai", "Coimbatore", "Karaikal", "Villupuram", "Tindivanam", "Trichy", "Erode", "Perundurai", "Tirupur", "Dharmapuri"];
const CAMPUS_SPACES = [
  { icon: BookOpen, text: "Smart classrooms, laboratories and libraries." },
  { icon: FlaskConical, text: "Think Labs, ICON Labs, Innovation Labs and Enriching Labs.", links: [{ label: "Think Rooms", href: "/campus-life/infrastructure/think-rooms" }, { label: "Enriching & ICT Labs", href: "/campus-life/infrastructure/enriching-ict-labs" }] },
];

export function Campuses() {
  const [main, second, third] = PUDUCHERRY_CAMPUSES;
  return (
    <>
      <CreamSection id="campuses">
        <div className="site-container">
          <KitHeading>
            Green. <em className="text-[#98141a]" style={SERIF}>Serene.</em> Secure.
          </KitHeading>

          <div className="mt-8 lg:mt-10 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center max-w-[72rem] mx-auto">
            <Reveal from="left">
              <GoldPhoto src={main.src} alt={main.alt} sizes="(min-width: 1024px) 560px, 92vw" />
              <div className="mt-4 grid grid-cols-2 gap-4">
                {[second, third].filter(Boolean).map((p) => (
                  <GoldPhoto key={p.src} src={p.src} alt={p.alt} rounded="rounded-2xl" sizes="(min-width: 1024px) 280px, 46vw" label={p.label} />
                ))}
              </div>
            </Reveal>
            <Reveal from="right" delay={0.1}>
              <Story icon={Building2}>
                <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                  Every ACHARIYA campus is designed as a <strong className="font-bold text-[#98141a]">living space for learning</strong> –
                  world class in its facilities and Indian in its values.
                </p>
                <ul className="mt-6 space-y-3">
                  {CAMPUS_QUALITIES.map((q, i) => (
                    <Reveal as="li" key={q.text} delay={0.15 + i * 0.08} className={`group rounded-2xl p-[1.5px] shadow-[0_14px_26px_-20px_rgba(120,80,0,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(240,191,60,0.4)] ${GOLD_BORDER}`}>
                      <span className={`flex items-center gap-4 rounded-[calc(1rem-1.5px)] px-4 py-3 ${IVORY}`}>
                        <RedMedal icon={q.icon} size="w-11 h-11" iconSize={19} spin />
                        <span className="text-sm sm:text-base font-semibold text-[#14183a]">{q.text}</span>
                      </span>
                    </Reveal>
                  ))}
                </ul>
              </Story>
            </Reveal>
          </div>

          {/* What every campus has */}
          <div className="mt-10 lg:mt-14 grid md:grid-cols-2 gap-x-5 gap-y-12 max-w-[72rem] mx-auto">
            {CAMPUS_SPACES.map((c, i) => (
              <Reveal key={c.text} from={i ? "right" : "left"} delay={i * 0.1} className={`group relative rounded-2xl p-[1.5px] shadow-[0_20px_36px_-24px_rgba(120,80,0,0.7)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_24px_rgba(240,191,60,0.4)] ${GOLD_BORDER}`}>
                <div className={`relative h-full overflow-hidden rounded-[calc(1rem-1.5px)] px-6 pt-11 pb-10 text-center ${IVORY}`}>
                  <p className="font-bold text-lg sm:text-xl leading-snug text-[#14183a]" style={SERIF}>{c.text}</p>
                  {c.links && (
                    <p className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1">
                      {c.links.map((l) => (
                        <Link key={l.href} href={l.href} className="inline-flex items-center gap-1 text-sm font-bold text-[#98141a] hover:text-[#14183a] transition-colors">
                          {l.label} <ChevronRight size={14} aria-hidden="true" />
                        </Link>
                      ))}
                    </p>
                  )}
                  <svg viewBox="0 0 300 60" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-7" aria-hidden="true">
                    <path d="M0 52C100 50 200 34 300 6V60H0Z" fill="#e8b531" fillOpacity="0.8" />
                    <path d="M60 60C150 54 230 40 300 22V60Z" fill="#98141a" />
                  </svg>
                </div>
                <span className="absolute z-10 -top-7 left-1/2 -translate-x-1/2"><RedMedal icon={c.icon} spin /></span>
              </Reveal>
            ))}
          </div>
        </div>
      </CreamSection>

      {/* The campus may change. The ACHARIYA way does not. */}
      <Band id="cp">
        {/* Gold drawings of the campuses, moving gently at the sides */}
        <StageArt kind="school" className="sg-bob left-[4%] top-[14%] w-20 h-20" delay="0s" />
        <StageArt kind="pin" className="cp-drop left-[7%] top-[40%] w-14 h-14" delay="-0.8s" />
        <StageArt kind="tree" className="sg-swing left-[3%] top-[64%] w-20 h-20" delay="-1.6s" />
        <StageArt kind="pin" className="cp-drop left-[8%] top-[86%] w-12 h-12" delay="-2s" />
        <StageArt kind="compass" className="ce-spin right-[5%] top-[16%] w-16 h-16" delay="0s" />
        <StageArt kind="pin" className="cp-drop right-[8%] top-[40%] w-14 h-14" delay="-1.2s" />
        <StageArt kind="school" className="aw-float right-[3%] top-[62%] w-20 h-20" delay="-2.4s" />
        <StageArt kind="tree" className="sg-swing right-[7%] top-[84%] w-16 h-16" delay="-0.4s" />
        <div className="site-container">
          <Reveal className="relative text-center max-w-[52rem] mx-auto sm:px-24">
            <Image src={LAUREL} alt="" width={246} height={342} className="aw-sway hidden sm:block pointer-events-none absolute left-0 top-0 h-24 w-auto" aria-hidden="true" />
            <Image src={LAUREL} alt="" width={246} height={342} style={{ animationDelay: "-2.5s" }} className="aw-sway hidden sm:block pointer-events-none absolute right-0 top-0 h-24 w-auto -scale-x-100" aria-hidden="true" />
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] font-bold leading-tight" style={SERIF}>
              The campus may change.<br /><span className={GOLD_TEXT}>The ACHARIYA way does not.</span>
            </h2>
            <Diamond dark />
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="mt-8 flex flex-wrap justify-center gap-2 sm:gap-3 max-w-5xl mx-auto">
              {CAMPUS_PLACES.map((p) => (
                <li key={p} className="inline-flex items-center gap-1.5 rounded-full border border-[#e8b531]/70 bg-white/[0.07] px-4 py-2 text-sm font-semibold shadow-[0_0_12px_rgba(240,191,60,0.15)] transition-colors hover:bg-white/[0.14] hover:border-[#f0cf7a]">
                  <MapPin size={14} className="text-[#f6c945]" aria-hidden="true" /> {p}
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="mt-8 lg:mt-12 max-w-[76rem] mx-auto">
            <h3 className="flex items-center gap-3 font-bold text-xl sm:text-2xl" style={SERIF}>
              <RedMedal icon={MapPin} size="w-10 h-10" iconSize={17} /> <span className={GOLD_TEXT}>Our Puducherry Campuses</span>
            </h3>
            <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {PUDUCHERRY_CAMPUSES.map((photo) => (
                <PhotoBox key={photo.src} photo={photo} className="aspect-[4/3] ring-2 ring-[#e8b531]/70" />
              ))}
            </div>
            <h3 className="mt-8 lg:mt-10 flex items-center gap-3 font-bold text-xl sm:text-2xl" style={SERIF}>
              <RedMedal icon={MapPin} size="w-10 h-10" iconSize={17} /> <span className={GOLD_TEXT}>Across South India</span>
            </h3>
            <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
              {OTHER_CAMPUSES.map((photo) => (
                <PhotoBox key={photo.src} photo={photo} sizes="(min-width: 1024px) 20vw, 47vw" className="aspect-[4/3] ring-2 ring-[#e8b531]/70 last:col-span-2 sm:last:col-span-1" />
              ))}
            </div>
          </div>
        </div>
      </Band>

      <QuoteFaq id="campuses" faqs={CAMPUS_FAQS} title="Our Campuses" icons={["search", "award"]} />
    </>
  );
}

// The Think Room (ACHARIYA core content, "6. Think Room")
// Photo: the brief asks for students seated in a circle with the coloured thinking hats and one child presenting, with the
// alt text "ACHARIYA students in the Think Room using the thinking hats to solve a problem together." Until that photo is
// added, the existing Think Room photo is shown with an alt text that describes it.
const THINK_ROOM_PHOTO = THINK_PHOTOS[0];
// The Six Thinking Hats, then the Orange Hat, ACHARIYA's own seventh hat
const THINKING_HATS = [
  { name: "White", color: "#e9ecef" },
  { name: "Red", color: "#d9342b" },
  { name: "Black", color: "#33343a" },
  { name: "Yellow", color: "#f2c32c" },
  { name: "Green", color: "#3fae49" },
  { name: "Blue", color: "#4f8fc9" },
  { name: "Orange", color: "#f08a24" },
];
const THINK_OUTCOMES = ["Higher-Order Thinking", "Clear Reasoning", "Confident Expression"];

function ThinkingHat({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 64 40" className="w-14 h-9 sm:w-16 sm:h-10 drop-shadow-[0_6px_6px_rgba(20,24,58,0.25)]" aria-hidden="true">
      <ellipse cx="32" cy="31" rx="30" ry="8" fill={color} stroke="#14183a" strokeOpacity="0.25" />
      <path d="M16 30C15 12 22 3 27 5C30 6 34 6 37 5C42 3 49 12 48 30C38 34 26 34 16 30Z" fill={color} stroke="#14183a" strokeOpacity="0.25" />
      <path d="M16 25C26 29 38 29 48 25V30C38 34 26 34 16 30Z" fill="#14183a" fillOpacity="0.28" />
    </svg>
  );
}

export function ThinkRooms() {
  const RED_MEDAL = "bg-[radial-gradient(circle_at_40%_30%,#d23a40_0%,#a8161d_55%,#6e0b10_100%)] ring-[3px] ring-[#f0cf7a] text-[#fbe7b0] shadow-[0_8px_16px_-6px_rgba(110,11,16,0.8)]";
  const LAUREL = "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032743/laurel-left-v2_spdos6.webp";
  const GOLD_TEXT = "bg-[linear-gradient(180deg,#ffe28a_0%,#f0bf3c_60%,#d99a1c_100%)] bg-clip-text text-transparent";
  const OUTCOME_ICONS = [Brain, Scale, MessagesSquare];
  return (
    <>
      <section id="think-rooms" className="relative overflow-hidden pt-8 pb-8 lg:pt-12 lg:pb-14 scroll-mt-36 bg-[radial-gradient(ellipse_at_50%_30%,#ffffff_0%,#fdf8ef_55%,#f7ead2_100%)]">
        {/* Red corners with gold arcs at the top */}
        <svg viewBox="0 0 1440 240" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 w-full h-24 sm:h-36" aria-hidden="true">
          <defs>
            <linearGradient id="tr-red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6e0b10" /><stop offset="1" stopColor="#a8161d" /></linearGradient>
            <linearGradient id="tr-gold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff0a8" /><stop offset="0.35" stopColor="#d9a21b" /><stop offset="0.7" stopColor="#fff4c2" /><stop offset="1" stopColor="#d9a21b" /></linearGradient>
          </defs>
          <path d="M0 0H330C220 30 110 70 0 140Z" fill="url(#tr-red)" />
          <path d="M0 150C110 80 230 34 370 0" fill="none" stroke="url(#tr-gold)" strokeWidth="7" />
          <path d="M1440 0H1110C1220 30 1330 70 1440 140Z" fill="url(#tr-red)" />
          <path d="M1440 150C1330 80 1210 34 1070 0" fill="none" stroke="url(#tr-gold)" strokeWidth="7" />
        </svg>
        {/* Faint flowing gold lines */}
        <svg viewBox="0 0 1440 900" preserveAspectRatio="none" className="hidden md:block pointer-events-none absolute inset-0 w-full h-full opacity-60" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <path key={k} d={`M0 ${520 + k * 14}C360 ${430 + k * 14} 760 ${640 + k * 14} 1440 ${470 + k * 14}`} fill="none" stroke="#e8c97a" strokeOpacity="0.35" strokeWidth="1" />
          ))}
        </svg>
        <SparklesBg />
        <span className="aw-float hidden 2xl:block pointer-events-none absolute left-4 top-[30%] w-64 h-64" aria-hidden="true">
          <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796030936/think-bulb-books_xvvtgi.webp" alt="" fill sizes="280px" className="object-contain mix-blend-multiply [mask-image:radial-gradient(closest-side,#000_85%,transparent_100%)]" />
        </span>

        <div className="relative site-container">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-14 items-center max-w-[76rem] mx-auto">
            {/* The photo in a white frame, with the other two Think Room photos below */}
            <Reveal from="left">
              <div className="group relative rounded-[1.6rem] bg-white p-2 shadow-[0_26px_50px_-24px_rgba(120,60,0,0.6)] ring-1 ring-[#ecd9ae]">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.2rem]">
                  <Image src={THINK_ROOM_PHOTO.src} alt={THINK_ROOM_PHOTO.alt} fill sizes="(min-width: 1024px) 580px, 92vw" className="object-cover transition-transform duration-[1500ms] group-hover:scale-105" />
                  <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent" aria-hidden="true" />
                  <svg viewBox="0 0 400 110" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-24" aria-hidden="true">
                    <path d="M0 20C120 8 260 40 400 70V110H0Z" fill="#98141a" fillOpacity="0.92" />
                    <path d="M0 20C120 8 260 40 400 70" fill="none" stroke="#e8b531" strokeWidth="4" />
                  </svg>
                  <p className="absolute left-5 bottom-3 text-sm sm:text-base font-semibold leading-snug text-white">
                    One problem. Seven hats.<br /><span className="font-bold text-[#fad000]">Countless possibilities.</span>
                  </p>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4">
                {THINK_PHOTOS.slice(1, 3).map((p) => (
                  <div key={p.src} className="group relative aspect-[16/9] overflow-hidden rounded-2xl bg-white p-1.5 ring-1 ring-[#ecd9ae] shadow-[0_16px_30px_-20px_rgba(120,60,0,0.6)]">
                    <div className="relative h-full overflow-hidden rounded-xl">
                      <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 280px, 46vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Text beside the photo */}
            <div>
            <Reveal from="right" className="relative text-center sm:px-16 mb-8">
              <Image src={LAUREL} alt="" width={246} height={342} className="aw-sway hidden sm:block pointer-events-none absolute left-0 top-6 h-24 w-auto" aria-hidden="true" />
              <Image src={LAUREL} alt="" width={246} height={342} style={{ animationDelay: "-2.5s" }} className="aw-sway hidden sm:block pointer-events-none absolute right-0 top-6 h-24 w-auto -scale-x-100" aria-hidden="true" />
              <p className="flex items-center justify-center gap-3 text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.3em] text-[#98141a]">
                <span className="h-[2px] w-10 bg-gradient-to-r from-transparent to-[#c9962c]" aria-hidden="true" />
                ACHARIYA Infrastructure
                <span className="h-[2px] w-10 bg-gradient-to-l from-transparent to-[#c9962c]" aria-hidden="true" />
              </p>
              <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-2 font-bold leading-tight text-[#14183a]" style={SERIF}>
                The Think Room – <em className="text-[#98141a]" style={SERIF}>Where Every Question Is Welcome</em>
              </h2>
              <span className="mt-4 mx-auto flex items-center justify-center gap-2" aria-hidden="true">
                <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#c9962c]" />
                <span className="w-2 h-2 rotate-45 bg-[#c9962c]" />
                <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#c9962c]" />
              </span>
            </Reveal>
            <Reveal from="right" delay={0.1} className="relative border-l-[2px] border-[#e8b531] pl-12 sm:pl-16">
              <span className="absolute -left-[38px] top-0 flex items-center justify-center w-[4.75rem] h-[4.75rem] rounded-full bg-[radial-gradient(circle_at_50%_35%,#fffdf6_0%,#fbeccb_60%,#f0d391_100%)] ring-[3px] ring-[#e8b531] text-[#7a0f14] shadow-[0_6px_14px_-6px_rgba(150,95,0,0.8)]" aria-hidden="true">
                <Brain size={34} strokeWidth={1.8} />
              </span>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                In the Think Room, a problem is looked at <strong className="font-bold text-[#98141a]">from every side</strong> before
                it is answered. Students practise the <strong className="font-bold text-[#98141a]">Six Thinking Hats</strong> – and the{" "}
                <strong className="font-bold text-[#e0761a]">Orange Hat</strong>, the seventh hat that is ACHARIYA&apos;s own
                addition – building higher-order thinking, clear reasoning and confident expression.
              </p>
              <ul className="mt-8 lg:mt-10 grid sm:grid-cols-3 gap-x-4 gap-y-10">
                {THINK_OUTCOMES.map((o, i) => {
                  const Icon = OUTCOME_ICONS[i];
                  return (
                    <li key={o} className={`group relative rounded-2xl p-[1.5px] shadow-[0_18px_32px_-22px_rgba(120,80,0,0.7)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_22px_rgba(240,191,60,0.4)] ${GOLD_BORDER}`}>
                      <div className={`relative h-full overflow-hidden rounded-[calc(1rem-1.5px)] px-3 pt-9 pb-7 text-center ${IVORY}`}>
                        <span className="relative block font-bold text-sm sm:text-base leading-snug text-[#14183a]" style={SERIF}>{o}</span>
                        <svg viewBox="0 0 300 60" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-6" aria-hidden="true">
                          <path d="M0 52C100 50 200 34 300 6V60H0Z" fill="#e8b531" fillOpacity="0.8" />
                          <path d="M60 60C150 54 230 40 300 22V60Z" fill="#98141a" />
                        </svg>
                      </div>
                      <span className={`absolute z-10 -top-6 left-1/2 -translate-x-1/2 flex items-center justify-center w-12 h-12 rounded-full ring-4 transition-transform duration-700 group-hover:rotate-[360deg] ${RED_MEDAL}`} aria-hidden="true">
                        <Icon size={20} strokeWidth={1.9} />
                      </span>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* The seven hats */}
      <section className="relative overflow-hidden pt-8 pb-8 lg:pt-14 lg:pb-14 text-white bg-[radial-gradient(ellipse_at_top,#2a3270_0%,#14183a_60%,#0e1130_100%)]">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 w-full h-8 sm:h-12" aria-hidden="true">
          <defs>
            <linearGradient id="tr-band" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff0a8" /><stop offset="0.3" stopColor="#d9a21b" /><stop offset="0.6" stopColor="#fff4c2" /><stop offset="1" stopColor="#d9a21b" /></linearGradient>
            <linearGradient id="tr-sweep" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff4c2" /><stop offset="0.5" stopColor="#e8b531" /><stop offset="1" stopColor="#c9962c" stopOpacity="0" /></linearGradient>
            <linearGradient id="tr-sweep-r" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#fff4c2" /><stop offset="0.5" stopColor="#e8b531" /><stop offset="1" stopColor="#c9962c" stopOpacity="0" /></linearGradient>
          </defs>
          <path d="M0 0H1440V14C1080 48 360 -6 0 34Z" fill="#f7ead2" />
          <path d="M0 34C360 -6 1080 48 1440 14" fill="none" stroke="url(#tr-band)" strokeWidth="5" />
        </svg>
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-8 sm:h-12" aria-hidden="true">
          <path d="M0 60H1440V26C1080 66 360 -6 0 46Z" fill="#ffffff" />
          <path d="M0 46C360 -6 1080 66 1440 26" fill="none" stroke="url(#tr-band)" strokeWidth="5" />
        </svg>
        <svg viewBox="0 0 1440 500" preserveAspectRatio="none" className="hidden md:block pointer-events-none absolute inset-0 w-full h-full" aria-hidden="true">
          <path d="M0 0H420C270 30 120 90 0 190Z" fill="#98141a" />
          <path d="M0 150C120 70 250 22 380 0H0Z" fill="#b3262c" opacity="0.7" />
          <path d="M0 205C130 100 280 32 450 0" fill="none" stroke="url(#tr-sweep)" strokeWidth="10" />
          <path d="M0 225C140 120 300 48 500 0" fill="none" stroke="url(#tr-sweep)" strokeWidth="2" opacity="0.8" />
          <path d="M1440 500H1020C1170 470 1320 410 1440 310Z" fill="#98141a" />
          <path d="M1440 350C1320 430 1190 478 1060 500H1440Z" fill="#b3262c" opacity="0.7" />
          <path d="M1440 295C1310 400 1160 468 990 500" fill="none" stroke="url(#tr-sweep-r)" strokeWidth="10" />
          <path d="M1440 275C1300 380 1140 452 940 500" fill="none" stroke="url(#tr-sweep-r)" strokeWidth="2" opacity="0.8" />
        </svg>
        <span className="hidden lg:block pointer-events-none absolute left-0 bottom-0 w-[38%] h-40 bg-[radial-gradient(#e8b531_1px,transparent_1.4px)] [background-size:9px_9px] [mask-image:radial-gradient(ellipse_at_20%_100%,#000_10%,transparent_65%)] opacity-50" aria-hidden="true" />
        <span className="hidden lg:block pointer-events-none absolute right-0 top-0 w-[30%] h-32 bg-[radial-gradient(#e8b531_1px,transparent_1.4px)] [background-size:9px_9px] [mask-image:radial-gradient(ellipse_at_90%_0%,#000_10%,transparent_65%)] opacity-40" aria-hidden="true" />
        {[8, 24, 42, 60, 78, 92].map((x, i) => (
          <span key={x} className="cta-spark pointer-events-none absolute bottom-0 rounded-full bg-[#f2cf63] shadow-[0_0_8px_2px_rgba(242,207,99,0.5)]" style={{ left: `${x}%`, width: 3, height: 3, animationDelay: `${-i * 1.5}s`, animationDuration: `${8 + (i % 3)}s` }} aria-hidden="true" />
        ))}
        {/* Gold drawings of thinking, moving gently at the sides */}
        <StageArt kind="bulb" className="au-glow left-[9%] top-[30%] w-20 h-20" delay="0s" />
        <StageArt kind="question" className="sg-bob left-[4%] top-[58%] w-14 h-14" delay="-1.4s" />
        <StageArt kind="puzzle" className="ce-spin left-[3%] top-[78%] w-12 h-12" delay="0s" />
        <StageArt kind="thought" className="au-note right-[5%] top-[18%] w-20 h-20" delay="-0.8s" />
        <StageArt kind="brain" className="aw-float right-[8%] top-[50%] w-16 h-16" delay="-2s" />
        <StageArt kind="question" className="sg-bob right-[3%] top-[76%] w-12 h-12" delay="-0.5s" />
        <div className="relative site-container">
          <Reveal className="relative text-center max-w-[52rem] mx-auto sm:px-24">
            <Image src={LAUREL} alt="" width={246} height={342} className="aw-sway hidden sm:block pointer-events-none absolute left-0 top-6 h-24 lg:h-28 w-auto" aria-hidden="true" />
            <Image src={LAUREL} alt="" width={246} height={342} style={{ animationDelay: "-2.5s" }} className="aw-sway hidden sm:block pointer-events-none absolute right-0 top-6 h-24 lg:h-28 w-auto -scale-x-100" aria-hidden="true" />
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] font-bold leading-tight" style={SERIF}>
              One problem. Seven hats.<br /><span className={GOLD_TEXT}>Countless possibilities.</span>
            </h2>
            <span className="mt-4 mx-auto flex items-center justify-center gap-2" aria-hidden="true">
              <span className="h-[2px] w-24 sm:w-36 bg-gradient-to-r from-transparent to-[#e8b531]" />
              <span className="w-2.5 h-2.5 rotate-45 bg-gradient-to-br from-[#fff0a8] to-[#c9962c]" />
              <span className="h-[2px] w-24 sm:w-36 bg-gradient-to-l from-transparent to-[#e8b531]" />
            </span>
          </Reveal>
          <ul className="mt-8 lg:mt-10 grid grid-cols-4 sm:grid-cols-7 gap-3 sm:gap-4 max-w-[64rem] mx-auto">
            {THINKING_HATS.map((hat, i) => {
              const own = hat.name === "Orange";
              return (
                <Reveal as="li" key={hat.name} delay={i * 0.07} className={`group flex flex-col items-center rounded-2xl border-[1.5px] px-2 pt-5 pb-4 text-center transition-all duration-300 hover:-translate-y-1.5 ${own ? "col-span-4 sm:col-span-1 border-[#f08a24] shadow-[0_0_28px_rgba(240,138,36,0.55),inset_0_0_18px_rgba(240,138,36,0.25)] bg-[linear-gradient(170deg,rgba(240,138,36,0.22)_0%,rgba(40,30,90,0.35)_100%)]" : "border-[#f0c35a] shadow-[0_0_22px_rgba(240,191,60,0.3),inset_0_0_18px_rgba(240,191,60,0.12)] bg-[linear-gradient(170deg,rgba(255,255,255,0.10)_0%,rgba(40,30,90,0.35)_100%)] hover:shadow-[0_0_26px_rgba(240,191,60,0.45)]"}`}>
                  <span className="flex items-center justify-center w-[4.5rem] h-[4.5rem] rounded-full bg-[radial-gradient(circle_at_50%_35%,#fffdf6_0%,#fbeccb_70%,#f0d391_100%)] ring-2 ring-[#e8b531] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                    <ThinkingHat color={hat.color} />
                  </span>
                  <span className="mt-3 block font-bold text-sm sm:text-base text-white" style={SERIF}>{hat.name}</span>
                  <span className={`mt-0.5 block text-[10px] font-extrabold uppercase tracking-[0.14em] ${own ? "text-[#ffb15c]" : "text-[#f0cf7a]/80"}`}>
                    {own ? "ACHARIYA's 7th Hat" : `Hat ${i + 1}`}
                  </span>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Closing line and quick answers */}
      <section className="relative overflow-hidden pt-8 lg:pt-14 pb-8 lg:pb-14 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_70%,#faf3e6_100%)]">
        <JsonLd data={faqSchema(THINK_ROOM_FAQS)} />
        <SparklesBg />
        <QuoteFlow id="tr-q" />
        {/* Faint gold lines in the corners */}
        <svg viewBox="0 0 1440 600" preserveAspectRatio="none" className="hidden md:block pointer-events-none absolute inset-0 w-full h-full opacity-50" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((k) => (
            <g key={k}>
              <path d={`M0 ${130 + k * 12}C160 ${70 + k * 12} 300 ${60 + k * 12} 420 ${20 + k * 10}`} fill="none" stroke="#e8c97a" strokeWidth="1" />
              <path d={`M1440 ${150 + k * 12}C1280 ${90 + k * 12} 1140 ${80 + k * 12} 1020 ${30 + k * 10}`} fill="none" stroke="#e8c97a" strokeWidth="1" />
            </g>
          ))}
        </svg>
        <Reveal className="relative site-container flex items-center justify-center gap-6">
          <Image src={LAUREL} alt="" width={246} height={342} className="aw-sway hidden lg:block shrink-0 h-32 w-auto" aria-hidden="true" />
          <div className="relative w-full max-w-4xl">
            <blockquote className="relative rounded-full p-[3px] bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_35%,#a86a05_60%,#f6d77a_100%)] shadow-[0_26px_50px_-22px_rgba(122,15,20,0.85),0_0_30px_rgba(240,191,60,0.35)]">
              <div className="relative rounded-full bg-[radial-gradient(ellipse_at_50%_0%,#b3262c_0%,#98141a_45%,#6e0b10_100%)] p-2">
                <div className="relative rounded-full ring-1 ring-[#f0cf7a]/80 px-8 sm:px-16 pt-9 pb-7 text-center text-white">
                  <span className="absolute inset-0 overflow-hidden rounded-full pointer-events-none" aria-hidden="true"><span className="ll-shine absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/20 to-transparent" style={{ animationDelay: "2s" }} /></span>
                  <p className="relative text-xl sm:text-[1.9rem] italic leading-snug" style={SERIF}>
                    Positivity – Possibility – Peak Possibility.<br className="hidden sm:block" /> <span className="font-bold text-[#fad000]">It begins with one thought.</span>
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
        {/* Gold diamonds under the quote */}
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
              <span style={SERIF}>Think Rooms: <span className="text-[#98141a]">Quick Answers</span></span>
              <span className="hidden sm:block h-[2px] w-16 bg-gradient-to-l from-transparent to-[#c9962c]" aria-hidden="true" />
            </h2>
          </Reveal>
          <Reveal className="mt-7">
            <FaqAccordion faqs={THINK_ROOM_FAQS} icons={["search", "orangeHat"]} />
          </Reveal>
        </div>
      </section>
    </>
  );
}

export function Labs() {
  return (
    <section id="labs" className={`py-8 lg:py-14 scroll-mt-36 ${CREAM}`}>
      <div className="site-container space-y-10 sm:space-y-14">
        <div>
          <SectionHeading label="Hands-On Learning">
            Enriching <span className="text-[#98141a]">Lab</span>
          </SectionHeading>
          <div className="mt-8"><Mosaic photos={ENRICHING_LAB} /></div>
        </div>
        <div>
          <SectionHeading label="Digital Learning">
            ICT <span className="text-[#98141a]">Lab</span>
          </SectionHeading>
          <div className="mt-8"><Mosaic photos={ICT_LAB} /></div>
        </div>
      </div>
    </section>
  );
}

// The Auditorium (ACHARIYA core content, "9. Auditorium")
// The core content leaves the seating capacity and the sound, lighting and projection features to be filled in; once
// they are known, add them back into the first paragraph ("With [seating capacity] seats, [features] and a stage…").
const AUDITORIUM_EVENTS = [
  { icon: Users, name: "Assemblies" },
  { icon: Music2, name: "Cultural Evenings" },
  { icon: Mic, name: "Talks by Eminent Guests" },
  { icon: GraduationCap, name: "Graduation Ceremonies" },
  { icon: PartyPopper, name: "Celebrations Through the Year" },
];
const AUDITORIUM_FIRSTS = [
  { icon: Mic, text: "A first speech is delivered" },
  { icon: HandHeart, text: "A first applause is received" },
  { icon: Star, text: "A lifelong confidence is born" },
];

export function Auditorium() {
  const stage = AUDITORIUM[3];
  const gallery = AUDITORIUM.filter((p) => p !== stage);
  return (
    <>
      <CreamSection id="auditorium">
        <div className="site-container">
          <KitHeading>
            A Stage for <em className="text-[#98141a]" style={SERIF}>Every ICON</em>
          </KitHeading>

          <div className="mt-8 lg:mt-10 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center max-w-[72rem] mx-auto">
            <Reveal from="left">
              <GoldPhoto src={stage.src} alt={stage.alt} aspect="aspect-[3/2]" sizes="(min-width: 1024px) 560px, 92vw" />
            </Reveal>
            <Reveal from="right" delay={0.1}>
              <Story icon={Mic}>
                <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                  The ACHARIYA auditorium is where <strong className="font-bold text-[#98141a]">talent meets its audience</strong>. With a
                  stage built for performances of every scale, it hosts assemblies, cultural evenings, talks by eminent guests,
                  graduation ceremonies and celebrations through the year.
                </p>
              </Story>
            </Reveal>
          </div>

          {/* What the auditorium hosts */}
          <ul className="mt-10 lg:mt-16 grid grid-cols-2 md:grid-cols-5 gap-x-4 gap-y-12 max-w-[72rem] mx-auto">
            {AUDITORIUM_EVENTS.map((e, i) => (
              <Reveal as="li" key={e.name} delay={i * 0.07} className={`group relative rounded-2xl p-[1.5px] shadow-[0_22px_40px_-24px_rgba(120,80,0,0.7)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_0_26px_rgba(240,191,60,0.4),0_26px_44px_-24px_rgba(120,80,0,0.75)] ${GOLD_BORDER} ${i === 4 ? "col-span-2 md:col-span-1" : ""}`}>
                <div className={`relative h-full overflow-hidden rounded-[calc(1rem-1.5px)] px-3 pt-11 pb-9 text-center ${IVORY}`}>
                  <h3 className="relative font-bold text-base sm:text-lg leading-snug text-[#14183a]" style={SERIF}>{e.name}</h3>
                  <span className="relative mx-auto mt-2 block h-[3px] w-8 rounded-full bg-gradient-to-r from-[#f2cf63] to-[#c9962c] transition-all duration-500 group-hover:w-14" aria-hidden="true" />
                  <svg viewBox="0 0 300 60" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-6" aria-hidden="true">
                    <path d="M0 52C100 50 200 34 300 6V60H0Z" fill="#e8b531" fillOpacity="0.8" />
                    <path d="M60 60C150 54 230 40 300 22V60Z" fill="#98141a" />
                  </svg>
                </div>
                <span className="absolute z-10 -top-7 left-1/2 -translate-x-1/2"><RedMedal icon={e.icon} spin /></span>
              </Reveal>
            ))}
          </ul>
        </div>
      </CreamSection>

      {/* More than a hall */}
      <Band id="au">
        {/* Stage spotlights sweeping across the band */}
        <span className="au-beam pointer-events-none absolute -top-10 left-[12%] w-56 h-[130%] origin-top bg-[linear-gradient(180deg,rgba(255,240,168,0.35)_0%,rgba(255,240,168,0.08)_60%,transparent_100%)] [clip-path:polygon(45%_0,55%_0,100%_100%,0_100%)]" aria-hidden="true" />
        <span style={{ animationDelay: "-4s" }} className="au-beam pointer-events-none absolute -top-10 right-[12%] w-56 h-[130%] origin-top bg-[linear-gradient(180deg,rgba(255,240,168,0.35)_0%,rgba(255,240,168,0.08)_60%,transparent_100%)] [clip-path:polygon(45%_0,55%_0,100%_100%,0_100%)]" aria-hidden="true" />
        {/* Gold drawings of the stage at the sides: theatre masks, a microphone, music notes and a star */}
        <StageArt kind="masks" className="sg-bob left-[4%] top-[32%] w-24 h-24" delay="0s" />
        <StageArt kind="mic" className="sg-swing left-[6%] top-[58%] w-20 h-20" delay="-1s" />
        <StageArt kind="star" className="aw-float left-[3%] top-[80%] w-16 h-16" delay="-2s" />
        <StageArt kind="notes" className="au-note right-[5%] top-[16%] w-20 h-20" delay="0s" />
        <StageArt kind="curtain" className="sg-bob right-[3%] top-[44%] w-24 h-24" delay="-1.5s" />
        <StageArt kind="notes" className="au-note right-[6%] top-[72%] w-14 h-14" delay="-2.5s" />
        <div className="site-container">
          <Reveal className="relative text-center max-w-[52rem] mx-auto sm:px-24">
            <Image src={LAUREL} alt="" width={246} height={342} className="aw-sway hidden sm:block pointer-events-none absolute left-0 -top-4 h-24 w-auto" aria-hidden="true" />
            <Image src={LAUREL} alt="" width={246} height={342} style={{ animationDelay: "-2.5s" }} className="aw-sway hidden sm:block pointer-events-none absolute right-0 -top-4 h-24 w-auto -scale-x-100" aria-hidden="true" />
            <p className="text-xl sm:text-3xl leading-relaxed" style={SERIF}>
              For an ACHARIYA child, this is more than a hall. <span className={GOLD_TEXT}>It is the place where…</span>
            </p>
            <Diamond dark />
          </Reveal>
          <ul className="mt-9 grid sm:grid-cols-3 gap-4 sm:gap-5 max-w-[64rem] mx-auto">
            {AUDITORIUM_FIRSTS.map((f, i) => (
              <Reveal as="li" key={f.text} delay={i * 0.1} className="group flex items-center gap-4 rounded-2xl border-[1.5px] border-[#f0c35a] bg-white/[0.07] px-5 py-5 shadow-[0_0_24px_rgba(240,191,60,0.3),inset_0_0_16px_rgba(240,191,60,0.12)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_32px_rgba(240,191,60,0.5)]">
                <span className="shrink-0 flex items-center justify-center w-14 h-14 rounded-full ring-2 ring-[#f0cf7a] bg-[radial-gradient(circle_at_40%_30%,#8e1424_0%,#5e0a0e_100%)] text-[#f6c945] shadow-[0_0_16px_rgba(246,201,69,0.45)] transition-transform duration-700 group-hover:rotate-[360deg]" aria-hidden="true">
                  <f.icon size={24} strokeWidth={1.7} />
                </span>
                <span className="font-bold text-base sm:text-lg leading-snug" style={SERIF}>{f.text}</span>
              </Reveal>
            ))}
          </ul>
          {/* Moments from the auditorium */}
          <ul className="mt-8 lg:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-[76rem] mx-auto">
            {gallery.map((p, i) => (
              <Reveal as="li" key={p.src} delay={i * 0.06}>
                <PhotoBox photo={p} className="aspect-[4/3] ring-2 ring-[#e8b531]/70" />
              </Reveal>
            ))}
          </ul>
        </div>
      </Band>

      <QuoteFaq
        id="auditorium"
        quote={<>Excellence through Elite Expressions –<br className="hidden sm:block" /> <span className="font-bold text-[#fad000]">and this is where the expression happens.</span></>}
        faqs={AUDITORIUM_FAQS}
        title="Auditorium"
        icons={["search", "award"]}
      />
    </>
  );
}

// ACHARIYA Centre of Excellence (ACHARIYA core content, "7. Centre of Excellence")
// "It documents the value-based practices…, trains every member of the ACHARIYA family in them, and certifies that they are lived"
const COE_STEPS = [
  { icon: FileText, word: "Documents" },
  { icon: GraduationCap, word: "Trains" },
  { icon: BadgeCheck, word: "Certifies" },
];
const COE_PRACTICES = ["Academic", "Non-Academic", "Administrative"];
const COE_ENGINES = [
  { icon: Trophy, name: "Student Success" },
  { icon: HeartHandshake, name: "Parent Trust" },
  { icon: Users, name: "People Performance" },
  { icon: Building2, name: "Campus Excellence" },
  { icon: TrendingUp, name: "School Growth" },
  { icon: Crown, name: "Leadership Growth" },
];
const COE_WORKS = [
  { title: "The Luminous Legacy", cover: "from-[#98141a] to-[#5e0b10]" },
  { title: "Resonance & Coherence", cover: "from-[#2a3270] to-[#0e1130]" },
  { title: "Purnavidya", cover: "from-[#b57f12] to-[#6e4a06]" },
  { title: "ACHARIYA SAHASRAM", cover: "from-[#7a0f14] to-[#14183a]" },
];

export function CentreOfExcellence() {
  const [wide, ...pair] = CENTRE_OF_EXCELLENCE;
  const RED_MEDAL = "bg-[radial-gradient(circle_at_40%_30%,#d23a40_0%,#a8161d_55%,#6e0b10_100%)] ring-[3px] ring-[#f0cf7a] text-[#fbe7b0] shadow-[0_8px_16px_-6px_rgba(110,11,16,0.8)]";
  const LAUREL = "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032743/laurel-left-v2_spdos6.webp";
  const GOLD_TEXT = "bg-[linear-gradient(180deg,#ffe28a_0%,#f0bf3c_60%,#d99a1c_100%)] bg-clip-text text-transparent";
  const MAROON_CARD = "border-[1.5px] border-[#f0c35a] shadow-[0_0_30px_rgba(240,191,60,0.35),inset_0_0_22px_rgba(240,191,60,0.12)] bg-[linear-gradient(160deg,rgba(255,255,255,0.08)_0%,rgba(60,4,12,0.35)_100%)] hover:shadow-[0_0_38px_rgba(240,191,60,0.5)]";
  const GOLD_RING = "shrink-0 flex items-center justify-center w-16 h-16 rounded-full ring-2 ring-[#f0cf7a] bg-[radial-gradient(circle_at_40%_30%,#8e1424_0%,#5e0a0e_100%)] text-[#f6c945] shadow-[0_0_18px_rgba(246,201,69,0.45)] transition-transform duration-700 group-hover:rotate-[360deg]";
  const diamond = (
    <span className="mt-4 mx-auto flex items-center justify-center gap-2" aria-hidden="true">
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#c9962c]" />
      <span className="w-2 h-2 rotate-45 bg-[#c9962c]" />
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#c9962c]" />
    </span>
  );
  return (
    <>
      <section id="centre-of-excellence" className="relative overflow-hidden pt-8 pb-8 lg:pt-12 lg:pb-14 scroll-mt-36 bg-[radial-gradient(ellipse_at_50%_30%,#ffffff_0%,#fdf8ef_55%,#f7ead2_100%)]">
        {/* Red corners with gold arcs at the top */}
        <svg viewBox="0 0 1440 240" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 w-full h-24 sm:h-36" aria-hidden="true">
          <defs>
            <linearGradient id="ce-red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6e0b10" /><stop offset="1" stopColor="#a8161d" /></linearGradient>
            <linearGradient id="ce-gold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff0a8" /><stop offset="0.35" stopColor="#d9a21b" /><stop offset="0.7" stopColor="#fff4c2" /><stop offset="1" stopColor="#d9a21b" /></linearGradient>
          </defs>
          <path d="M0 0H330C220 30 110 70 0 140Z" fill="url(#ce-red)" />
          <path d="M0 150C110 80 230 34 370 0" fill="none" stroke="url(#ce-gold)" strokeWidth="7" />
          <path d="M1440 0H1110C1220 30 1330 70 1440 140Z" fill="url(#ce-red)" />
          <path d="M1440 150C1330 80 1210 34 1070 0" fill="none" stroke="url(#ce-gold)" strokeWidth="7" />
        </svg>
        {/* Faint flowing gold lines */}
        <svg viewBox="0 0 1440 900" preserveAspectRatio="none" className="hidden md:block pointer-events-none absolute inset-0 w-full h-full opacity-60" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <path key={k} d={`M0 ${520 + k * 14}C360 ${430 + k * 14} 760 ${640 + k * 14} 1440 ${470 + k * 14}`} fill="none" stroke="#e8c97a" strokeOpacity="0.35" strokeWidth="1" />
          ))}
        </svg>
        <SparklesBg />

        {/* Red and gold swoosh in the lower corners */}
        <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-16 sm:h-24" aria-hidden="true">
          <path d="M0 40C120 110 260 150 420 160H0Z" fill="url(#ce-red)" />
          <path d="M0 26C130 104 280 146 470 160" fill="none" stroke="url(#ce-gold)" strokeWidth="6" />
          <path d="M1440 40C1320 110 1180 150 1020 160H1440Z" fill="url(#ce-red)" />
          <path d="M1440 26C1310 104 1160 146 970 160" fill="none" stroke="url(#ce-gold)" strokeWidth="6" />
          <path d="M300 160C600 128 840 128 1140 160" fill="none" stroke="url(#ce-gold)" strokeWidth="2" opacity="0.7" />
        </svg>

        <div className="relative site-container">
          {/* Heading across the top */}
          <Reveal className="relative text-center max-w-[68rem] mx-auto lg:px-32">
            <Image src={LAUREL} alt="" width={246} height={342} className="aw-sway hidden lg:block pointer-events-none absolute left-0 top-2 h-36 w-auto" aria-hidden="true" />
            <Image src={LAUREL} alt="" width={246} height={342} style={{ animationDelay: "-2.5s" }} className="aw-sway hidden lg:block pointer-events-none absolute right-0 top-2 h-36 w-auto -scale-x-100" aria-hidden="true" />
            <p className="flex items-center justify-center gap-4 text-sm sm:text-base font-extrabold uppercase tracking-[0.35em] text-[#98141a]">
              <span className="h-[2px] w-14 sm:w-24 bg-gradient-to-r from-transparent to-[#c9962c]" aria-hidden="true" />
              ACHARIYA
              <span className="h-[2px] w-14 sm:w-24 bg-gradient-to-l from-transparent to-[#c9962c]" aria-hidden="true" />
            </p>
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-2 font-bold leading-tight text-[#14183a]" style={SERIF}>
              <span className="sr-only">ACHARIYA </span>Centre of Excellence –<br />
              <em className="text-[#98141a] lg:whitespace-nowrap" style={SERIF}>Where Vision Becomes System</em>
            </h2>
            <span className="mt-4 mx-auto flex items-center justify-center gap-2" aria-hidden="true">
              <span className="h-[2px] w-24 sm:w-40 bg-gradient-to-r from-transparent to-[#c9962c]" />
              <span className="w-2.5 h-2.5 rotate-45 bg-gradient-to-br from-[#fff0a8] to-[#c9962c]" />
              <span className="h-[2px] w-24 sm:w-40 bg-gradient-to-l from-transparent to-[#c9962c]" />
            </span>
          </Reveal>

          <div className="mt-8 lg:mt-10 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center max-w-[72rem] mx-auto">
            {/* The main room in a gold frame, with two more photos below */}
            <Reveal from="left">
              <div className="group rounded-[1.4rem] p-[3px] bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_35%,#a86a05_60%,#f6d77a_100%)] shadow-[0_26px_50px_-24px_rgba(120,60,0,0.7)]">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[calc(1.4rem-3px)]">
                  <Image src={wide.src} alt={wide.alt} fill sizes="(min-width: 1024px) 560px, 92vw" className="object-cover transition-transform duration-[1500ms] group-hover:scale-105" />
                  <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent" aria-hidden="true" />
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4">
                {pair.map((p) => (
                  <div key={p.src} className="group rounded-2xl p-[3px] bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_35%,#a86a05_60%,#f6d77a_100%)] shadow-[0_16px_30px_-20px_rgba(120,60,0,0.6)]">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-[calc(1rem-3px)]">
                      <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 280px, 46vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                      {p.label && <span className="absolute left-2 bottom-2 rounded-full bg-[#98141a]/90 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#fbe7b0] ring-1 ring-[#e8b531]">{p.label}</span>}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* The story */}
            <Reveal from="right" delay={0.1} className="relative pl-20 sm:pl-24">
              <span className="absolute left-7 sm:left-9 top-16 bottom-0 w-[2px] bg-gradient-to-b from-[#e8b531] via-[#e8b531]/60 to-transparent" aria-hidden="true" />
              <span className={`absolute left-0 sm:left-2 top-0 flex items-center justify-center w-16 h-16 rounded-full ring-4 ${RED_MEDAL}`} aria-hidden="true">
                <Landmark size={28} strokeWidth={1.8} />
              </span>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Every great institution has a vision. Very few have a system that carries that vision,{" "}
                <strong className="font-bold text-[#98141a]">unchanged, into every classroom and every campus</strong>. The ACHARIYA
                Centre of Excellence exists for exactly this.
              </p>
              <p className="mt-4 text-base sm:text-lg text-slate-700 leading-relaxed">
                It documents the value-based practices envisioned by <strong className="font-bold text-[#98141a]">Dr. J. Arawindhan</strong>,
                trains every member of the ACHARIYA family in them, and certifies that they are lived – from the classroom to the
                campus gate.
              </p>
              {/* Documents, trains, certifies */}
              <ul className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
                {COE_STEPS.map((s, i) => (
                  <Reveal as="li" key={s.word} delay={0.2 + i * 0.1} className={`group relative rounded-2xl p-[1.5px] shadow-[0_18px_32px_-22px_rgba(120,80,0,0.7)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_22px_rgba(240,191,60,0.4)] ${GOLD_BORDER}`}>
                    <div className={`relative h-full overflow-hidden rounded-[calc(1rem-1.5px)] px-2 pt-5 pb-8 flex flex-col items-center gap-3 text-center ${IVORY}`}>
                      <span className={`flex items-center justify-center w-14 h-14 rounded-full ring-4 transition-transform duration-700 group-hover:rotate-[360deg] ${RED_MEDAL}`} aria-hidden="true">
                        <s.icon size={24} strokeWidth={1.8} />
                      </span>
                      <span className="relative block font-bold text-xs sm:text-sm uppercase tracking-[0.14em] text-[#14183a]">{s.word}</span>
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

      {/* Knowledge and Skill Matrix, and training for every level */}
      <section className="relative overflow-hidden pt-10 pb-10 lg:pt-16 lg:pb-16 text-white bg-[radial-gradient(ellipse_at_50%_30%,#2a3270_0%,#14183a_60%,#0e1130_100%)]">
        {/* Gold waves on the top and bottom edges */}
        <svg viewBox="0 0 1440 70" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 w-full h-10 sm:h-14" aria-hidden="true">
          <defs>
            <linearGradient id="ce-band" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff0a8" /><stop offset="0.3" stopColor="#d9a21b" /><stop offset="0.6" stopColor="#fff4c2" /><stop offset="1" stopColor="#d9a21b" /></linearGradient>
          </defs>
          <path d="M0 0H1440V20C1080 60 360 6 0 44Z" fill="#f7ead2" />
          <path d="M0 44C360 6 1080 60 1440 20" fill="none" stroke="url(#ce-band)" strokeWidth="9" />
          <path d="M0 56C360 18 1080 72 1440 32" fill="none" stroke="#f0cf7a" strokeWidth="1.5" opacity="0.7" />
        </svg>
        <svg viewBox="0 0 1440 70" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-10 sm:h-14" aria-hidden="true">
          <path d="M0 70H1440V36C1080 76 360 4 0 52Z" fill="#fdf8ef" />
          <path d="M0 52C360 4 1080 76 1440 36" fill="none" stroke="url(#ce-band)" strokeWidth="9" />
          <path d="M0 40C360 -8 1080 64 1440 24" fill="none" stroke="#f0cf7a" strokeWidth="1.5" opacity="0.7" />
        </svg>
        <span className="hidden lg:block pointer-events-none absolute left-0 bottom-0 w-[38%] h-40 bg-[radial-gradient(#e8b531_1px,transparent_1.4px)] [background-size:9px_9px] [mask-image:radial-gradient(ellipse_at_20%_100%,#000_10%,transparent_65%)] opacity-40" aria-hidden="true" />
        <span className="hidden lg:block pointer-events-none absolute right-0 top-0 w-[30%] h-32 bg-[radial-gradient(#e8b531_1px,transparent_1.4px)] [background-size:9px_9px] [mask-image:radial-gradient(ellipse_at_90%_0%,#000_10%,transparent_65%)] opacity-30" aria-hidden="true" />
        {/* Gold drawings of training and certification, moving gently at the sides */}
        <StageArt kind="gear" className="ce-spin left-[3%] top-[10%] w-14 h-14" delay="0s" />
        <StageArt kind="checklist" className="sg-bob left-[14%] bottom-[10%] w-14 h-14" delay="-1.2s" />
        <StageArt kind="badge" className="aw-float right-[14%] top-[10%] w-14 h-14" delay="-2s" />
        <StageArt kind="star" className="sg-bob right-[3%] bottom-[12%] w-12 h-12" delay="-0.6s" />
        <StageArt kind="gear" className="ce-spin-rev right-[4%] top-[14%] w-10 h-10" delay="0s" />
        {/* Cap and books on the left, the certificate scroll on the right */}
        <span className="aw-float hidden xl:block pointer-events-none absolute left-[2%] 2xl:left-[5%] top-1/2 -mt-28 w-56 h-56" aria-hidden="true">
          <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014564/art-cap-pencils_fjsura.webp" alt="" fill sizes="240px" className="object-contain drop-shadow-[0_0_24px_rgba(240,191,60,0.35)]" />
        </span>
        <span style={{ animationDelay: "-3s" }} className="aw-float hidden xl:block pointer-events-none absolute right-[2%] 2xl:right-[5%] top-1/2 -mt-28 w-56 h-56" aria-hidden="true">
          <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014564/art-medal_ukpxsm.webp" alt="" fill sizes="240px" className="object-contain drop-shadow-[0_0_24px_rgba(240,191,60,0.35)]" />
        </span>
        {[8, 24, 42, 60, 78, 92].map((x, i) => (
          <span key={x} className="cta-spark pointer-events-none absolute bottom-0 rounded-full bg-[#f2cf63] shadow-[0_0_8px_2px_rgba(242,207,99,0.5)]" style={{ left: `${x}%`, width: 3, height: 3, animationDelay: `${-i * 1.5}s`, animationDuration: `${8 + (i % 3)}s` }} aria-hidden="true" />
        ))}
        <div className="relative site-container grid md:grid-cols-2 gap-6 lg:gap-8 max-w-[74rem] mx-auto">
          <Reveal from="left" className={`group rounded-3xl p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1.5 ${MAROON_CARD}`}>
            <div className="flex items-center gap-4">
              <span className={GOLD_RING} aria-hidden="true">
                <Layers size={28} strokeWidth={1.7} />
              </span>
              <h3 className="font-bold text-2xl sm:text-3xl leading-tight" style={SERIF}>A Knowledge Matrix and <span className={GOLD_TEXT}>Skill Matrix</span></h3>
            </div>
            <p className="mt-4 sm:pl-[5rem] text-sm sm:text-base text-white/85">Covering academic, non-academic and administrative practices.</p>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {COE_PRACTICES.map((p, i) => {
                const Icon = [GraduationCap, Users, Settings][i];
                return (
                  <li key={p} className="flex items-center gap-2 rounded-full border border-[#e8b531]/80 bg-white/[0.06] px-4 py-2 text-xs sm:text-sm font-semibold transition-colors hover:bg-white/[0.12] hover:border-[#f0cf7a]">
                    <Icon size={16} className="text-[#f6c945]" aria-hidden="true" />
                    {p}
                  </li>
                );
              })}
            </ul>
          </Reveal>
          <Reveal from="right" delay={0.12} className={`group rounded-3xl p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1.5 ${MAROON_CARD}`}>
            <div className="flex items-center gap-4">
              <span className={GOLD_RING} aria-hidden="true">
                <Award size={28} strokeWidth={1.7} />
              </span>
              <h3 className="font-bold text-2xl sm:text-3xl leading-tight" style={SERIF}>Training and Certification <span className={GOLD_TEXT}>for Every Level</span></h3>
            </div>
            <p className="mt-4 sm:pl-[5rem] text-sm sm:text-base text-white/85">From support staff to principals.</p>
            <div className="mt-5 flex items-center gap-3 text-sm font-bold">
              <span className="flex items-center gap-2 rounded-full border border-[#e8b531]/80 bg-white/[0.06] px-4 py-2">
                <Users size={16} className="text-[#f6c945]" aria-hidden="true" />
                Support Staff
              </span>
              <span className="h-[2px] flex-1 bg-gradient-to-r from-[#f0cf7a]/40 via-[#e8b531] to-[#f0cf7a]" aria-hidden="true" />
              <span className="flex items-center gap-1.5 rounded-full bg-[linear-gradient(135deg,#fff0a8_0%,#f6c945_45%,#d99a1c_100%)] px-4 py-2 text-[#5e0a0e] shadow-[0_0_16px_rgba(246,201,69,0.5)]">
                Principals <ArrowRight size={15} strokeWidth={2.5} aria-hidden="true" />
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Six engines of excellence, and the library of ACHARIYA works */}
      <section className="relative overflow-hidden py-8 lg:py-14 bg-[linear-gradient(180deg,#fffdf9_0%,#fdf8ef_100%)]">
        <SparklesBg />
        <div className="relative site-container">
          <Reveal className="relative text-center max-w-[52rem] mx-auto sm:px-28">
            <Image src={LAUREL} alt="" width={246} height={342} className="aw-sway hidden sm:block pointer-events-none absolute left-0 top-2 h-24 lg:h-28 w-auto" aria-hidden="true" />
            <Image src={LAUREL} alt="" width={246} height={342} style={{ animationDelay: "-2.5s" }} className="aw-sway hidden sm:block pointer-events-none absolute right-0 top-2 h-24 lg:h-28 w-auto -scale-x-100" aria-hidden="true" />
            <GraduationCap size={40} strokeWidth={1.6} className="aw-float mx-auto text-[#7a0f14] fill-[#14183a]/80" aria-hidden="true" />
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-1 font-bold leading-tight text-[#14183a]" style={SERIF}>
              Six Engines of <span className="text-[#98141a]">Excellence</span>
            </h2>
            {diamond}
          </Reveal>
          <ul className="mt-10 lg:mt-14 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-x-4 gap-y-12 max-w-[72rem] mx-auto">
            {COE_ENGINES.map((e, i) => (
              <Reveal as="li" key={e.name} delay={(i % 6) * 0.07} className={`group relative rounded-2xl p-[1.5px] shadow-[0_22px_40px_-24px_rgba(120,80,0,0.7)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_0_26px_rgba(240,191,60,0.4),0_26px_44px_-24px_rgba(120,80,0,0.75)] ${GOLD_BORDER}`}>
                <div className={`relative h-full overflow-hidden rounded-[calc(1rem-1.5px)] px-3 pt-11 pb-6 text-center ${IVORY}`}>
                  <h3 className="relative font-bold text-base sm:text-lg leading-snug text-[#14183a]" style={SERIF}>{e.name}</h3>
                  <span className="relative mx-auto mt-2 block h-[3px] w-8 rounded-full bg-gradient-to-r from-[#f2cf63] to-[#c9962c] transition-all duration-500 group-hover:w-14" aria-hidden="true" />
                </div>
                <span className={`absolute z-10 -top-7 left-1/2 -translate-x-1/2 flex items-center justify-center w-14 h-14 rounded-full ring-4 transition-transform duration-700 group-hover:rotate-[360deg] ${RED_MEDAL}`} aria-hidden="true">
                  <e.icon size={24} strokeWidth={1.9} />
                </span>
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-10 lg:mt-16 text-center">
            <span className="flex items-center justify-center gap-4 text-[#d99a1c]" aria-hidden="true">
              <span className="h-[2px] w-20 sm:w-40 bg-gradient-to-r from-transparent to-[#c9962c]" />
              <BookOpen size={34} strokeWidth={1.6} className="fill-[#f6c945]/50" />
              <span className="h-[2px] w-20 sm:w-40 bg-gradient-to-l from-transparent to-[#c9962c]" />
            </span>
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-2 font-bold leading-tight text-[#14183a]" style={SERIF}>
              A Growing Library of <span className="text-[#98141a]">ACHARIYA Works</span>
            </h2>
          </Reveal>

          {/* The books, with the globe and the cap beside them */}
          <div className="relative mt-8 lg:mt-10 max-w-[64rem] mx-auto">
            <span className="aw-float hidden xl:block pointer-events-none absolute -left-72 top-1/2 -mt-32 w-64 h-64" aria-hidden="true">
              <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014564/art-globe-books_bfoldm.webp" alt="" fill sizes="260px" className="object-contain drop-shadow-[0_16px_20px_rgba(120,80,0,0.28)]" />
            </span>
            <span style={{ animationDelay: "-3s" }} className="aw-float hidden xl:block pointer-events-none absolute -right-72 top-1/2 -mt-28 w-64 h-56" aria-hidden="true">
              <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014563/art-cap-books_vuubiq.webp" alt="" fill sizes="260px" className="object-contain drop-shadow-[0_14px_20px_rgba(120,80,0,0.28)]" />
            </span>
            <ul className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7">
              {COE_WORKS.map((w, i) => (
                <Reveal as="li" key={w.title} delay={i * 0.08} className="group">
                  <div className="relative transition-all duration-500 group-hover:-translate-y-2 group-hover:-rotate-2">
                    {/* Page edges on the right */}
                    <span className="absolute top-2 bottom-1 -right-1.5 w-3 rounded-r-md bg-[repeating-linear-gradient(180deg,#fffaf0_0px,#fffaf0_2px,#e8dcc0_3px)] shadow-[2px_2px_6px_rgba(60,30,0,0.3)]" aria-hidden="true" />
                    <div className={`relative aspect-[4/5] overflow-hidden rounded-r-xl rounded-l-sm bg-gradient-to-br ${w.cover} shadow-[10px_24px_40px_-18px_rgba(40,10,0,0.8)] group-hover:shadow-[0_0_30px_rgba(240,191,60,0.5),10px_24px_40px_-18px_rgba(40,10,0,0.8)]`}>
                      {/* Spine with gold bands */}
                      <span className="absolute inset-y-0 left-0 w-4 bg-black/25" aria-hidden="true" />
                      {[12, 18, 76, 82].map((t) => (
                        <span key={t} className="absolute left-0 w-4 h-[2px] bg-[#e8b531]/80" style={{ top: `${t}%` }} aria-hidden="true" />
                      ))}
                      {/* Double gold frame with corner ornaments */}
                      <span className="pointer-events-none absolute top-3 bottom-3 left-7 right-3 rounded-md border-2 border-[#e8b531]/80" aria-hidden="true" />
                      <span className="pointer-events-none absolute top-5 bottom-5 left-9 right-5 rounded-sm border border-[#f0cf7a]/45" aria-hidden="true" />
                      {["left-7 top-3", "right-3 top-3 rotate-90", "right-3 bottom-3 rotate-180", "left-7 bottom-3 -rotate-90"].map((pos) => (
                        <svg key={pos} viewBox="0 0 20 20" className={`pointer-events-none absolute w-5 h-5 text-[#f6c945] ${pos}`} aria-hidden="true">
                          <path d="M2 18V2H18" fill="none" stroke="currentColor" strokeWidth="2" />
                          <circle cx="6" cy="6" r="2" fill="currentColor" />
                        </svg>
                      ))}
                      <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent" style={{ animationDelay: `${i * 1.2}s` }} aria-hidden="true" />
                      <span className="absolute inset-0 left-7 flex flex-col items-center justify-center px-4 pb-6 text-center">
                        <BookOpen size={30} strokeWidth={1.6} className="text-[#f6c945]" aria-hidden="true" />
                        <span className="mt-3 block font-bold text-lg sm:text-xl leading-snug text-white" style={SERIF}>{w.title}</span>
                        <span className="mt-3 block h-[2px] w-10 bg-gradient-to-r from-[#fff0a8] to-[#c9962c]" aria-hidden="true" />
                      </span>
                      {/* Flourish near the foot of the cover */}
                      <svg viewBox="0 0 120 30" className="pointer-events-none absolute left-1/2 bottom-6 ml-2 -translate-x-1/2 w-24 h-6 text-[#f0cf7a]/90" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                        <path d="M60 26C52 16 40 14 30 20C22 25 12 22 8 14" />
                        <path d="M60 26C68 16 80 14 90 20C98 25 108 22 112 14" />
                        <path d="M60 26C56 18 56 10 60 4C64 10 64 18 60 26Z" fill="currentColor" fillOpacity="0.4" />
                        <circle cx="30" cy="12" r="2" fill="currentColor" />
                        <circle cx="90" cy="12" r="2" fill="currentColor" />
                      </svg>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Closing line and quick answers */}
      <section className="relative overflow-hidden pt-8 lg:pt-10 pb-8 lg:pb-14 bg-[linear-gradient(180deg,#fdf8ef_0%,#faf3e6_100%)]">
        <JsonLd data={faqSchema(CENTRE_OF_EXCELLENCE_FAQS)} />
        <SparklesBg />
        <QuoteFlow id="ce-q" />
        <Reveal className="relative site-container flex items-center justify-center gap-6 pt-8">
          <Image src={LAUREL} alt="" width={246} height={342} className="aw-sway hidden lg:block shrink-0 h-32 w-auto" aria-hidden="true" />
          <div className="relative w-full max-w-4xl">
            <blockquote className="relative rounded-full p-[3px] bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_35%,#a86a05_60%,#f6d77a_100%)] shadow-[0_26px_50px_-22px_rgba(122,15,20,0.85),0_0_30px_rgba(240,191,60,0.35)]">
              <div className="relative rounded-full bg-[radial-gradient(ellipse_at_50%_0%,#b3262c_0%,#98141a_45%,#6e0b10_100%)] p-2">
                <div className="relative rounded-full ring-1 ring-[#f0cf7a]/80 px-8 sm:px-16 pt-9 pb-7 text-center text-white">
                  <span className="absolute inset-0 overflow-hidden rounded-full pointer-events-none" aria-hidden="true"><span className="ll-shine absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/20 to-transparent" style={{ animationDelay: "2s" }} /></span>
                  <p className="relative text-xl sm:text-[1.9rem] italic leading-snug" style={SERIF}>
                    Excellence through Elite Expressions –<br className="hidden sm:block" /> <span className="font-bold text-[#fad000]">ensured, not assumed.</span>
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
          <span style={{ animationDelay: "-2s" }} className="aw-float hidden xl:block pointer-events-none absolute -right-56 min-[1700px]:-right-80 top-28 w-48 h-48 min-[1700px]:w-56 min-[1700px]:h-56" aria-hidden="true">
            <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014565/art-open-book_nxsvqq.webp" alt="" fill sizes="240px" className="object-contain drop-shadow-[0_14px_20px_rgba(120,80,0,0.28)]" />
          </span>
          <Reveal className="text-center">
            <span className={`mx-auto flex items-center justify-center w-11 h-11 rounded-full ${RED_MEDAL}`} aria-hidden="true">
              <MessagesSquare size={20} strokeWidth={2} />
            </span>
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-3 flex items-center justify-center gap-4 font-bold uppercase tracking-wide text-[#14183a]" style={SERIF}>
              <span className="hidden sm:block h-[2px] w-16 bg-gradient-to-r from-transparent to-[#c9962c]" aria-hidden="true" />
              <span style={SERIF}>Centre of Excellence: <span className="text-[#98141a]">Quick Answers</span></span>
              <span className="hidden sm:block h-[2px] w-16 bg-gradient-to-l from-transparent to-[#c9962c]" aria-hidden="true" />
            </h2>
          </Reveal>
          <Reveal className="mt-7">
            <FaqAccordion faqs={CENTRE_OF_EXCELLENCE_FAQS} icons={["search", "award"]} />
          </Reveal>
        </div>
      </section>
    </>
  );
}

export function SportsInfrastructure() {
  return (
    <section id="sports-infrastructure" className={`py-8 lg:py-14 scroll-mt-36 ${NAVY}`}>
      <div className="site-container">
        <SectionHeading label="Courts & Fields" dark>
          Sports <span className="text-[#f0cf7a]">Infrastructure</span>
        </SectionHeading>
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {SPORTS_FACILITIES.map((photo) => (
            <PhotoBox key={photo.src} photo={photo} className="aspect-[3/2]" />
          ))}
        </div>
      </div>
    </section>
  );
}

function CardTitle({ icon: Icon, children }: { icon: typeof HeartPulse; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <RedMedal icon={Icon} size="w-12 h-12" iconSize={21} spin />
      <h3 className="font-bold text-xl sm:text-2xl text-[#14183a]" style={SERIF}>{children}</h3>
    </div>
  );
}

// A white card with a gold edge
function GoldCard({ children, className = "", from }: { children: React.ReactNode; className?: string; from?: "left" | "right" }) {
  return (
    <Reveal from={from} className={`group rounded-3xl p-[1.5px] shadow-[0_22px_40px_-26px_rgba(120,80,0,0.7)] transition-shadow duration-300 hover:shadow-[0_0_26px_rgba(240,191,60,0.35),0_22px_40px_-26px_rgba(120,80,0,0.7)] ${GOLD_BORDER}`}>
      <div className={`relative h-full rounded-[calc(1.5rem-1.5px)] p-5 sm:p-7 ${IVORY} ${className}`}>{children}</div>
    </Reveal>
  );
}

export function HealthAndSafety() {
  return (
    <CreamSection id="health-safety">
      <div className="site-container">
        <KitHeading eyebrow="Care on Campus">
          Health, Food <em className="text-[#98141a]" style={SERIF}>&amp; Safety</em>
        </KitHeading>

        <div className="mt-8 lg:mt-10 max-w-[74rem] mx-auto space-y-6">
          <GoldCard from="left" className="grid lg:grid-cols-2 gap-6 items-center">
            <GoldPhoto src={HEALTH_PHOTO.src} alt={HEALTH_PHOTO.alt} aspect="aspect-[4/3]" sizes="(min-width: 1024px) 45vw, 90vw" />
            <div>
              <CardTitle icon={HeartPulse}>Health Centre</CardTitle>
              <div className="mt-4 space-y-3 text-sm sm:text-[15px] leading-relaxed text-slate-700">
                {HEALTH_TEXT.map((text) => <p key={text}>{text}</p>)}
              </div>
              <h4 className="mt-5 flex items-center gap-2 font-bold text-xs uppercase tracking-[0.18em] text-[#98141a]">
                <span className="h-[2px] w-8 bg-gradient-to-r from-transparent to-[#c9962c]" aria-hidden="true" /> Specialized Equipment
              </h4>
              <div className="mt-3"><Chips items={HEALTH_EQUIPMENT} /></div>
            </div>
          </GoldCard>

          <GoldCard from="right" className="grid lg:grid-cols-2 gap-6 items-center">
            <div>
              <CardTitle icon={Utensils}>School Cafeteria</CardTitle>
              <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-slate-700">
                The school cafeteria is designed to make dining a comfortable and enjoyable experience for students, and serves a variety of
                cuisines and meals which are healthy and nourishing.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {CAFETERIA_PHOTOS.map((photo) => <GoldPhoto key={photo.src} src={photo.src} alt={photo.alt} aspect="aspect-[3/2]" rounded="rounded-2xl" sizes="(min-width: 1024px) 280px, 46vw" />)}
            </div>
          </GoldCard>

          <div className="grid md:grid-cols-2 gap-6">
            {SECURITY.map((item, i) => (
              <GoldCard key={item.title} from={i ? "right" : "left"} className="flex flex-col">
                <GoldPhoto src={item.photo.src} alt={item.photo.alt} aspect="aspect-[16/9]" rounded="rounded-2xl" sizes="(min-width: 768px) 45vw, 90vw" />
                <div className="mt-5"><CardTitle icon={i === 0 ? ShieldCheck : Cctv}>{item.title}</CardTitle></div>
                <p className="mt-3 mb-3 text-sm sm:text-[15px] leading-relaxed text-slate-700">{item.intro}</p>
                <Bullets items={item.items} />
              </GoldCard>
            ))}
          </div>
        </div>
      </div>
    </CreamSection>
  );
}

export function SchoolTransport() {
  const [main, ...rest] = TRANSPORT_PHOTOS;
  return (
    <Band id="tr">
      {/* A school bus driving along the foot of the band */}
      <StageArt kind="bus" className="tr-drive left-0 bottom-14 w-20 h-20" delay="0s" />
      {/* Gold drawings of safe journeys at the sides */}
      <StageArt kind="wheel" className="ce-spin left-[4%] top-[16%] w-16 h-16" delay="0s" />
      <StageArt kind="pin" className="cp-drop left-[7%] top-[44%] w-14 h-14" delay="-1s" />
      <StageArt kind="lights" className="sg-bob left-[3%] top-[64%] w-14 h-14" delay="-2s" />
      <StageArt kind="shield" className="aw-float right-[5%] top-[16%] w-16 h-16" delay="-0.6s" />
      <StageArt kind="aid" className="sg-bob right-[3%] top-[44%] w-14 h-14" delay="-1.6s" />
      <StageArt kind="pin" className="cp-drop right-[7%] top-[64%] w-12 h-12" delay="-2.4s" />
      <div className="site-container">
        <KitHeading eyebrow="Safe Journeys" dark>
          School <span className={GOLD_TEXT}>Transport</span>
        </KitHeading>
        <div className="mt-8 lg:mt-10 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-[74rem] mx-auto">
          <Reveal from="left" className="flex flex-col gap-3">
            <GoldPhoto src={main.src} alt={main.alt} aspect="aspect-[3/2]" sizes="(min-width: 1024px) 45vw, 94vw" />
            <div className="grid grid-cols-2 gap-3">
              {rest.map((photo) => <GoldPhoto key={photo.src} src={photo.src} alt={photo.alt} aspect="aspect-[3/2]" rounded="rounded-2xl" sizes="(min-width: 1024px) 280px, 46vw" />)}
            </div>
          </Reveal>
          <Reveal from="right" delay={0.1} className="rounded-3xl border-[1.5px] border-[#f0c35a] bg-white/[0.06] p-6 sm:p-8 shadow-[0_0_30px_rgba(240,191,60,0.3),inset_0_0_22px_rgba(240,191,60,0.12)]">
            <span className="inline-flex items-center gap-2.5 rounded-full bg-[linear-gradient(135deg,#fff0a8_0%,#f6c945_45%,#d99a1c_100%)] px-5 py-2.5 font-bold text-sm text-[#5e0a0e] shadow-[0_0_16px_rgba(246,201,69,0.5)]">
              <BusFront size={18} aria-hidden="true" /> Our Own Fleet of 100 Buses
            </span>
            <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-white/90">{TRANSPORT_TEXT}</p>
            <div className="mt-5"><Bullets items={TRANSPORT_POINTS} dark /></div>
          </Reveal>
        </div>
      </div>
    </Band>
  );
}

export function Residential() {
  return (
    <CreamSection id="residential">
      <div className="site-container">
        <KitHeading eyebrow="A Home Away from Home">
          Residential <em className="text-[#98141a]" style={SERIF}>Facilities</em>
        </KitHeading>
        <div className="mt-8 lg:mt-10 max-w-[76rem] mx-auto">
          <Reveal><Mosaic photos={HOSTEL_PHOTOS} /></Reveal>
          <div className="mt-4 grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
            {RESIDENTIAL_FACILITIES.map((photo, i) => (
              <Reveal key={photo.src} delay={i * 0.06} className="last:col-span-2 lg:last:col-span-1">
                <PhotoBox photo={photo} sizes="(min-width: 1024px) 20vw, 47vw" className="aspect-[4/3] ring-2 ring-[#e8b531]/70" />
              </Reveal>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {RESIDENTIAL_MORE.map((item) => (
              <span key={item} className="inline-flex items-center gap-2 rounded-full p-[1.5px] bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_50%,#c9962c_100%)] shadow-[0_0_14px_rgba(240,191,60,0.35)]">
                <span className="inline-flex items-center gap-2 rounded-full bg-[radial-gradient(ellipse_at_50%_0%,#b3262c_0%,#98141a_55%,#6e0b10_100%)] px-5 py-2 text-xs sm:text-sm font-bold text-white">
                  <Sparkles size={15} className="text-[#f6c945]" aria-hidden="true" /> {item}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </CreamSection>
  );
}

export function InfrastructureCTA() {
  return (
    <section className={`relative overflow-hidden py-8 lg:py-12 ${MAROON}`}>
      <CtaDecor />
      <div className="relative site-container text-center">
        <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] font-bold uppercase tracking-wide">
          See Our Campus <span className="text-[#f2cf63]">for Yourself</span>
        </h2>
        <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base text-white/90 leading-relaxed">Visit your nearest ACHARIYA campus and walk through the classrooms, labs and grounds.</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <Link href="/#find-campuses" className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-b from-[#f6dc8f] to-[#c9962c] ring-1 ring-[#fff0b8]/60 text-[#14183a] font-bold text-sm px-7 py-3.5 shadow-[0_10px_22px_-8px_rgba(60,0,0,0.7)]">
            Find Your Campus <ChevronRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg ring-1 ring-white/85 hover:bg-white/10 text-white font-bold text-sm px-7 py-3.5 transition-colors">
            Enquire Now <ChevronRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
