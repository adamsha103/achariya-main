import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import SectionHeading from "@/components/academics/curriculum/SectionHeading";
import { FIVE_ARTS_GROUP } from "@/data/subPages";
import { Mandala } from "@/components/ui/Premium";
import { CtaDecor } from "@/components/ui/Premium";
import meditationArt from "@/assets/images/art-elements/art-3-1.webp";
import meditationPhoto from "@/assets/images/art-elements/medi.webp";
import malkhambArt from "@/assets/images/art-elements/art-1.webp";
import yogaArt from "@/assets/images/art-elements/art-2.webp";
import silambamArt from "@/assets/images/art-elements/art-4.webp";
import chessArt from "@/assets/images/art-elements/art-5.webp";
import malkhambPhoto from "@/assets/images/sports/mallakhamb-wide.webp";
import yogaPhoto from "@/assets/images/sports/art-3.webp";
import silambamPhoto from "@/assets/images/sports/silambam-wide.webp";
import chessPhoto from "@/assets/images/wow-students/Wow-16.webp";
import introPhoto from "@/assets/images/wow-students/Wow-13.webp";
import Reveal from "@/components/ui/Reveal";
import { StageArt } from "@/components/beyond-academics/StageArt";
import { Band, CreamSection, Diamond, GOLD_TEXT, GoldPhoto, LAUREL, SERIF } from "@/components/beyond-academics/PremiumKit";

export type Art = { id: string; title: string; subtitle: string; text: string; photo: StaticImageData; alt: string; art?: StaticImageData; color: string; aspect?: string };

// In the order of the prospectus. Each id is that art's own address.
export const ARTS: Art[] = [
  {
    id: "meditation",
    title: "Meditation",
    subtitle: "The Art of Stillness & Awareness",
    text: "Students are trained in age-appropriate meditation techniques like Golden Smile Meditation, breathing practices, body scans and silent observation. It develops emotional regulation, inner calm and concentration.",
    photo: meditationPhoto,
    alt: "A figure seated in meditation, glowing with golden light",
    color: "#e8920f",
  },
  {
    id: "yoga",
    title: "Yoga",
    subtitle: "The Art of Harmony & Energy",
    text: "Yoga is interwoven into daily schooling through asanas, pranayama and mudras that match each age group. It promotes postural health, breathing discipline and a calm mind while instilling resilience.",
    photo: yogaPhoto,
    alt: "ACHARIYA students practising yoga together on mats",
    art: yogaArt,
    color: "#c8243f",
  },
  {
    id: "malkhamb",
    title: "Mallakhamb",
    subtitle: "The Art of Body Balance & Discipline",
    text: "This traditional Indian gymnastic art form builds core strength, agility, flexibility and fearlessness. Students perform postures on vertical poles and ropes, developing physical excellence and mental control.",
    photo: malkhambPhoto,
    alt: "An ACHARIYA student holding a balance on the Mallakhamb pole",
    aspect: "aspect-[2/1]",
    art: malkhambArt,
    color: "#9d2f9b",
  },
  {
    id: "silambam",
    title: "Silambam",
    subtitle: "The Art of Heritage & Self-Defense",
    text: "An ancient Tamil martial art that develops reflexes, rhythm, coordination and cultural pride. Students learn staff movements and defensive techniques, instilling self-control and confidence.",
    photo: silambamPhoto,
    alt: "Two students practising Silambam with long sticks on the school lawn",
    aspect: "aspect-[2/1]",
    art: silambamArt,
    color: "#2a5fb0",
  },
  {
    id: "chess",
    title: "Chess",
    subtitle: "The Art of Mind Mastery & Strategy",
    text: "A powerful tool to develop strategic thinking, patience, foresight and decision-making. Starting from early grades, children are taught opening techniques and tactical play on real and digital boards.",
    photo: chessPhoto,
    alt: "ACHARIYA students playing chess blindfolded at long tables",
    art: chessArt,
    color: "#3f8a22",
  },
];

const BENEFITS = ["Improve academic focus and reduce distraction","Sharpen emotional intelligence and empathy","Build muscle memory, motor skills, and brain-body coordination","Foster cultural pride, inner stability, and ethical strength","Align students with higher levels of self-discipline and self-respect"];
const DELIVERY = ["Delivered weekly by trained masters and coaches","Performance rubrics and growth journals maintained","Participation in school festivals, interschool meets, and 5 Arts Day","Integrated into school schedule with non-academic grading","Regular orientation for parents and teachers on its impact"];

