import { BookOpen, Gauge, Landmark, Laptop, MessagesSquare, PenLine, Presentation, Sparkles } from "lucide-react";
import EnrolCTA from "@/components/awards/EnrolCTA";
import Image from "@/components/ui/SmartImage";
import { GOLD_BORDER, IVORY } from "@/components/home/PremiumParts";
import Reveal from "@/components/ui/Reveal";
import AboutHero from "@/components/about/AboutHero";
import { Band, CreamSection, Diamond, GOLD_TEXT, KitHeading, LAUREL, RedMedal, SERIF } from "@/components/beyond-academics/PremiumKit";
import { FlowArt, StageArt } from "@/components/beyond-academics/StageArt";
import ScrollEnter from "@/components/ui/ScrollEnter";
import PhotoSlider from "@/components/academics/PhotoSlider";
import { pageSerif } from "@/components/about/PageHero";
import { PAGE_BANNERS } from "@/data/pageBanners";
import PageSchema from "@/components/seo/PageSchema";
import { pageMeta } from "@/lib/seo";
import PageFaqs from "@/components/seo/PageFaqs";

const PATH = "/academics/library";
const DESCRIPTION =
  "Every ACHARIYA school and college has a genre-diverse physical library and a digital library, and every classroom has a curated Classroom Library under the WOW Schooling framework.";

export const metadata = pageMeta({ title: "Library | ACHARIYA World Class Education", description: DESCRIPTION, path: PATH });

// Scroll-in entrance for a card in a row of `cols`: the first swings in from the left, the last from the right,
// the ones between rise from below (.he-enter in globals.css, started by ScrollEnter)
const enter = (i: number, cols: number) => `he-enter ${i % cols === 0 ? "he-enter-0" : i % cols === cols - 1 ? "he-enter-2" : "he-enter-1"}`;
const enterDelay = (i: number, cols: number) => ({ animationDelay: `${(i % cols) * 0.12}s` });

