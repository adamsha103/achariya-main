import Image from "next/image";
import Link from "next/link";
import { CtaDecor } from "@/components/ui/Premium";
import {
  BadgeCheck, BookOpen, Building2, BusFront, Cctv, ChevronRight, Crown, FileText, FlaskConical, Flower2, GraduationCap, HandHeart, HeartHandshake, HeartPulse, LayoutGrid, Leaf, MapPin, Mic, MonitorPlay, Music2, PartyPopper, Quote, ShieldCheck, Sparkles, Star, TrendingUp, Trophy, Users, Utensils,
} from "lucide-react";
import { GOLD_BORDER, IVORY, Medal } from "@/components/home/PremiumParts";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/academics/curriculum/SectionHeading";
import {
  AUDITORIUM, CAFETERIA_PHOTOS, CENTRE_OF_EXCELLENCE, ENRICHING_LAB, HEALTH_EQUIPMENT, HEALTH_PHOTO, HEALTH_TEXT, HOSTEL_PHOTOS, ICT_LAB, OTHER_CAMPUSES, PILLARS,
  PUDUCHERRY_CAMPUSES, RESIDENTIAL_FACILITIES, RESIDENTIAL_MORE, SECURITY, SPORTS_FACILITIES, THINK_PHOTOS, TRANSPORT_PHOTOS, TRANSPORT_POINTS, TRANSPORT_TEXT, type Photo,
} from "@/data/infrastructure";
import introPhoto from "@/assets/images/campus/TT-Building.webp";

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
    <section className={`py-8 sm:py-12 ${CREAM}`}>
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
  const [main] = PUDUCHERRY_CAMPUSES;
  return (
    <>
      <section id="campuses" className={`py-12 sm:py-16 scroll-mt-36 ${CREAM}`}>
        <div className="site-container">
          <Reveal className="text-center max-w-4xl mx-auto">
            <h2 className="font-bold text-3xl sm:text-5xl leading-tight text-[#14183a]" style={SERIF}>
              Green. <span className="text-[#98141a]">Serene.</span> Secure.
            </h2>
            <span className="mt-5 mx-auto flex items-center justify-center gap-2" aria-hidden="true">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#c9962c]" />
              <span className="w-2 h-2 rotate-45 bg-[#c9962c]" />
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#c9962c]" />
            </span>
          </Reveal>

          <div className="mt-10 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <Reveal className="group rounded-3xl p-[3px] bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)] shadow-[0_28px_50px_-26px_rgba(80,40,0,0.7)]">
              <div className="relative aspect-[3/2] overflow-hidden rounded-[calc(1.5rem-3px)]">
                <Image src={main.src} alt={main.alt} fill sizes="(min-width: 1024px) 560px, 92vw" className="object-cover transition-transform duration-[1500ms] group-hover:scale-105" />
                <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent" aria-hidden="true" />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Every ACHARIYA campus is designed as a <strong className="font-bold text-[#98141a]">living space for learning</strong> –
                world class in its facilities and Indian in its values.
              </p>
              <ul className="mt-6 space-y-3">
                {CAMPUS_QUALITIES.map((q) => (
                  <li key={q.text} className="group flex items-center gap-4 rounded-2xl bg-white ring-1 ring-[#e6cf9a] px-4 py-3 shadow-[0_14px_26px_-20px_rgba(120,80,0,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:ring-[#c9962c]">
                    <span className="transition-transform duration-700 group-hover:rotate-[360deg]"><Medal icon={q.icon} className="w-11 h-11 shrink-0" iconSize={19} /></span>
                    <span className="text-sm sm:text-base font-semibold text-[#14183a]">{q.text}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* What every campus has */}
          <div className="mt-12 grid md:grid-cols-2 gap-5">
            {CAMPUS_SPACES.map((c, i) => (
              <Reveal key={c.text} delay={i * 0.1} className={`group relative rounded-2xl p-[1.5px] shadow-[0_20px_36px_-24px_rgba(120,80,0,0.7)] transition-all duration-300 hover:-translate-y-1 ${GOLD_BORDER}`}>
                <div className={`relative h-full overflow-hidden rounded-[calc(1rem-1.5px)] flex items-center gap-4 px-5 py-5 ${IVORY}`}>
                  <Medal icon={c.icon} className="w-14 h-14 shrink-0" iconSize={24} />
                  <div>
                    <p className="font-bold text-lg sm:text-xl leading-snug text-[#14183a]" style={SERIF}>{c.text}</p>
                    {c.links && (
                      <p className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1">
                        {c.links.map((l) => (
                          <Link key={l.href} href={l.href} className="inline-flex items-center gap-1 text-sm font-bold text-[#98141a] hover:text-[#14183a] transition-colors">
                            {l.label} <ChevronRight size={14} aria-hidden="true" />
                          </Link>
                        ))}
                      </p>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* The campus may change. The ACHARIYA way does not. */}
      <section className={`relative overflow-hidden py-12 sm:py-16 ${NAVY}`}>
        <div className="relative site-container">
          <Reveal className="text-center max-w-3xl mx-auto">
            <h2 className="font-bold text-2xl sm:text-4xl leading-tight" style={SERIF}>
              The campus may change. <span className="text-[#f0cf7a]">The ACHARIYA way does not.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="mt-7 flex flex-wrap justify-center gap-2 sm:gap-3">
              {CAMPUS_PLACES.map((p) => (
                <li key={p} className="inline-flex items-center gap-1.5 rounded-full border border-[#e3b64a]/50 bg-white/[0.07] px-3.5 py-1.5 text-sm font-semibold transition-colors hover:bg-white/[0.14] hover:border-[#f0cf7a]">
                  <MapPin size={14} className="text-[#f0cf7a]" aria-hidden="true" /> {p}
                </li>
              ))}
            </ul>
          </Reveal>

          <h3 className="mt-12 font-bold text-xl sm:text-2xl text-[#f0cf7a]" style={SERIF}>Our Puducherry Campuses</h3>
          <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {PUDUCHERRY_CAMPUSES.map((photo) => (
              <PhotoBox key={photo.src} photo={photo} className="aspect-[4/3]" />
            ))}
          </div>
          <h3 className="mt-10 font-bold text-xl sm:text-2xl text-[#f0cf7a]" style={SERIF}>Across South India</h3>
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {OTHER_CAMPUSES.map((photo) => (
              <PhotoBox key={photo.src} photo={photo} sizes="(min-width: 1024px) 20vw, 47vw" className="aspect-[4/3] last:col-span-2 sm:last:col-span-1" />
            ))}
          </div>
        </div>
      </section>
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
  return (
    <>
      <section id="think-rooms" className={`py-12 sm:py-16 scroll-mt-36 ${CREAM}`}>
        <div className="site-container">
          <Reveal className="text-center max-w-4xl mx-auto">
            <h2 className="font-bold text-3xl sm:text-5xl leading-tight text-[#14183a]" style={SERIF}>
              The Think Room – <span className="text-[#98141a]">Where Every Question Is Welcome</span>
            </h2>
            <span className="mt-5 mx-auto flex items-center justify-center gap-2" aria-hidden="true">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#c9962c]" />
              <span className="w-2 h-2 rotate-45 bg-[#c9962c]" />
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#c9962c]" />
            </span>
          </Reveal>

          <div className="mt-10 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* The photo with its caption */}
            <Reveal>
              <figure className="group rounded-3xl p-[3px] bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)] shadow-[0_28px_50px_-26px_rgba(80,40,0,0.7)]">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[calc(1.5rem-3px)]">
                  <Image src={THINK_ROOM_PHOTO.src} alt={THINK_ROOM_PHOTO.alt} fill sizes="(min-width: 1024px) 560px, 92vw" className="object-cover transition-transform duration-[1500ms] group-hover:scale-105" />
                  <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,24,58,0)_55%,rgba(20,24,58,0.75)_100%)]" aria-hidden="true" />
                  <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent" aria-hidden="true" />
                  <figcaption className="absolute inset-x-0 bottom-0 px-5 pb-4 text-center text-base sm:text-xl italic font-semibold text-white" style={SERIF}>
                    One problem. Seven hats. <span className="text-[#fad000]">Countless possibilities.</span>
                  </figcaption>
                </div>
              </figure>
            </Reveal>

            {/* Text beside the photo */}
            <Reveal delay={0.1}>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                In the Think Room, a problem is looked at <strong className="font-bold text-[#98141a]">from every side</strong> before
                it is answered. Students practise the <strong className="font-bold text-[#98141a]">Six Thinking Hats</strong> – and the{" "}
                <strong className="font-bold text-[#e0761a]">Orange Hat</strong>, the seventh hat that is ACHARIYA&apos;s own
                addition – building higher-order thinking, clear reasoning and confident expression.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {THINK_OUTCOMES.map((o) => (
                  <li key={o} className="inline-flex items-center gap-2 rounded-full bg-[#14183a] pl-1.5 pr-4 py-1.5 text-sm font-bold text-[#f0cf7a] ring-1 ring-[#e8b531]/60">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[linear-gradient(135deg,#fff0a8_0%,#e8b531_45%,#a86a05_100%)] text-[#14183a]"><Sparkles size={13} aria-hidden="true" /></span>
                    {o}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* The seven hats */}
          <ul className="mt-14 grid grid-cols-4 sm:grid-cols-7 gap-3 sm:gap-4">
            {THINKING_HATS.map((hat, i) => {
              const own = hat.name === "Orange";
              return (
                <Reveal as="li" key={hat.name} delay={i * 0.06} className={`group relative rounded-2xl p-[1.5px] transition-all duration-300 hover:-translate-y-1.5 ${own ? "col-span-4 sm:col-span-1 bg-[linear-gradient(145deg,#ffd29a_0%,#f08a24_50%,#b85a0c_100%)] shadow-[0_0_24px_rgba(240,138,36,0.45)]" : "bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_35%,#c9962c_65%,#f0cf7a_100%)] shadow-[0_16px_28px_-20px_rgba(120,60,0,0.6)]"}`}>
                  <div className="relative h-full rounded-[calc(1rem-1.5px)] bg-[linear-gradient(160deg,#ffffff_0%,#fffaf0_100%)] px-2 pt-4 pb-3 text-center">
                    <span className="flex justify-center transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"><ThinkingHat color={hat.color} /></span>
                    <span className="mt-2 block font-bold text-sm sm:text-base text-[#14183a]" style={SERIF}>{hat.name}</span>
                    <span className={`block text-[10px] font-extrabold uppercase tracking-[0.14em] ${own ? "text-[#e0761a]" : "text-[#98141a]/70"}`}>
                      {own ? "ACHARIYA's 7th Hat" : `Hat ${i + 1}`}
                    </span>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Closing line */}
      <section className={`pb-14 sm:pb-16 ${CREAM}`}>
        <Reveal className="site-container">
          <blockquote className="relative mx-auto max-w-3xl rounded-[2rem] bg-[linear-gradient(100deg,#7a0f14_0%,#98141a_45%,#b3262c_100%)] px-8 sm:px-14 py-8 text-center text-white shadow-[0_24px_50px_-24px_rgba(122,15,20,0.9)] ring-2 ring-[#e8b531]/70">
            <Quote className="absolute -top-5 left-8 w-10 h-10 rotate-180 text-[#e8b531] fill-[#e8b531]" aria-hidden="true" />
            <span className="absolute inset-0 overflow-hidden rounded-[2rem] pointer-events-none" aria-hidden="true"><span className="ll-shine absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/20 to-transparent" style={{ animationDelay: "2s" }} /></span>
            <p className="relative text-lg sm:text-2xl italic" style={SERIF}>
              Positivity – Possibility – Peak Possibility. <span className="font-bold text-[#fad000]">It begins with one thought.</span>
            </p>
          </blockquote>
        </Reveal>
      </section>
    </>
  );
}

export function Labs() {
  return (
    <section id="labs" className={`py-12 sm:py-20 scroll-mt-36 ${CREAM}`}>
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
      <section id="auditorium" className={`py-12 sm:py-16 scroll-mt-36 ${CREAM}`}>
        <div className="site-container">
          <Reveal className="text-center max-w-4xl mx-auto">
            <h2 className="font-bold text-3xl sm:text-5xl leading-tight text-[#14183a]" style={SERIF}>
              A Stage for <span className="text-[#98141a]">Every ICON</span>
            </h2>
            <span className="mt-5 mx-auto flex items-center justify-center gap-2" aria-hidden="true">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#c9962c]" />
              <span className="w-2 h-2 rotate-45 bg-[#c9962c]" />
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#c9962c]" />
            </span>
          </Reveal>

          <div className="mt-10 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <Reveal className="group rounded-3xl p-[3px] bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)] shadow-[0_28px_50px_-26px_rgba(80,40,0,0.7)]">
              <div className="relative aspect-[3/2] overflow-hidden rounded-[calc(1.5rem-3px)]">
                <Image src={stage.src} alt={stage.alt} fill sizes="(min-width: 1024px) 560px, 92vw" className="object-cover transition-transform duration-[1500ms] group-hover:scale-105" />
                <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent" aria-hidden="true" />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                The ACHARIYA auditorium is where <strong className="font-bold text-[#98141a]">talent meets its audience</strong>. With a
                stage built for performances of every scale, it hosts assemblies, cultural evenings, talks by eminent guests,
                graduation ceremonies and celebrations through the year.
              </p>
            </Reveal>
          </div>

          {/* What the auditorium hosts */}
          <ul className="mt-14 grid grid-cols-2 md:grid-cols-5 gap-x-4 gap-y-10">
            {AUDITORIUM_EVENTS.map((e, i) => (
              <Reveal as="li" key={e.name} delay={i * 0.07} className={`group relative rounded-2xl p-[1.5px] shadow-[0_20px_36px_-24px_rgba(120,80,0,0.7)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_0_26px_rgba(240,191,60,0.4),0_26px_44px_-24px_rgba(120,80,0,0.75)] ${GOLD_BORDER} ${i === 4 ? "col-span-2 md:col-span-1" : ""}`}>
                <div className={`relative h-full overflow-hidden rounded-[calc(1rem-1.5px)] px-3 pt-10 pb-5 text-center ${IVORY}`}>
                  <h3 className="relative font-bold text-base sm:text-lg leading-snug text-[#14183a]" style={SERIF}>{e.name}</h3>
                  <span className="relative mx-auto mt-2 block h-[3px] w-8 rounded-full bg-gradient-to-r from-[#f2cf63] to-[#c9962c] transition-all duration-500 group-hover:w-14" aria-hidden="true" />
                </div>
                <span className="absolute z-10 -top-6 left-1/2 -translate-x-1/2 transition-transform duration-700 group-hover:rotate-[360deg]">
                  <Medal icon={e.icon} className="w-12 h-12 ring-4 ring-white rounded-full" iconSize={22} />
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* More than a hall */}
      <section className={`relative overflow-hidden py-12 sm:py-16 ${MAROON}`}>
        <div className="relative site-container">
          <Reveal className="text-center max-w-3xl mx-auto">
            <p className="text-lg sm:text-2xl leading-relaxed" style={SERIF}>
              For an ACHARIYA child, this is more than a hall. It is the place where…
            </p>
          </Reveal>
          <ul className="mt-8 grid sm:grid-cols-3 gap-4">
            {AUDITORIUM_FIRSTS.map((f, i) => (
              <Reveal as="li" key={f.text} delay={i * 0.1} className="flex items-center gap-3 rounded-2xl bg-white/[0.08] ring-1 ring-[#f2cf63]/45 px-4 py-4 transition-colors hover:bg-white/[0.14] hover:ring-[#f2cf63]">
                <Medal icon={f.icon} className="w-12 h-12 shrink-0" iconSize={21} />
                <span className="font-bold text-base sm:text-lg leading-snug" style={SERIF}>{f.text}</span>
              </Reveal>
            ))}
          </ul>
          {/* Moments from the auditorium */}
          <ul className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {gallery.map((p, i) => (
              <Reveal as="li" key={p.src} delay={i * 0.06}>
                <PhotoBox photo={p} className="aspect-[4/3]" />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Closing line */}
      <section className={`py-14 sm:py-16 ${CREAM}`}>
        <Reveal className="site-container">
          <blockquote className="relative mx-auto max-w-3xl rounded-[2rem] bg-[linear-gradient(100deg,#7a0f14_0%,#98141a_45%,#b3262c_100%)] px-8 sm:px-14 py-8 text-center text-white shadow-[0_24px_50px_-24px_rgba(122,15,20,0.9)] ring-2 ring-[#e8b531]/70">
            <Quote className="absolute -top-5 left-8 w-10 h-10 rotate-180 text-[#e8b531] fill-[#e8b531]" aria-hidden="true" />
            <span className="absolute inset-0 overflow-hidden rounded-[2rem] pointer-events-none" aria-hidden="true"><span className="ll-shine absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/20 to-transparent" style={{ animationDelay: "2s" }} /></span>
            <p className="relative text-lg sm:text-2xl italic" style={SERIF}>
              Excellence through Elite Expressions – <span className="font-bold text-[#fad000]">and this is where the expression happens.</span>
            </p>
          </blockquote>
        </Reveal>
      </section>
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
  return (
    <>
      <section id="centre-of-excellence" className={`py-12 sm:py-16 scroll-mt-36 ${CREAM}`}>
        <div className="site-container">
          <Reveal className="text-center max-w-4xl mx-auto">
            <h2 className="font-bold text-3xl sm:text-5xl leading-tight text-[#14183a]" style={SERIF}>
              ACHARIYA Centre of Excellence – <span className="text-[#98141a]">Where Vision Becomes System</span>
            </h2>
            <span className="mt-5 mx-auto flex items-center justify-center gap-2" aria-hidden="true">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#c9962c]" />
              <span className="w-2 h-2 rotate-45 bg-[#c9962c]" />
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#c9962c]" />
            </span>
          </Reveal>

          <div className="mt-10 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Photo grid: the main room across the top, two more below */}
            <Reveal>
              <ul className="grid grid-cols-2 gap-3 sm:gap-4">
                {[wide, ...pair].map((p, i) => (
                  <li key={p.src} className={`group rounded-2xl p-[2.5px] bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)] shadow-[0_22px_40px_-22px_rgba(80,40,0,0.7)] transition-all duration-500 hover:-translate-y-1 ${i === 0 ? "col-span-2" : ""}`}>
                    <div className={`relative overflow-hidden rounded-[calc(1rem-2.5px)] ${i === 0 ? "aspect-[16/8]" : "aspect-[4/3]"}`}>
                      <Image src={p.src} alt={p.alt} fill sizes={i === 0 ? "(min-width: 1024px) 560px, 92vw" : "(min-width: 1024px) 280px, 46vw"} className="object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
                      <span className="pointer-events-none absolute inset-y-0 left-0 w-1/4 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-1000 group-hover:translate-x-[520%]" aria-hidden="true" />
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* The story */}
            <Reveal delay={0.1}>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Every great institution has a vision. Very few have a system that carries that vision,{" "}
                <strong className="font-bold text-[#98141a]">unchanged, into every classroom and every campus</strong>. The ACHARIYA
                Centre of Excellence exists for exactly this.
              </p>
              <p className="mt-4 text-base sm:text-lg text-slate-700 leading-relaxed">
                It documents the value-based practices envisioned by <strong className="font-bold text-[#98141a]">Dr. J. Arawindhan Ji</strong>,
                trains every member of the ACHARIYA family in them, and certifies that they are lived – from the classroom to the
                campus gate.
              </p>
              {/* Documents, trains, certifies */}
              <div className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4">
                {COE_STEPS.map((s, i) => (
                  <span key={s.word} className="flex items-center gap-3 sm:gap-4">
                    <span className="flex flex-col items-center gap-1.5">
                      <Medal icon={s.icon} className="w-14 h-14" iconSize={24} />
                      <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#14183a]">{s.word}</span>
                    </span>
                    {i < COE_STEPS.length - 1 && <span className="mb-7 h-[2px] w-8 sm:w-12 bg-gradient-to-r from-[#e8b531] to-[#f0cf7a]/40" aria-hidden="true" />}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Knowledge and Skill Matrix, and training for every level */}
      <section className={`relative overflow-hidden py-12 sm:py-16 ${NAVY}`}>
        <div className="relative site-container grid md:grid-cols-2 gap-6 lg:gap-8">
          <Reveal className="rounded-3xl p-[1.5px] bg-[linear-gradient(150deg,#f0cf7a_0%,#8f6c22_45%,#e3b64a_100%)] shadow-[0_24px_44px_-22px_rgba(0,0,0,0.8)] transition-transform duration-300 hover:-translate-y-1.5">
            <div className="relative h-full overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-[linear-gradient(160deg,#242e6b_0%,#161e50_55%,#111840_100%)] p-6 sm:p-8">
              <span className="pointer-events-none absolute -top-16 -left-10 w-3/4 h-40 rotate-[-18deg] bg-gradient-to-b from-white/[0.09] to-transparent" aria-hidden="true" />
              <div className="relative flex items-center gap-4">
                <Medal icon={LayoutGrid} className="w-14 h-14 shrink-0" iconSize={25} />
                <h3 className="font-bold text-2xl sm:text-3xl leading-tight" style={SERIF}>A Knowledge Matrix and <span className="text-[#f0cf7a]">Skill Matrix</span></h3>
              </div>
              <p className="relative mt-5 text-sm sm:text-base text-white/85">Covering academic, non-academic and administrative practices.</p>
              <ul className="relative mt-4 flex flex-wrap gap-2.5">
                {COE_PRACTICES.map((p) => (
                  <li key={p} className="rounded-full border border-[#e3b64a]/50 bg-white/[0.07] px-4 py-1.5 text-sm font-semibold">{p}</li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.12} className="rounded-3xl p-[1.5px] bg-[linear-gradient(150deg,#f0cf7a_0%,#8f6c22_45%,#e3b64a_100%)] shadow-[0_24px_44px_-22px_rgba(0,0,0,0.8)] transition-transform duration-300 hover:-translate-y-1.5">
            <div className="relative h-full overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-[linear-gradient(160deg,#242e6b_0%,#161e50_55%,#111840_100%)] p-6 sm:p-8">
              <span className="pointer-events-none absolute -top-16 -left-10 w-3/4 h-40 rotate-[-18deg] bg-gradient-to-b from-white/[0.09] to-transparent" aria-hidden="true" />
              <div className="relative flex items-center gap-4">
                <Medal icon={BadgeCheck} className="w-14 h-14 shrink-0" iconSize={25} />
                <h3 className="font-bold text-2xl sm:text-3xl leading-tight" style={SERIF}>Training and Certification <span className="text-[#f0cf7a]">for Every Level</span></h3>
              </div>
              <p className="relative mt-5 text-sm sm:text-base text-white/85">From support staff to principals.</p>
              <div className="relative mt-5 flex items-center gap-3 text-sm font-bold">
                <span className="rounded-full border border-[#e3b64a]/50 bg-white/[0.07] px-4 py-1.5">Support Staff</span>
                <span className="h-[2px] flex-1 bg-gradient-to-r from-[#f0cf7a]/40 via-[#e8b531] to-[#f0cf7a]" aria-hidden="true" />
                <span className="rounded-full bg-[linear-gradient(135deg,#fff0a8_0%,#e8b531_45%,#a86a05_100%)] px-4 py-1.5 text-[#14183a]">Principals</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Six engines of excellence, and the library of ACHARIYA works */}
      <section className={`py-12 sm:py-16 ${CREAM}`}>
        <div className="site-container">
          <Reveal className="text-center">
            <h2 className="font-bold text-2xl sm:text-4xl lg:text-5xl leading-tight text-[#14183a]" style={SERIF}>
              Six Engines of <span className="text-[#98141a]">Excellence</span>
            </h2>
          </Reveal>
          <ul className="mt-14 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-x-4 gap-y-10">
            {COE_ENGINES.map((e, i) => (
              <Reveal as="li" key={e.name} delay={(i % 6) * 0.07} className={`group relative rounded-2xl p-[1.5px] shadow-[0_20px_36px_-24px_rgba(120,80,0,0.7)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_0_26px_rgba(240,191,60,0.4),0_26px_44px_-24px_rgba(120,80,0,0.75)] ${GOLD_BORDER}`}>
                <div className={`relative h-full overflow-hidden rounded-[calc(1rem-1.5px)] px-3 pt-10 pb-5 text-center ${IVORY}`}>
                  <span className="pointer-events-none absolute -right-1 -bottom-5 text-[80px] font-bold leading-none lining-nums text-[#c9962c]/[0.12] select-none" style={SERIF} aria-hidden="true">{i + 1}</span>
                  <h3 className="relative font-bold text-base sm:text-lg leading-snug text-[#14183a]" style={SERIF}>{e.name}</h3>
                  <span className="relative mx-auto mt-2 block h-[3px] w-8 rounded-full bg-gradient-to-r from-[#f2cf63] to-[#c9962c] transition-all duration-500 group-hover:w-14" aria-hidden="true" />
                </div>
                <span className="absolute z-10 -top-6 left-1/2 -translate-x-1/2 transition-transform duration-700 group-hover:rotate-[360deg]">
                  <Medal icon={e.icon} className="w-12 h-12 ring-4 ring-white rounded-full" iconSize={22} />
                </span>
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-16 text-center">
            <h2 className="font-bold text-2xl sm:text-4xl leading-tight text-[#14183a]" style={SERIF}>
              A Growing Library of <span className="text-[#98141a]">ACHARIYA Works</span>
            </h2>
          </Reveal>
          <ul className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {COE_WORKS.map((w, i) => (
              <Reveal as="li" key={w.title} delay={i * 0.08} className="group">
                <div className={`relative aspect-[3/4] overflow-hidden rounded-r-2xl rounded-l-md bg-gradient-to-br ${w.cover} shadow-[8px_22px_36px_-18px_rgba(40,10,0,0.75)] ring-1 ring-[#e8b531]/50 transition-transform duration-500 group-hover:-translate-y-2 group-hover:-rotate-2`}>
                  {/* Spine and gold frame */}
                  <span className="absolute inset-y-0 left-0 w-3 bg-black/25" aria-hidden="true" />
                  <span className="absolute inset-y-0 left-3 w-px bg-[#f0cf7a]/50" aria-hidden="true" />
                  <span className="pointer-events-none absolute inset-3 left-6 rounded-lg border border-[#f0cf7a]/45" aria-hidden="true" />
                  <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent" style={{ animationDelay: `${i * 1.2}s` }} aria-hidden="true" />
                  <span className="absolute inset-0 left-6 flex flex-col items-center justify-center px-4 text-center">
                    <BookOpen size={26} className="text-[#f0cf7a]" aria-hidden="true" />
                    <span className="mt-3 block font-bold text-lg sm:text-xl leading-snug text-white" style={SERIF}>{w.title}</span>
                    <span className="mt-3 block h-[2px] w-10 bg-gradient-to-r from-[#fff0a8] to-[#c9962c]" aria-hidden="true" />
                  </span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Closing line */}
      <section className={`pb-14 sm:pb-16 ${CREAM}`}>
        <Reveal className="site-container">
          <blockquote className="relative mx-auto max-w-3xl rounded-[2rem] bg-[linear-gradient(100deg,#7a0f14_0%,#98141a_45%,#b3262c_100%)] px-8 sm:px-14 py-8 text-center text-white shadow-[0_24px_50px_-24px_rgba(122,15,20,0.9)] ring-2 ring-[#e8b531]/70">
            <Quote className="absolute -top-5 left-8 w-10 h-10 rotate-180 text-[#e8b531] fill-[#e8b531]" aria-hidden="true" />
            <span className="absolute inset-0 overflow-hidden rounded-[2rem] pointer-events-none" aria-hidden="true"><span className="ll-shine absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/20 to-transparent" style={{ animationDelay: "2s" }} /></span>
            <p className="relative text-lg sm:text-2xl italic" style={SERIF}>
              Excellence through Elite Expressions – <span className="font-bold text-[#fad000]">ensured, not assumed.</span>
            </p>
          </blockquote>
        </Reveal>
      </section>
    </>
  );
}

export function SportsInfrastructure() {
  return (
    <section id="sports-infrastructure" className={`py-12 sm:py-20 scroll-mt-36 ${NAVY}`}>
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
      <span className="w-11 h-11 shrink-0 rounded-full flex items-center justify-center bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_50%,#b57f12_100%)] text-[#14183a]">
        <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
      </span>
      <h3 className="font-bold text-xl sm:text-2xl text-[#14183a]">{children}</h3>
    </div>
  );
}

export function HealthAndSafety() {
  const card = "rounded-3xl bg-white ring-1 ring-[#ecdfc6] p-5 sm:p-7 shadow-[0_20px_40px_-34px_rgba(120,80,0,0.8)]";
  return (
    <section id="health-safety" className={`py-12 sm:py-20 scroll-mt-36 ${CREAM}`}>
      <div className="site-container">
        <SectionHeading label="Care on Campus">
          Health, Food <span className="text-[#98141a]">&amp; Safety</span>
        </SectionHeading>

        <div className={`mt-8 grid lg:grid-cols-2 gap-6 items-center ${card}`}>
          <PhotoBox photo={HEALTH_PHOTO} sizes="(min-width: 1024px) 45vw, 90vw" className="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[340px]" />
          <div>
            <CardTitle icon={HeartPulse}>Health Centre</CardTitle>
            <div className="mt-4 space-y-3 text-sm sm:text-[15px] leading-relaxed text-slate-700">
              {HEALTH_TEXT.map((text) => <p key={text}>{text}</p>)}
            </div>
            <h4 className="mt-4 font-bold text-xs uppercase tracking-[0.16em] text-[#98141a]">Specialized Equipment</h4>
            <div className="mt-2.5"><Chips items={HEALTH_EQUIPMENT} /></div>
          </div>
        </div>

        <div className={`mt-5 grid lg:grid-cols-2 gap-6 items-center ${card}`}>
          <div>
            <CardTitle icon={Utensils}>School Cafeteria</CardTitle>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-slate-700">
              The school cafeteria is designed to make dining a comfortable and enjoyable experience for students, and serves a variety of
              cuisines and meals which are healthy and nourishing.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {CAFETERIA_PHOTOS.map((photo) => <PhotoBox key={photo.src} photo={photo} className="aspect-[3/2]" />)}
          </div>
        </div>

        <div className="mt-5 grid md:grid-cols-2 gap-5">
          {SECURITY.map((item, i) => (
            <div key={item.title} className={`${card} flex flex-col`}>
              <PhotoBox photo={item.photo} sizes="(min-width: 768px) 45vw, 90vw" className="aspect-[16/9]" />
              <div className="mt-5"><CardTitle icon={i === 0 ? ShieldCheck : Cctv}>{item.title}</CardTitle></div>
              <p className="mt-3 mb-3 text-sm sm:text-[15px] leading-relaxed text-slate-700">{item.intro}</p>
              <Bullets items={item.items} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SchoolTransport() {
  const [main, ...rest] = TRANSPORT_PHOTOS;
  return (
    <section id="school-transport" className={`py-12 sm:py-20 scroll-mt-36 ${MAROON}`}>
      <div className="site-container">
        <SectionHeading label="Safe Journeys" dark>
          School <span className="text-[#f2cf63]">Transport</span>
        </SectionHeading>
        <div className="mt-8 grid lg:grid-cols-2 gap-6 lg:gap-10 items-stretch">
          <div className="flex flex-col gap-3">
            <PhotoBox photo={main} sizes="(min-width: 1024px) 45vw, 94vw" className="aspect-[3/2] lg:aspect-auto lg:flex-1" />
            <div className="grid grid-cols-2 gap-3">
              {rest.map((photo) => <PhotoBox key={photo.src} photo={photo} className="aspect-[3/2]" />)}
            </div>
          </div>
          <div>
            <span className="inline-flex items-center gap-2.5 rounded-full bg-white/10 ring-1 ring-[#f2cf63]/50 px-4 py-2 font-bold text-sm">
              <BusFront size={18} className="text-[#f2cf63]" aria-hidden="true" /> Our Own Fleet of 100 Buses
            </span>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-white/90">{TRANSPORT_TEXT}</p>
            <div className="mt-5"><Bullets items={TRANSPORT_POINTS} dark /></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Residential() {
  return (
    <section id="residential" className={`py-12 sm:py-20 scroll-mt-36 ${CREAM}`}>
      <div className="site-container">
        <SectionHeading label="A Home Away from Home">
          Residential <span className="text-[#98141a]">Facilities</span>
        </SectionHeading>
        <div className="mt-8"><Mosaic photos={HOSTEL_PHOTOS} /></div>
        <div className="mt-4 grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
          {RESIDENTIAL_FACILITIES.map((photo) => (
            <PhotoBox key={photo.src} photo={photo} sizes="(min-width: 1024px) 20vw, 47vw" className="aspect-[4/3] last:col-span-2 lg:last:col-span-1" />
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          {RESIDENTIAL_MORE.map((item) => (
            <span key={item} className="inline-flex items-center gap-2 rounded-full bg-[#14183a] px-4 py-2 text-xs sm:text-sm font-bold text-white">
              <Sparkles size={15} className="text-[#f0cf7a]" aria-hidden="true" /> {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function InfrastructureCTA() {
  return (
    <section className={`relative overflow-hidden py-12 sm:py-16 ${MAROON}`}>
      <CtaDecor />
      <div className="relative site-container text-center">
        <h2 className="font-bold uppercase text-2xl sm:text-4xl tracking-wide">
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