export function Medallion({ art, size = "w-20 h-20" }: { art: Art; size?: string }) {
  return (
    <span
      className={`${size} shrink-0 rounded-full ring-[3px] ring-[#ffe9a8] flex items-center justify-center`}
      style={{
        backgroundColor: art.color,
        backgroundImage: "radial-gradient(circle at 32% 24%, rgba(255,255,255,0.55), rgba(255,255,255,0) 52%), radial-gradient(circle at 50% 110%, rgba(0,0,0,0.4), rgba(0,0,0,0) 60%)",
      }}
    >
      {art.art ? <Image src={art.art} alt="" sizes="64px" className="w-[66%] h-auto drop-shadow-[0_2px_3px_rgba(0,0,0,0.45)]" /> : <span className="block w-[70%] aspect-[530/484] bg-white [mask-repeat:no-repeat] [mask-size:contain] [mask-position:center] [-webkit-mask-repeat:no-repeat] [-webkit-mask-size:contain] [-webkit-mask-position:center]" style={{ maskImage: `url(${meditationArt.src})`, WebkitMaskImage: `url(${meditationArt.src})` }} aria-hidden="true" />}
    </span>
  );
}

function GoldFrame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`group rounded-3xl p-[5px] prem-sheen relative bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)] shadow-[0_28px_50px_-28px_rgba(120,80,0,0.75)] ${className}`}>{children}</div>;
}