const SLIDES = [
  { src: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032153/library-bookshelves_zg5pgu.webp", alt: "Rows of white bookshelves filled with books in a library" },
  { src: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032153/library-reading-room-new_fbwbcw.webp", alt: "Library reading room with bookshelves, tables and stacks of books" },
];

const LIBRARIES = [
  { icon: Landmark, title: "Physical Library", text: "A vast, genre-diverse library in each of our schools and colleges, where students explore topics beyond the syllabus." },
  { icon: Laptop, title: "Digital Library", text: "A state-of-the-art digital library with access to thousands of e-books, research journals, audiobooks and interactive content." },
  { icon: BookOpen, title: "Classroom Library", text: "Part of our WOW Schooling framework: curated book collections in every classroom, based on age, interest and reading level." },
];

const ACTIVITIES = [
  { icon: MessagesSquare, label: "Discussions" },
  { icon: Sparkles, label: "Storytelling Sessions" },
  { icon: PenLine, label: "Author Interactions" },
  { icon: Presentation, label: "Knowledge Exhibitions" },
  { icon: Gauge, label: "Multi-Speed Reading" },
];

export default function LibraryPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <PageSchema title="Library" description={DESCRIPTION} path={PATH} crumbs={[{ name: "Academics", path: "/academics" }, { name: "Library", path: "/academics/library" }]} about={["School library","Digital library"]} />
      <ScrollEnter />
      <AboutHero
        {...PAGE_BANNERS["/academics/library"]}
        label="Read • Reflect • Relate"
        title="Library"
        subtitle="At ACHARIYA, reading isn’t just a subject — it’s a way of life."
        trail={[{ label: "Academics", href: "/academics" }]}
        current="Library"
      />

      {/* Academics menu and contact card beside the photos and story */}
      <CreamSection id="library" className="pt-10 pb-10 lg:pt-16 lg:pb-20" bottom={false}>
        <FlowArt id="library-flow" lines={false} className="-z-10 overflow-visible!" />
        <StageArt tone="medal" kind="book" className="sg-bob left-[2%] top-[30%] w-14 h-14" delay="0s" />
        <StageArt tone="medal" kind="pencil" className="sg-swing left-[3%] top-[72%] w-12 h-12" delay="-1.4s" />
        <StageArt tone="medal" kind="bulb" className="au-glow right-[2%] top-[30%] w-14 h-14" delay="-0.6s" />
        <StageArt tone="medal" kind="cap" className="aw-float right-[3%] top-[72%] w-14 h-14" delay="-2s" />
        <div className="site-container">
          <KitHeading eyebrow="Read • Reflect • Relate">
            Where Reading Becomes <em className="text-[#98141a]" style={SERIF}>a Way of Life</em>
          </KitHeading>
        </div>
        <div className="mt-8 lg:mt-10 site-container grid gap-10 lg:gap-14 lg:grid-cols-2 items-center max-w-[76rem]">
          <div className="min-w-0">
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
            {/* The three kinds of library at a glance */}
            <ul className="mt-6 grid grid-cols-3 gap-3">
              {LIBRARIES.map((l, i) => (
                <li key={l.title} style={enterDelay(i, 3)} className={`${enter(i, 3)} group rounded-2xl p-[1.5px] shadow-[0_14px_26px_-20px_rgba(120,80,0,0.7)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(240,191,60,0.4)] ${GOLD_BORDER}`}>
                  <span className={`flex h-full flex-col items-center gap-2 rounded-[calc(1rem-1.5px)] px-2 py-4 text-center ${IVORY}`}>
                    <RedMedal icon={l.icon} size="w-11 h-11" iconSize={19} spin />
                    <span className="text-xs sm:text-sm font-bold text-[#14183a]">{l.title}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0">
            <Reveal from="right" delay={0.1} className="relative pl-20 sm:pl-24 space-y-5 text-sm sm:text-base text-slate-700 leading-relaxed">
              <span className="absolute left-7 sm:left-9 top-16 bottom-0 w-[2px] bg-gradient-to-b from-[#e8b531] via-[#e8b531]/60 to-transparent" aria-hidden="true" />
              <span className="absolute left-0 sm:left-2 top-0"><RedMedal icon={BookOpen} size="w-16 h-16" iconSize={28} /></span>
              <p>
                The library system at ACHARIYA is a <strong className="font-bold text-[#98141a]">cornerstone of our academic ecosystem</strong>, thoughtfully designed to ignite a lifelong love for reading and research among students. Each of our schools and colleges is equipped with a vast, genre-diverse physical library and a state-of-the-art digital library that gives students access to thousands of e-books, research journals, audiobooks, and interactive content. These spaces are not just silent reading corners, but vibrant learning hubs where students can explore topics beyond the syllabus, develop critical thinking, and cultivate self-learning habits. The libraries also serve as spaces for discussions, storytelling sessions, author interactions, and knowledge exhibitions, making reading an engaging community experience.
              </p>
              <p>
                What truly sets ACHARIYA apart is its innovative <strong className="font-bold text-[#98141a]">“Classroom Library” model</strong>, a part of our WOW Schooling framework. In every classroom, students have access to curated book collections based on their age, interest, and reading levels. Through a structured reading programme that trains students in multi-speed reading, they develop fluency, comprehension, and analytical abilities. Reading is woven seamlessly into the daily academic routine—ensuring that every student reads, reflects, and relates to books as a regular practice. This initiative not only enhances literacy but also nurtures creativity, emotional intelligence, and a deeper understanding of the world. At ACHARIYA, reading isn’t just a subject—it’s a way of life.
              </p>
            </Reveal>
          </div>
        </div>
      </CreamSection>

      {/* The three kinds of library */}
      <CreamSection id="hubs" className="pt-10 pb-10 lg:pt-16 lg:pb-20">
        <FlowArt id="hubs-flow" lines={false} className="-z-10 overflow-visible!" />
        <StageArt tone="medal" kind="school" className="sg-bob left-[3%] top-[34%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="laptop" className="aw-float right-[3%] top-[34%] w-16 h-16" delay="-1.2s" />
        <div className="site-container">
          <KitHeading eyebrow="ACHARIYA Libraries" small>
            Vibrant <em className="text-[#98141a]" style={SERIF}>Learning Hubs</em>
          </KitHeading>
          <ul className="mt-10 lg:mt-16 grid md:grid-cols-3 gap-x-5 gap-y-14 max-w-[70rem] mx-auto">
            {LIBRARIES.map((l, i) => (
              <li key={l.title} style={enterDelay(i, 3)} className={`${enter(i, 3)} group relative rounded-2xl p-[1.5px] shadow-[0_22px_40px_-24px_rgba(120,80,0,0.7)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_0_26px_rgba(240,191,60,0.4)] ${GOLD_BORDER}`}>
                <div className={`relative h-full overflow-hidden rounded-[calc(1rem-1.5px)] px-6 pt-12 pb-12 text-center ${IVORY}`}>
                  <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/90 to-transparent" style={{ animationDelay: `${i * 1.4}s` }} aria-hidden="true" />
                  <h3 className="relative font-bold text-xl sm:text-2xl text-[#14183a]" style={SERIF}>{l.title}</h3>
                  <span className="relative mx-auto mt-3 block h-[3px] w-10 rounded-full bg-gradient-to-r from-[#f2cf63] to-[#c9962c] transition-all duration-500 group-hover:w-16" aria-hidden="true" />
                  <p className="relative mt-3 text-sm text-slate-600 leading-relaxed">{l.text}</p>
                  <svg viewBox="0 0 300 60" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-8" aria-hidden="true">
                    <path d="M0 52C100 50 200 34 300 6V60H0Z" fill="#e8b531" fillOpacity="0.8" />
                    <path d="M60 60C150 54 230 40 300 22V60Z" fill="#98141a" />
                  </svg>
                </div>
                <span className="absolute z-10 -top-8 left-1/2 -translate-x-1/2"><RedMedal icon={l.icon} size="w-16 h-16" iconSize={28} spin /></span>
              </li>
            ))}
          </ul>
        </div>
      </CreamSection>

      {/* Reading as a shared experience */}
      <Band id="reading">
        <FlowArt id="reading-flow" lines={false} className="overflow-visible!" />
        <StageArt tone="medal" kind="book" className="sg-bob left-[3%] top-[18%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="thought" className="au-note left-[4%] top-[62%] w-14 h-14" delay="-1.2s" />
        <StageArt tone="medal" kind="star" className="aw-float right-[4%] top-[18%] w-14 h-14" delay="-0.6s" />
        <StageArt tone="medal" kind="bulb" className="au-glow right-[3%] top-[60%] w-16 h-16" delay="-1.8s" />
        <div className="relative site-container">
          <Reveal className="relative text-center max-w-[52rem] mx-auto sm:px-24">
            <Image src={LAUREL} alt="" width={246} height={342} className="aw-sway hidden sm:block pointer-events-none absolute left-0 -top-2 h-24 w-auto" aria-hidden="true" />
            <Image src={LAUREL} alt="" width={246} height={342} style={{ animationDelay: "-2.5s" }} className="aw-sway hidden sm:block pointer-events-none absolute right-0 -top-2 h-24 w-auto -scale-x-100" aria-hidden="true" />
            <h2 className="text-[1.75rem] sm:text-4xl lg:text-[2.75rem] font-bold leading-tight" style={SERIF}>
              Reading Is <span className={GOLD_TEXT}>a Way of Life</span>
            </h2>
            <Diamond dark />
          </Reveal>
          <ul className="mt-8 lg:mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 max-w-[64rem] mx-auto">
            {ACTIVITIES.map((a, i) => (
              <li key={a.label} style={enterDelay(i, 5)} className={`${enter(i, 5)} group flex flex-col items-center gap-3 rounded-2xl border-[1.5px] border-[#f0c35a] shadow-[0_0_22px_rgba(240,191,60,0.35),inset_0_0_18px_rgba(240,191,60,0.15)] bg-[linear-gradient(170deg,rgba(255,255,255,0.10)_0%,rgba(40,30,90,0.35)_100%)] px-3 py-5 text-center text-sm sm:text-base font-bold leading-snug text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_28px_rgba(240,191,60,0.5)]`}>
                <span className="text-[#f6c945] drop-shadow-[0_0_8px_rgba(246,201,69,0.5)] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" aria-hidden="true">
                  <a.icon size={40} strokeWidth={1.5} />
                </span>
                {a.label}
              </li>
            ))}
          </ul>
        </div>
      </Band>

      <PageFaqs path={PATH} />
      <EnrolCTA />
    </main>
  );
}
