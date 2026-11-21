import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight, BrainCircuit, Clapperboard, Cpu, Heart, MonitorSmartphone, Sprout, UserCheck, type LucideIcon } from "lucide-react";
import { StageArt } from "@/components/beyond-academics/StageArt";
import { CreamSection, GoldPhoto, KitHeading, QuoteFaq, RedMedal, Story } from "@/components/beyond-academics/PremiumKit";
import { ENRICHING_ICT_FAQS } from "@/data/pageFaqs";
import Reveal from "@/components/ui/Reveal";
import introPhoto from "@/assets/images/labs/Lab-1.webp";
import robotPhoto from "@/assets/images/labs/Lab-2.webp";
import smartBoardPhoto from "@/assets/images/labs/Lab-4.webp";

// Enriching & ICT (ACHARIYA core content, "10. Enriching & ICT")

const SERIF = { fontFamily: "var(--font-founder), serif" };
const GOLD_TEXT = "bg-[linear-gradient(180deg,#ffe28a_0%,#f0bf3c_60%,#d99a1c_100%)] bg-clip-text text-transparent";
const ict = (n: string) => `/images/infrastructure/${n}.webp`;

type Feature = {
  icon: LucideIcon;
  title: string;
  text: string;
  photo: { src: StaticImageData | string; alt: string };
  link?: { label: string; href: string };
  span: string;
};

const FEATURES: Feature[] = [
  {
    icon: BrainCircuit,
    title: "AI-Enabled Classrooms and a Learning Management System",
    text: "With individual learning routes, live assessments and access from school and home.",
    photo: { src: smartBoardPhoto, alt: "A teacher writing on a smart board in an ACHARIYA classroom" },
    span: "lg:col-span-3",
  },
  {
    icon: Clapperboard,
    title: "MiWay",
    text: "ACHARIYA's own ed-tech division, creating video lessons, audio-visual resources and music-based memory aids.",
    photo: { src: ict("ict-5"), alt: "Students watching a lesson on a large screen" },
    link: { label: "About MiWay", href: "/academics/academic-initiatives/miway" },
    span: "lg:col-span-3",
  },
  {
    icon: Cpu,
    title: "Atal Tinkering Labs and STEAM",
    text: "STEAM activities in design thinking, coding and robotics.",
    photo: { src: robotPhoto, alt: "ACHARIYA students with the robot they built in the lab" },
    span: "lg:col-span-2",
  },
  {
    icon: MonitorSmartphone,
    title: "Enriching Labs and Mobile Apps",
    text: "Enriching Labs and culturally rooted mobile apps that guide a child's morning and evening routines.",
    photo: { src: ict("enrich-2"), alt: "Young students in the Enriching Lab holding up the craft shapes they made" },
    span: "lg:col-span-2",
  },
  {
    icon: UserCheck,
    title: "Teachers Trained Continuously",
    text: "Teachers trained continuously in AI and digital pedagogy.",
    photo: { src: ict("ict-2"), alt: "ACHARIYA staff standing together in the ICT Lab, giving a thumbs up" },
    span: "lg:col-span-2",
  },
];

// The two halves of the title, each with photos
const HALVES = [
  {
    icon: Heart,
    title: "Tradition in the Heart",
    text: "Enrichment is woven into every day.",
    bg: "bg-[radial-gradient(ellipse_at_20%_0%,#b3262c_0%,#98141a_45%,#7a0f14_100%)]",
    photos: [
      { src: ict("tradition-1"), alt: "Young ACHARIYA students in uniform standing together in the Enriching Lab" },
      { src: ict("tradition-2"), alt: "A young student building with blocks on a colourful mat" },
      { src: ict("tradition-3"), alt: "Young students playing a learning board game in front of a chalkboard" },
    ],
  },
  {
    icon: Sprout,
    title: "Technology in the Hand",
    text: "Technology is woven into teaching.",
    bg: "bg-[radial-gradient(ellipse_at_20%_0%,#2a3270_0%,#14183a_60%,#0e1130_100%)]",
    photos: [
      { src: ict("technology-1"), alt: "Students working at rows of computers in the ICT Lab" },
      { src: ict("technology-2"), alt: "A teacher guiding a student at a computer in the ICT Lab" },
      { src: ict("technology-3"), alt: "A learner working at a computer in the ICT Lab" },
    ],
  },
];

