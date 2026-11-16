import Image from "next/image";
import { Activity, BookOpenText, Brain, Calculator, Eye, Leaf, Music, PersonStanding, Search, Shapes, Sprout, Trophy, UserRound, Users } from "lucide-react";
import PageHero, { pageSerif } from "@/components/about/PageHero";
import InitiativesClosing from "@/components/academic-initiatives/InitiativesClosing";
import { GOLD_BORDER, IVORY, Medal } from "@/components/home/PremiumParts";
import Reveal from "@/components/ui/Reveal";
import { PAGE_BANNERS } from "@/data/pageBanners";
import iconAcademyLogo from "@/assets/images/assosiates-logo/ICON-ACADEMY-Banner-png.webp";
import jaihoLogo from "@/assets/images/assosiates-logo/JAIHO.webp";
import overviewPhoto from "@/assets/images/students/Why-achariya.webp";
import QuickAnswers from "@/components/seo/QuickAnswers";
import { ICON_ACADEMY_FAQS } from "@/data/pageFaqs";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, pageMeta, webPageSchema } from "@/lib/seo";

// Content from the ACHARIYA core content, "5. Academic Initiatives – ICON Academy and JAIHO" (the ICON Academy part)

const PATH = "/academics/academic-initiatives/icon-academy";

export const metadata = pageMeta({
  title: "ICON Academy | Where Every Intelligence Finds Its Stage | ACHARIYA",
  description:
    "ICON Academy is ACHARIYA's flagship initiative for nurturing the multiple intelligences of every student, with specialised programmes under each intelligence and the Dasavadhani Club.",
  path: PATH,
});

const SERIF = { fontFamily: "var(--font-founder), serif" };
const GOLD_TEXT = "bg-[linear-gradient(180deg,#ffe28a_0%,#f0bf3c_60%,#d99a1c_100%)] bg-clip-text text-transparent";

const INTELLIGENCES = [
  { icon: BookOpenText, name: "Linguistic" },
  { icon: Calculator, name: "Logical-Mathematical" },
  { icon: Shapes, name: "Spatial" },
  { icon: PersonStanding, name: "Bodily-Kinesthetic" },
  { icon: Music, name: "Musical" },
  { icon: Users, name: "Interpersonal" },
  { icon: UserRound, name: "Intrapersonal" },
  { icon: Leaf, name: "Naturalistic" },
];

// "Specialised programmes under each intelligence let a child discover a strength, develop it and display it."
const PATHWAY = [
  { icon: Search, word: "Discover", text: "a strength" },
  { icon: Sprout, word: "Develop", text: "it" },
  { icon: Trophy, word: "Display", text: "it" },
];

const DASAVADHANI = [
  { icon: Brain, label: "Memory" },
  { icon: Eye, label: "Concentration" },
  { icon: Activity, label: "Mental Agility" },
];

