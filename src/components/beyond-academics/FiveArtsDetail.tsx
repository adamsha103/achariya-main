import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ChevronRight, Flower2 } from "lucide-react";
import SectionHeading from "@/components/academics/curriculum/SectionHeading";
import FiveArtsVisual from "../FiveArtElements";
import meditationPhoto from "@/assets/images/art-elements/medi.webp";
import malkhambArt from "@/assets/images/art-elements/art-1.webp";
import yogaArt from "@/assets/images/art-elements/art-2.webp";
import silambamArt from "@/assets/images/art-elements/art-4.webp";
import chessArt from "@/assets/images/art-elements/art-5.webp";
import malkhambPhoto from "@/assets/images/sports/art-2.webp";
import yogaPhoto from "@/assets/images/sports/art-3.webp";
import silambamPhoto from "@/assets/images/sports/art-4.webp";
import chessPhoto from "@/assets/images/wow-students/Wow-16.webp";
import introPhoto from "@/assets/images/wow-students/Wow-13.webp";

type Art = { id: string; title: string; subtitle: string; text: string; photo: StaticImageData; alt: string; art?: StaticImageData; color: string };

// In the order of the prospectus. Each id is where the matching art on the home page opens.
const ARTS: Art[] = [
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
    alt: "Achariya students practising yoga together on mats",
    art: yogaArt,
    color: "#c8243f",
  },
  {
    id: "malkhamb",
    title: "Malkhamb",
    subtitle: "The Art of Body Balance & Discipline",
    text: "This traditional Indian gymnastic art form builds core strength, agility, flexibility and fearlessness. Students perform postures on vertical poles and ropes, developing physical excellence and mental control.",
    photo: malkhambPhoto,
    alt: "An Achariya student holding a balance on the Malkhamb pole",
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
    art: silambamArt,
    color: "#2a5fb0",
  },
  {
    id: "chess",
    title: "Chess",
    subtitle: "The Art of Mind Mastery & Strategy",
    text: "A powerful tool to develop strategic thinking, patience, foresight and decision-making. Starting from early grades, children are taught opening techniques and tactical play on real and digital boards.",
    photo: chessPhoto,
    alt: "Achariya students playing chess blindfolded at long tables",
    art: chessArt,
    color: "#3f8a22",
  },
];

function Medallion({ art, size = "w-20 h-20" }: { art: Art; size?: string }) {
  return (
    <span
      className={`${size} shrink-0 rounded-full ring-[3px] ring-[#ffe9a8] flex items-center justify-center`}
      style={{
        backgroundColor: art.color,
        backgroundImage: "radial-gradient(circle at 32% 24%, rgba(255,255,255,0.55), rgba(255,255,255,0) 52%), radial-gradient(circle at 50% 110%, rgba(0,0,0,0.4), rgba(0,0,0,0) 60%)",
      }}
    >
      {art.art ? <Image src={art.art} alt="" sizes="64px" className="w-[66%] h-auto drop-shadow-[0_2px_3px_rgba(0,0,0,0.45)]" /> : <Flower2 className="w-[60%] h-[60%] text-[#ffe9a8]" strokeWidth={1.5} aria-hidden="true" />}
    </span>
  );
}

function GoldFrame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`group rounded-3xl p-[5px] bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)] shadow-[0_28px_50px_-28px_rgba(120,80,0,0.75)] ${className}`}>{children}</div>;
}