// The prospectus panel: the five arts every student learns, each opening its own page
export function TopFiveArts() {
  return (
    <section className="relative overflow-hidden pb-8 lg:pb-10 bg-[linear-gradient(180deg,#fdf8ef_0%,#f9f1e1_100%)]">
      <Mandala className="prem-spin hidden xl:block absolute left-[calc(50%-var(--site-width)/2-110px)] top-6 w-52 h-52 text-[#c9962c]/60" />
      <Mandala className="prem-spin hidden xl:block absolute right-[calc(50%-var(--site-width)/2-110px)] top-6 w-52 h-52 text-[#c9962c]/60" />
      <div className="relative site-container">
        <div className="relative overflow-hidden rounded-3xl p-6 sm:p-10 text-white text-center bg-[radial-gradient(ellipse_at_50%_0%,#b3262c_0%,#8f1218_55%,#670b10_100%)] ring-2 ring-[#e8b531] shadow-[0_30px_50px_-28px_rgba(120,0,8,0.95)]">
          <p className="relative text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#f2cf63]">ACHARIYA&apos;s</p>
          <div className="relative mt-1 flex items-center justify-center gap-3 sm:gap-5">
            <span className="h-px flex-1 max-w-32 bg-gradient-to-r from-transparent to-[#f2cf63]" aria-hidden="true" />
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] font-bold uppercase tracking-wide">Top <span className="text-[#f2cf63]">5</span> Arts</h2>
            <span className="h-px flex-1 max-w-32 bg-gradient-to-l from-transparent to-[#f2cf63]" aria-hidden="true" />
          </div>
          <p className="relative mt-2 font-semibold text-sm sm:text-lg">Mandatory for Each Achariyan</p>
          <ul className="relative mt-6 sm:mt-8 grid grid-cols-2 sm:grid-cols-5 gap-4 sm:gap-0">
            {ARTS.map((art, i) => (
              <li key={art.id} className="last:col-span-2 sm:last:col-span-1 sm:[&:not(:first-child)]:border-l sm:border-[#f2cf63]/35">
                <Link href={`${FIVE_ARTS_GROUP.href}/${art.id}`} style={{ "--i": i } as React.CSSProperties} className="cur-chip group inline-flex flex-col items-center gap-2.5">
                  <span className="prem-pulse rounded-full transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-1" style={{ "--glow": art.color, animationDelay: `${-i * 0.6}s` } as React.CSSProperties}><Medallion art={art} /></span>
                  <span className="font-bold text-sm sm:text-base uppercase tracking-wide transition-colors group-hover:text-[#f2cf63]">{art.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// What the 5 Arts are
export default function FiveArtsDetail() {
  return (
    <>
      <section className="pb-8 lg:pb-12 bg-[#f9f1e1]">
        <div className="site-container grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
          <div>
            <SectionHeading label="Co-Curricular Lifelines" align="left" intro="Balancing body, mind and spirit through timeless Indian wisdom.">
              5 Arts <span className="text-[#98141a]">Curriculum</span>
            </SectionHeading>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-700">
              At ACHARIYA, education is seen as a sacred journey of activating the whole being, not just the intellect. The 5 Arts
              Curriculum is designed to harmonize the physical, mental, emotional and spiritual faculties of every learner. Inspired
              by Indian traditions and rooted in modern pedagogy, the 5 Arts are co-curricular lifelines that awaken focus,
              discipline, coordination, confidence and clarity.
            </p>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
              They are practised across all levels, from Pre-primary to Higher Secondary, and are delivered through trained masters,
              structured modules and performance assessments. Together, they form the spiritual spine of an Achariyan&apos;s holistic
              education.
            </p>
          </div>
          <GoldFrame>
            <div className="relative aspect-[3/2] overflow-hidden rounded-[calc(1.5rem-5px)]">
              <Image src={introPhoto} alt="An ACHARIYA student performing at a 5 Arts display" fill sizes="(min-width: 1024px) 45vw, 92vw" className="object-cover object-[50%_30%] transition-transform duration-700 group-hover:scale-105" />
            </div>
          </GoldFrame>
        </div>
      </section>
    </>
  );
}

// Sunrise scene with the five arts drawn as silhouettes, each opening its own page
const SCENE: { id: string; art: StaticImageData; x: number; bottom: number; w: number; ratio: string }[] = [
  { id: "malkhamb", art: malkhambArt, x: 17, bottom: 32, w: 15, ratio: "1/1" },
  { id: "yoga", art: yogaArt, x: 33, bottom: 36, w: 15, ratio: "1/1" },
  { id: "meditation", art: meditationArt, x: 50, bottom: 38, w: 21, ratio: "530/484" },
  { id: "silambam", art: silambamArt, x: 67, bottom: 36, w: 15, ratio: "1/1" },
  { id: "chess", art: chessArt, x: 83, bottom: 32, w: 12, ratio: "1/1" },
];

export function FiveArtsScene() {
  return (
    <section className="pb-8 lg:pb-10 bg-[#f9f1e1]">
      <div className="site-container">
        <div className="relative overflow-hidden rounded-3xl ring-1 ring-[#e3b64a] shadow-[0_28px_50px_-30px_rgba(120,60,0,0.8)] aspect-[5/4] sm:aspect-[16/8] lg:aspect-[16/6] [--k:1.22] sm:[--k:1] bg-[linear-gradient(180deg,#fdeecb_0%,#fbd9a0_45%,#f3a765_75%,#e98a4c_100%)]">
          <span className="prem-rays absolute left-1/2 top-[62%] w-[160%] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full" aria-hidden="true" />
          <span className="absolute left-1/2 top-[50%] w-[46%] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,250,215,0.95),rgba(255,226,140,0.5)_55%,rgba(255,200,90,0)_100%)]" aria-hidden="true" />
          <svg viewBox="0 0 1200 300" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 w-full h-[62%]" aria-hidden="true">
            <path d="M0 300V190L90 130L170 175L260 110L380 200L500 300ZM700 300L820 200L930 120L1020 170L1110 125L1200 180V300Z" fill="#a4512f" fillOpacity="0.75" />
            <path d="M0 300V230L120 190L260 240L400 300ZM800 300L950 220L1090 200L1200 240V300Z" fill="#7a3a22" fillOpacity="0.8" />
          </svg>

          {SCENE.map((item, i) => {
            const art = ARTS.find((a) => a.id === item.id)!;
            return (
              <Link key={item.id} href={`${FIVE_ARTS_GROUP.href}/${item.id}`} className="group absolute z-10 -translate-x-1/2 flex flex-col items-center" style={{ left: `${item.x}%`, bottom: `${item.bottom}%`, width: `calc(${item.w}% * var(--k))` }}>
                <span className="font-black uppercase text-[9px] sm:text-sm lg:text-base tracking-tight text-[#7a0f14] transition-transform duration-300 group-hover:-translate-y-1">{art.title}</span>
                <span
                  className="prem-float mt-1 block w-full bg-[linear-gradient(180deg,#b3261c_0%,#5e0f10_100%)] transition-transform duration-300 group-hover:scale-110 [mask-repeat:no-repeat] [mask-size:contain] [mask-position:center_bottom] [-webkit-mask-repeat:no-repeat] [-webkit-mask-size:contain] [-webkit-mask-position:center_bottom]"
                  style={{ aspectRatio: item.ratio, maskImage: `url(${item.art.src})`, WebkitMaskImage: `url(${item.art.src})`, animationDelay: `${-i * 0.8}s` }}
                />
              </Link>
            );
          })}

          {/* Hill with the title */}
          <svg viewBox="0 0 1200 200" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 w-full h-[40%]" aria-hidden="true">
            <path d="M0 200V150C300 30 900 30 1200 150V200Z" fill="#fff8ea" />
            <path d="M0 150C300 30 900 30 1200 150" fill="none" stroke="#d4a437" strokeWidth="3" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="absolute inset-x-0 bottom-0 h-[34%] z-10 flex flex-col items-center justify-center px-4 sm:px-16 text-center">
            <p className="font-bold text-xl sm:text-3xl lg:text-4xl text-[#7a0f14]" style={{ fontFamily: "var(--font-founder), serif" }}>5 Arts</p>
            <p className="hidden sm:block mt-1 max-w-2xl italic text-sm leading-snug text-[#14183a]/80">A powerful blend of Meditation, Mallakhamb, Yoga, Silambam and Chess that nurtures the body, sharpens the mind and strengthens the spirit.</p>
          </div>
        </div>
        <p className="sm:hidden mt-3 text-center italic text-sm leading-relaxed text-[#14183a]/80">A powerful blend of Meditation, Mallakhamb, Yoga, Silambam and Chess that nurtures the body, sharpens the mind and strengthens the spirit.</p>
      </div>
    </section>
  );
}

// One art's own page: its photo, then the art in a line and a closing phrase (ACHARIYA core content, "12. 5 Arts")
export function ArtSection({ art, number, lead, tag }: { art: Art; number: number; lead: string; tag: string }) {
  return (
    <>
      <CreamSection id={`art-${art.id}`}>
        <div className="site-container">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center max-w-[74rem] mx-auto">
            <Reveal from="left">
              <GoldPhoto src={art.photo} alt={art.alt} aspect={art.aspect ?? "aspect-[3/2]"} sizes="(min-width: 1024px) 560px, 92vw" />
            </Reveal>
            <Reveal from="right" delay={0.1}>
              <div className="flex items-center gap-4">
                <span className="aw-float prem-pulse rounded-full" style={{ "--glow": art.color } as React.CSSProperties}><Medallion art={art} /></span>
                <div>
                  <span className="flex items-center gap-3 text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.25em] text-[#98141a]">
                    <span className="h-[2px] w-8 bg-gradient-to-r from-transparent to-[#c9962c]" aria-hidden="true" />
                    Art {number} of the 5 Arts
                  </span>
                  <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] mt-1 font-bold leading-tight text-[#14183a]" style={SERIF}>{art.title}</h2>
                </div>
              </div>
              <span className="mt-5 flex items-center gap-2" aria-hidden="true">
                <span className="h-[2px] w-16 bg-gradient-to-r from-[#c9962c] to-transparent" />
                <span className="w-2 h-2 rotate-45 bg-[#c9962c]" />
              </span>
              <p className="mt-5 text-lg sm:text-2xl leading-relaxed text-[#14183a]">{lead}</p>
              <p className="relative mt-5 rounded-2xl border-l-4 border-[#e8b531] bg-white/70 px-5 py-4 text-xl sm:text-2xl italic leading-snug text-[#98141a] shadow-[0_14px_26px_-20px_rgba(120,80,0,0.7)]" style={SERIF}>
                {tag}
              </p>
            </Reveal>
          </div>
        </div>
      </CreamSection>

      {/* What the art is, from the prospectus */}
      <Band id={`art-band-${art.id}`}>
        <StageArt kind="lotus" className="sg-bob left-[4%] top-[18%] w-20 h-20" delay="0s" />
        <StageArt kind="star" className="aw-float left-[7%] top-[62%] w-14 h-14" delay="-1.5s" />
        <StageArt kind="diya" className="au-glow right-[5%] top-[20%] w-16 h-16" delay="-0.8s" />
        <StageArt kind="lotus" className="sg-bob right-[4%] top-[62%] w-16 h-16" delay="-2.2s" />
        <div className="site-container">
          <Reveal className="relative text-center max-w-[52rem] mx-auto sm:px-24">
            <Image src={LAUREL} alt="" width={246} height={342} className="aw-sway hidden sm:block pointer-events-none absolute left-0 -top-2 h-24 w-auto" aria-hidden="true" />
            <Image src={LAUREL} alt="" width={246} height={342} style={{ animationDelay: "-2.5s" }} className="aw-sway hidden sm:block pointer-events-none absolute right-0 -top-2 h-24 w-auto -scale-x-100" aria-hidden="true" />
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] font-bold leading-tight" style={SERIF}>
              {art.subtitle.split(" of ")[0]} <span className={GOLD_TEXT}>of {art.subtitle.split(" of ").slice(1).join(" of ")}</span>
            </h2>
            <Diamond dark />
          </Reveal>
          <Reveal delay={0.1} className="mt-9 max-w-3xl mx-auto rounded-3xl border-[1.5px] border-[#f0c35a] bg-[linear-gradient(170deg,rgba(255,255,255,0.10)_0%,rgba(40,30,90,0.35)_100%)] px-6 sm:px-10 py-7 text-center shadow-[0_0_30px_rgba(240,191,60,0.3),inset_0_0_20px_rgba(240,191,60,0.12)]">
            <span className="mx-auto flex justify-center prem-pulse rounded-full w-fit" style={{ "--glow": art.color } as React.CSSProperties}><Medallion art={art} size="w-16 h-16" /></span>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-white/90">{art.text}</p>
          </Reveal>
        </div>
      </Band>
    </>
  );
}

// Why the 5 Arts matter and how they are taught
export function ArtBenefits() {
  const list = (items: string[]) => (
    <ul className="mt-4 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm sm:text-[15px] leading-relaxed text-white/90">
          <span className="mt-[7px] w-2 h-2 shrink-0 rotate-45 bg-[#e8b531]" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
  return (
    <section className="py-8 lg:py-10 bg-[radial-gradient(ellipse_at_20%_0%,#2a3270_0%,#14183a_60%,#0e1130_100%)] text-white">
      <div className="site-container grid md:grid-cols-2 gap-5">
        <div className="rounded-3xl bg-white/[0.06] ring-1 ring-white/15 p-5 sm:p-7 transition-colors duration-300 hover:ring-[#e8b531]">
          <h2 className="font-bold text-xl sm:text-2xl text-[#f0cf7a]">The 5 Arts Help Students</h2>
          {list(BENEFITS)}
        </div>
        <div className="rounded-3xl bg-white/[0.06] ring-1 ring-white/15 p-5 sm:p-7 transition-colors duration-300 hover:ring-[#e8b531]">
          <h2 className="font-bold text-xl sm:text-2xl text-[#f0cf7a]">How They Are Taught</h2>
          {list(DELIVERY)}
        </div>
      </div>
    </section>
  );
}

export function FiveArtsCTA() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_12%_0%,#b3262c_0%,#98141a_42%,#7a0f14_100%)] text-white py-8 lg:py-12">
      <CtaDecor />
      <div className="relative site-container text-center">
        <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] font-bold uppercase tracking-wide">
          Body, Mind <span className="text-[#f2cf63]">and Spirit</span>
        </h2>
        <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base text-white/90 leading-relaxed">See where the 5 Arts fit into your child&apos;s school day, and find the ACHARIYA campus nearest to you.</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <Link href="/#find-campuses" className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-b from-[#f6dc8f] to-[#c9962c] ring-1 ring-[#fff0b8]/60 text-[#14183a] font-bold text-sm px-7 py-3.5 shadow-[0_10px_22px_-8px_rgba(60,0,0,0.7)]">
            Find Your Campus <ChevronRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/campus-life/a-day-in-achariya-life" className="inline-flex items-center gap-2 rounded-lg ring-1 ring-white/85 hover:bg-white/10 text-white font-bold text-sm px-7 py-3.5 transition-colors">
            A Day in ACHARIYA Life <ChevronRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