export default function IconAcademyPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={webPageSchema({ title: "ICON Academy – Where Every Intelligence Finds Its Stage", description: "ACHARIYA's flagship initiative for nurturing the multiple intelligences of every student, and the Dasavadhani Club.", path: PATH, about: ["Multiple intelligences","Dasavadhani"] })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Academics", path: "/academics" }, { name: "ICON Academy", path: PATH }])} />
      <PageHero
        {...PAGE_BANNERS[PATH]}
        label="Academic Initiatives"
        title="ICON Academy"
        subtitle="Where Every Intelligence Finds Its Stage"
        crumb="ICON Academy"
        parent={{ label: "Academics", href: "/academics" }}
      />

      {/* Introduction */}
      <section className="pt-10 pb-12 sm:pt-12 sm:pb-16 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_70%,#faf3e6_100%)]">
        <div className="site-container">
          <Reveal className="flex justify-center">
            <span className="rounded-2xl bg-white px-5 py-3 ring-1 ring-[#e6cf9a] shadow-[0_14px_26px_-18px_rgba(120,80,0,0.8)]">
              <Image src={iconAcademyLogo} alt="ICON Academy logo" className="h-14 sm:h-16 w-auto object-contain" />
            </span>
          </Reveal>
          <Reveal className="mt-8 text-center max-w-4xl mx-auto">
            <h2 className="font-bold text-3xl sm:text-5xl leading-tight text-[#14183a]" style={SERIF}>
              Where Every Intelligence <span className="text-[#98141a]">Finds Its Stage</span>
            </h2>
            <p className="mt-4 text-lg sm:text-2xl italic text-[#98141a]" style={SERIF}>
              No child is weak. Every child is intelligent in a different way.
            </p>
            <span className="mt-5 mx-auto flex items-center justify-center gap-2" aria-hidden="true">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#c9962c]" />
              <span className="w-2 h-2 rotate-45 bg-[#c9962c]" />
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#c9962c]" />
            </span>
          </Reveal>

          <div className="mt-10 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <Reveal className="group rounded-3xl p-[3px] bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)] shadow-[0_28px_50px_-26px_rgba(80,40,0,0.7)]">
              <div className="relative aspect-[3/2] overflow-hidden rounded-[calc(1.5rem-3px)]">
                <Image src={overviewPhoto} alt="ACHARIYA students" fill sizes="(min-width: 1024px) 560px, 92vw" className="object-cover transition-transform duration-[1500ms] group-hover:scale-105" />
                <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent" aria-hidden="true" />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                ICON Academy is ACHARIYA&apos;s <strong className="font-bold text-[#98141a]">flagship initiative</strong> for
                nurturing the multiple intelligences of every student – linguistic, logical-mathematical, spatial,
                bodily-kinesthetic, musical, interpersonal, intrapersonal and naturalistic.
              </p>
              <p className="mt-4 text-base sm:text-lg text-slate-700 leading-relaxed">
                Specialised programmes under each intelligence let a child{" "}
                <strong className="font-bold text-[#98141a]">discover a strength, develop it and display it</strong>.
              </p>
            </Reveal>
          </div>

          {/* The eight intelligences */}
          <ul className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-5">
            {INTELLIGENCES.map((n, i) => (
              <Reveal as="li" key={n.name} delay={(i % 4) * 0.08} className={`group relative rounded-2xl p-[1.5px] shadow-[0_20px_36px_-24px_rgba(120,80,0,0.7)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_0_26px_rgba(240,191,60,0.4),0_26px_44px_-24px_rgba(120,80,0,0.75)] ${GOLD_BORDER}`}>
                <div className={`relative h-full overflow-hidden rounded-[calc(1rem-1.5px)] px-4 pt-10 pb-5 text-center ${IVORY}`}>
                  <span className="pointer-events-none absolute inset-y-0 left-0 w-1/4 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/80 to-transparent transition-transform duration-1000 group-hover:translate-x-[520%]" aria-hidden="true" />
                  <h3 className="relative font-bold text-base sm:text-lg leading-snug text-[#14183a]" style={SERIF}>{n.name}</h3>
                  <span className="relative mx-auto mt-2 block h-[3px] w-8 rounded-full bg-gradient-to-r from-[#f2cf63] to-[#c9962c] transition-all duration-500 group-hover:w-14" aria-hidden="true" />
                </div>
                <span className="absolute z-10 -top-6 left-1/2 -translate-x-1/2 transition-transform duration-700 group-hover:rotate-[360deg]">
                  <Medal icon={n.icon} className="w-12 h-12 ring-4 ring-white rounded-full" iconSize={22} />
                </span>
              </Reveal>
            ))}
          </ul>

          {/* Discover, develop, display */}
          <Reveal delay={0.1} className="mt-14 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
            {PATHWAY.map((s, i) => (
              <span key={s.word} className="flex items-center gap-3 sm:gap-5">
                <span className="flex flex-col items-center gap-2 text-center">
                  <Medal icon={s.icon} className="w-16 h-16" iconSize={28} />
                  <span className="font-bold text-lg sm:text-xl text-[#14183a]" style={SERIF}>{s.word}</span>
                  <span className="-mt-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#98141a]">{s.text}</span>
                </span>
                {i < PATHWAY.length - 1 && <span className="mb-12 h-[2px] w-8 sm:w-16 bg-gradient-to-r from-[#e8b531] to-[#f0cf7a]/40" aria-hidden="true" />}
              </span>
            ))}
          </Reveal>
        </div>
      </section>

      {/* The Dasavadhani Club */}
      <section className="relative overflow-hidden py-12 sm:py-16 text-white bg-[radial-gradient(ellipse_at_top,#2a3270_0%,#14183a_60%,#0e1130_100%)]">
        {[8, 24, 42, 60, 78, 92].map((x, i) => (
          <span key={x} className="cta-spark pointer-events-none absolute bottom-0 rounded-full bg-[#f2cf63] shadow-[0_0_8px_2px_rgba(242,207,99,0.5)]" style={{ left: `${x}%`, width: 3, height: 3, animationDelay: `${-i * 1.5}s`, animationDuration: `${8 + (i % 3)}s` }} aria-hidden="true" />
        ))}
        <div className="relative site-container">
          <Reveal className="text-center max-w-3xl mx-auto">
            <h2 className="font-bold text-2xl sm:text-4xl lg:text-5xl leading-tight" style={SERIF}>
              The <span className={GOLD_TEXT}>Dasavadhani Club</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-white/85 leading-relaxed">
              The Dasavadhani Club adds a rare Indian art: attending to many tasks at once, which sharpens:
            </p>
          </Reveal>
          <ul className="mt-8 flex flex-wrap justify-center gap-3 sm:gap-4">
            {DASAVADHANI.map((d, i) => (
              <Reveal as="li" key={d.label} delay={i * 0.08} className="ll-lift flex items-center gap-3 rounded-full border border-[#e3b64a]/50 bg-white/[0.07] py-2 pl-2 pr-5 text-sm sm:text-base font-semibold text-white transition-colors hover:bg-white/[0.12] hover:border-[#f0cf7a]">
                <Medal icon={d.icon} className="w-10 h-10" iconSize={17} />
                {d.label}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <QuickAnswers faqs={ICON_ACADEMY_FAQS} title="ICON Academy: Quick Answers" maroon />
      <InitiativesClosing other={{ title: "JAIHO", text: "Journey to Achieve, Inspire, Harness Opportunities", href: "/academics/academic-initiatives/jaiho", logo: jaihoLogo }} />
    </main>
  );
}