// The prospectus panel: the five arts every student learns, each opening its section below
export function TopFiveArts() {
  return (
    <section className="py-10 sm:py-14 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_70%,#f9f1e1_100%)]">
      <div className="site-container">
        <div className="relative overflow-hidden rounded-3xl p-6 sm:p-10 text-white text-center bg-[radial-gradient(ellipse_at_50%_0%,#b3262c_0%,#98141a_50%,#7a0f14_100%)] shadow-[0_30px_50px_-30px_rgba(120,0,8,0.9)]">
          <span className="pointer-events-none absolute inset-2.5 rounded-2xl border border-[#f2cf63]/40" aria-hidden="true" />
          <p className="relative text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#f2cf63]">Achariya&apos;s</p>
          <h2 className="relative mt-1 font-bold uppercase text-3xl sm:text-5xl tracking-wide">
            Top <span className="text-[#f2cf63]">5</span> Arts
          </h2>
          <p className="relative mt-2 font-semibold text-sm sm:text-lg">Mandatory for Each Achariyan</p>
          <ul className="relative mt-6 sm:mt-8 grid grid-cols-2 sm:grid-cols-5 gap-4 sm:gap-3">
            {ARTS.map((art, i) => (
              <li key={art.id} className="last:col-span-2 sm:last:col-span-1">
                <a href={`#${art.id}`} style={{ "--i": i } as React.CSSProperties} className="cur-chip group inline-flex flex-col items-center gap-2.5">
                  <span className="transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-1"><Medallion art={art} /></span>
                  <span className="font-bold text-sm sm:text-base uppercase tracking-wide transition-colors group-hover:text-[#f2cf63]">{art.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default function FiveArtsDetail() {
  return (
    <>
      {/* What the 5 Arts are */}
      <section className="pb-10 sm:pb-16 bg-[#f9f1e1]">
        <div className="site-container grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
          <div>
            <SectionHeading label="Co-Curricular Lifelines" align="left" intro="Balancing body, mind and spirit through timeless Indian wisdom.">
              5 Arts <span className="text-[#98141a]">Curriculum</span>
            </SectionHeading>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-700">
              At Achariya, education is seen as a sacred journey of activating the whole being, not just the intellect. The 5 Arts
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
              <Image src={introPhoto} alt="An Achariya student performing at a 5 Arts display" fill sizes="(min-width: 1024px) 45vw, 92vw" className="object-cover object-[50%_30%] transition-transform duration-700 group-hover:scale-105" />
            </div>
          </GoldFrame>
        </div>
      </section>

      <div className="border-y border-[#ecdfc6] bg-white py-4">
        <div className="container mx-auto px-0">
          <FiveArtsVisual />
        </div>
      </div>

      {/* One section for each art */}
      <section className="py-12 sm:py-20 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_60%,#f9f1e1_100%)]">
        <div className="site-container">
          <SectionHeading label="Explore Each Art">
            The Five <span className="text-[#98141a]">Arts</span>
          </SectionHeading>
          <div className="mt-10 sm:mt-14 space-y-10 lg:space-y-16">
            {ARTS.map((art, i) => (
              <article key={art.id} id={art.id} className="grid lg:grid-cols-2 gap-5 lg:gap-14 items-center scroll-mt-40">
                <GoldFrame className={i % 2 ? "lg:order-last" : ""}>
                  <div className="relative aspect-[3/2] overflow-hidden rounded-[calc(1.5rem-5px)] bg-[#14183a]">
                    <Image src={art.photo} alt={art.alt} fill sizes="(min-width: 1024px) 45vw, 92vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                </GoldFrame>
                <div>
                  <div className="flex items-center gap-4">
                    <Medallion art={art} size="w-16 h-16" />
                    <div>
                      <span className="block text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#8f6c22]">Art 0{i + 1}</span>
                      <h3 className="mt-0.5 font-bold text-2xl sm:text-3xl leading-tight text-[#14183a]">{art.title}</h3>
                    </div>
                  </div>
                  <p className="mt-3 font-semibold italic text-[#98141a]">{art.subtitle}</p>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-700">{art.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function FiveArtsCTA() {
  return (
    <section className="bg-[radial-gradient(ellipse_at_12%_0%,#b3262c_0%,#98141a_42%,#7a0f14_100%)] text-white py-12 sm:py-16">
      <div className="site-container text-center">
        <h2 className="font-bold uppercase text-2xl sm:text-4xl tracking-wide">
          Body, Mind <span className="text-[#f2cf63]">and Spirit</span>
        </h2>
        <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base text-white/90 leading-relaxed">See where the 5 Arts fit into your child&apos;s school day, and find the Achariya campus nearest to you.</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <Link href="/#find-campuses" className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-b from-[#f6dc8f] to-[#c9962c] ring-1 ring-[#fff0b8]/60 text-[#14183a] font-bold text-sm px-7 py-3.5 shadow-[0_10px_22px_-8px_rgba(60,0,0,0.7)]">
            Find Your Campus <ChevronRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/beyond-academics/a-day-in-achariya-life" className="inline-flex items-center gap-2 rounded-lg ring-1 ring-white/85 hover:bg-white/10 text-white font-bold text-sm px-7 py-3.5 transition-colors">
            A Day in Achariya Life <ChevronRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