export default function EnrichingIct() {
  return (
    <>
      {/* Introduction */}
      <CreamSection id="labs">
        <div className="site-container">
          <KitHeading>
            <span className="text-[#98141a]">Tradition</span> in the Heart.<br className="hidden sm:block" /> <em className="text-[#2a3270]" style={SERIF}>Technology</em> in the Hand.
          </KitHeading>

          <div className="mt-8 lg:mt-10 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center max-w-[72rem] mx-auto">
            <Reveal from="left">
              <GoldPhoto src={introPhoto} alt="ACHARIYA students learning at computers with their teacher beside them" aspect="aspect-[3/2]" sizes="(min-width: 1024px) 560px, 92vw" />
            </Reveal>
            <Reveal from="right" delay={0.1}>
              <Story icon={BrainCircuit}>
                <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                  The world our children will lead is being written in{" "}
                  <strong className="font-bold text-[#98141a]">code, data and artificial intelligence</strong>. ACHARIYA prepares them
                  for it without letting go of the values that make them human.
                </p>
                <p className="mt-4 text-base sm:text-lg text-slate-700 leading-relaxed">
                  Technology is woven into teaching, and enrichment is woven into every day.
                </p>
              </Story>
            </Reveal>
          </div>
        </div>
      </CreamSection>

      {/* Tradition and technology, side by side */}
      <section className="relative grid lg:grid-cols-2 text-white border-y-4 border-[#e8b531] shadow-[0_0_30px_rgba(240,191,60,0.35)]">
        <span className="hidden lg:block pointer-events-none absolute inset-y-0 left-1/2 z-10 w-1 -translate-x-1/2 bg-[linear-gradient(180deg,#fff0a8,#e8b531,#a86a05,#f6d77a)]" aria-hidden="true" />
        {HALVES.map((h, hi) => (
          <div key={h.title} className={`relative overflow-hidden py-12 sm:py-14 ${h.bg}`}>
            {[12, 38, 64, 88].map((x, i) => (
              <span key={x} className="cta-spark pointer-events-none absolute bottom-0 rounded-full bg-[#f2cf63] shadow-[0_0_8px_2px_rgba(242,207,99,0.5)]" style={{ left: `${x}%`, width: 3, height: 3, animationDelay: `${-i * 1.7 - hi}s`, animationDuration: `${8 + (i % 3)}s` }} aria-hidden="true" />
            ))}
            {/* Gold drawings at the sides: tradition on the red half, technology on the navy half */}
            {hi === 0 ? (
              <>
                <StageArt kind="diya" className="au-glow left-[3%] top-[14%] w-16 h-16" delay="0s" />
                <StageArt kind="lotus" className="sg-bob left-[2%] top-[62%] w-16 h-16" delay="-1.4s" />
                <StageArt kind="blocks" className="aw-float right-[4%] top-[40%] w-14 h-14" delay="-2s" />
              </>
            ) : (
              <>
                <StageArt kind="chip" className="ce-spin left-[3%] top-[56%] w-14 h-14" delay="0s" />
                <StageArt kind="laptop" className="aw-float right-[4%] top-[14%] w-16 h-16" delay="-1s" />
                <StageArt kind="robot" className="sg-bob right-[3%] top-[60%] w-16 h-16" delay="-2.2s" />
              </>
            )}
            <Reveal from={hi ? "right" : "left"} delay={hi * 0.12} className="relative px-5 sm:px-10 xl:px-16 max-w-[680px] mx-auto">
              <div className="flex items-center gap-4">
                <RedMedal icon={h.icon} size="w-16 h-16" iconSize={27} />
                <div>
                  <h3 className="font-bold text-2xl sm:text-3xl leading-tight" style={SERIF}>
                    {h.title.split(" in the ")[0]} <span className={GOLD_TEXT}>in the {h.title.split(" in the ")[1]}</span>
                  </h3>
                  <p className="mt-1 text-sm sm:text-base text-white/85">{h.text}</p>
                </div>
              </div>
              <ul className="mt-7 grid grid-cols-3 gap-2 sm:gap-3">
                {h.photos.map((p) => (
                  <li key={p.src} className="group relative aspect-[872/1380] overflow-hidden rounded-2xl ring-2 ring-[#e8b531]/80 shadow-[0_0_18px_rgba(240,191,60,0.3),0_18px_30px_-18px_rgba(0,0,0,0.8)]">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 200px, 30vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        ))}
      </section>

      {/* The five ways it comes together */}
      <CreamSection id="ict-ways" className="pt-10 pb-12 lg:pt-20 lg:pb-24" bottom={false}>
        <div className="site-container grid sm:grid-cols-2 lg:grid-cols-6 gap-5 lg:gap-6 max-w-[76rem] mx-auto">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.08} className={`group rounded-3xl p-[1.5px] bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_35%,#c9962c_65%,#f0cf7a_100%)] shadow-[0_22px_40px_-24px_rgba(120,60,0,0.65)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_0_28px_rgba(240,191,60,0.45),0_28px_50px_-24px_rgba(120,60,0,0.7)] ${f.span} ${i === 4 ? "sm:col-span-2 lg:col-span-2" : ""}`}>
              <article className="relative h-full overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-[linear-gradient(160deg,#ffffff_0%,#fffaf0_100%)] flex flex-col">
                <div className={`relative overflow-hidden ${i < 2 ? "aspect-[16/8]" : "aspect-[16/10]"}`}>
                  <Image src={f.photo.src} alt={f.photo.alt} fill sizes={i < 2 ? "(min-width: 1024px) 600px, 92vw" : "(min-width: 1024px) 400px, 92vw"} className="object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
                  <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(20,24,58,0.55)_100%)]" aria-hidden="true" />
                  <span className="pointer-events-none absolute inset-y-0 left-0 w-1/4 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-1000 group-hover:translate-x-[520%]" aria-hidden="true" />
                  <span className="absolute top-3 left-3 rounded-full bg-[linear-gradient(180deg,#c0313a,#7a0f14)] px-3 py-1 text-sm font-bold leading-none lining-nums text-white ring-2 ring-[#f0cf7a] shadow-md" style={SERIF}>{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="relative flex-1 px-5 sm:px-6 pt-9 pb-6">
                  <span className="absolute -top-7 left-5 sm:left-6 transition-transform duration-700 group-hover:rotate-[360deg]">
                    <RedMedal icon={f.icon} />
                  </span>
                  <h3 className="font-bold text-xl sm:text-2xl leading-tight text-[#14183a]" style={SERIF}>{f.title}</h3>
                  <span className="mt-2.5 block h-[3px] w-10 rounded-full bg-gradient-to-r from-[#f2cf63] to-[#c9962c] transition-all duration-500 group-hover:w-16" aria-hidden="true" />
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-slate-700">{f.text}</p>
                  {f.link && (
                    <Link href={f.link.href} className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#98141a] hover:text-[#14183a] transition-colors">
                      {f.link.label} <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </CreamSection>

      <QuoteFaq
        id="ict"
        quote={<>Digitally fluent. Emotionally grounded.<br className="hidden sm:block" /> <span className="font-bold text-[#fad000]">Future ready – the ACHARIYA way.</span></>}
        faqs={ENRICHING_ICT_FAQS}
        title="Enriching & ICT Labs"
      />
    </>
  );
}
