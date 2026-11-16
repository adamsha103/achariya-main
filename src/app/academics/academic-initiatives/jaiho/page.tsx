import Image from "next/image";
import { Briefcase, Building2, Compass, GraduationCap, Handshake, Lightbulb, Rocket, School, Sprout, Target, TrendingUp, Trophy } from "lucide-react";
import PageHero, { pageSerif } from "@/components/about/PageHero";
import InitiativesClosing from "@/components/academic-initiatives/InitiativesClosing";
import { GOLD_BORDER, IVORY, Medal } from "@/components/home/PremiumParts";
import Reveal from "@/components/ui/Reveal";
import { PAGE_BANNERS } from "@/data/pageBanners";
import jaihoLogo from "@/assets/images/assosiates-logo/JAIHO.webp";
import iconAcademyLogo from "@/assets/images/assosiates-logo/ICON-ACADEMY-Banner-png.webp";
import QuickAnswers from "@/components/seo/QuickAnswers";
import { JAIHO_FAQS } from "@/data/pageFaqs";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, pageMeta, webPageSchema } from "@/lib/seo";

// Content from the ACHARIYA core content, "5. Academic Initiatives – ICON Academy and JAIHO" (the JAIHO part)

const PATH = "/academics/academic-initiatives/jaiho";

export const metadata = pageMeta({
  title: "JAIHO | Journey to Achieve, Inspire, Harness Opportunities | ACHARIYA",
  description:
    "JAIHO plants the seed of entrepreneurship and financial intelligence early, through weekly JAIHO Club tasks in school and the dedicated JAIHO Batch for BBA students in college.",
  path: PATH,
});

const SERIF = { fontFamily: "var(--font-founder), serif" };

// The name, letter by letter
const LETTERS = [
  { letter: "J", word: "Journey", icon: Compass },
  { letter: "A", word: "Achieve", icon: Target },
  { letter: "I", word: "Inspire", icon: Lightbulb },
  { letter: "H", word: "Harness", icon: Sprout },
  { letter: "O", word: "Opportunities", icon: Rocket },
];

const STAGES = [
  {
    icon: School,
    tag: "In School",
    title: "JAIHO Clubs",
    text: "JAIHO Clubs set weekly real-world tasks that build:",
    points: [
      { icon: TrendingUp, label: "Business sense" },
      { icon: Trophy, label: "Leadership" },
      { icon: Lightbulb, label: "The courage to innovate" },
    ],
  },
  {
    icon: GraduationCap,
    tag: "In College",
    title: "The JAIHO Batch",
    text: "The dedicated JAIHO Batch takes BBA students through:",
    points: [
      { icon: Briefcase, label: "A curated entrepreneurship curriculum" },
      { icon: Building2, label: "Internships" },
      { icon: Handshake, label: "Start-up mentoring" },
    ],
  },
];

export default function JaihoPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={webPageSchema({ title: "JAIHO – Journey to Achieve, Inspire, Harness Opportunities", description: "Entrepreneurship and financial intelligence through JAIHO Clubs in school and the JAIHO Batch for BBA students in college.", path: PATH, about: ["Entrepreneurship education","Financial literacy"] })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Academics", path: "/academics" }, { name: "JAIHO", path: PATH }])} />
      <PageHero
        {...PAGE_BANNERS[PATH]}
        label="Academic Initiatives"
        title="JAIHO"
        subtitle="Journey to Achieve, Inspire, Harness Opportunities"
        crumb="JAIHO"
        parent={{ label: "Academics", href: "/academics" }}
      />

      {/* Introduction */}
      <section className="pt-10 pb-12 sm:pt-12 sm:pb-16 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_70%,#faf3e6_100%)]">
        <div className="site-container">
          <Reveal className="flex justify-center">
            <span className="rounded-2xl bg-white px-5 py-3 ring-1 ring-[#e6cf9a] shadow-[0_14px_26px_-18px_rgba(120,80,0,0.8)]">
              <Image src={jaihoLogo} alt="JAIHO logo" className="h-16 sm:h-20 w-auto object-contain" />
            </span>
          </Reveal>
          <Reveal className="mt-8 text-center max-w-4xl mx-auto">
            <h2 className="font-bold text-3xl sm:text-5xl leading-tight text-[#14183a]" style={SERIF}>
              Journey to Achieve, Inspire, <span className="text-[#98141a]">Harness Opportunities</span>
            </h2>
            <p className="mt-4 text-lg sm:text-2xl italic text-[#98141a]" style={SERIF}>
              JAIHO plants the seed of entrepreneurship and financial intelligence early.
            </p>
            <span className="mt-5 mx-auto flex items-center justify-center gap-2" aria-hidden="true">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#c9962c]" />
              <span className="w-2 h-2 rotate-45 bg-[#c9962c]" />
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#c9962c]" />
            </span>
          </Reveal>

          {/* J A I H O */}
          <ul className="mt-12 grid grid-cols-2 sm:grid-cols-5 gap-x-4 gap-y-10">
            {LETTERS.map((l, i) => (
              <Reveal as="li" key={l.letter} delay={i * 0.08} className={`group relative rounded-2xl p-[1.5px] shadow-[0_20px_36px_-24px_rgba(120,80,0,0.7)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_0_26px_rgba(240,191,60,0.4),0_26px_44px_-24px_rgba(120,80,0,0.75)] ${GOLD_BORDER} ${i === 4 ? "col-span-2 sm:col-span-1" : ""}`}>
                <div className={`relative h-full overflow-hidden rounded-[calc(1rem-1.5px)] px-4 pt-10 pb-5 text-center ${IVORY}`}>
                  <span className="pointer-events-none absolute -right-2 -bottom-6 text-[96px] font-bold leading-none text-[#c9962c]/[0.12] select-none" style={SERIF} aria-hidden="true">{l.letter}</span>
                  <span className="relative block font-bold text-4xl leading-none text-[#98141a]" style={SERIF}>{l.letter}</span>
                  <span className="relative mt-2 block font-bold text-base sm:text-lg text-[#14183a]" style={SERIF}>{l.word}</span>
                </div>
                <span className="absolute z-10 -top-6 left-1/2 -translate-x-1/2 transition-transform duration-700 group-hover:rotate-[360deg]">
                  <Medal icon={l.icon} className="w-12 h-12 ring-4 ring-white rounded-full" iconSize={22} />
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* In school and in college */}
      <section className="relative overflow-hidden py-12 sm:py-16 text-white bg-[radial-gradient(ellipse_at_top,#2a3270_0%,#14183a_60%,#0e1130_100%)]">
        {[8, 24, 42, 60, 78, 92].map((x, i) => (
          <span key={x} className="cta-spark pointer-events-none absolute bottom-0 rounded-full bg-[#f2cf63] shadow-[0_0_8px_2px_rgba(242,207,99,0.5)]" style={{ left: `${x}%`, width: 3, height: 3, animationDelay: `${-i * 1.5}s`, animationDuration: `${8 + (i % 3)}s` }} aria-hidden="true" />
        ))}
        <div className="relative site-container grid md:grid-cols-2 gap-6 lg:gap-8">
          {STAGES.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.12} className="group rounded-3xl p-[1.5px] bg-[linear-gradient(150deg,#f0cf7a_0%,#8f6c22_45%,#e3b64a_100%)] shadow-[0_24px_44px_-22px_rgba(0,0,0,0.8)] transition-transform duration-300 hover:-translate-y-1.5">
              <div className="relative h-full overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-[linear-gradient(160deg,#242e6b_0%,#161e50_55%,#111840_100%)] p-6 sm:p-8">
                <span className="pointer-events-none absolute -top-16 -left-10 w-3/4 h-40 rotate-[-18deg] bg-gradient-to-b from-white/[0.09] to-transparent" aria-hidden="true" />
                <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent" style={{ animationDelay: `${i * 1.5}s` }} aria-hidden="true" />
                <div className="relative flex items-center gap-4">
                  <Medal icon={s.icon} className="w-14 h-14 shrink-0" iconSize={25} />
                  <div>
                    <span className="block text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.2em] text-[#f0cf7a]">{s.tag}</span>
                    <h2 className="font-bold text-2xl sm:text-3xl leading-tight" style={SERIF}>{s.title}</h2>
                  </div>
                </div>
                <p className="relative mt-5 text-sm sm:text-base text-white/85">{s.text}</p>
                <ul className="relative mt-4 space-y-3">
                  {s.points.map((p) => (
                    <li key={p.label} className="flex items-center gap-3 rounded-full border border-[#e3b64a]/40 bg-white/[0.06] py-1.5 pl-1.5 pr-4 text-sm sm:text-base font-semibold transition-colors hover:bg-white/[0.12] hover:border-[#f0cf7a]">
                      <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[linear-gradient(135deg,#fff0a8_0%,#e8b531_45%,#a86a05_100%)] text-[#14183a] shrink-0">
                        <p.icon size={15} aria-hidden="true" />
                      </span>
                      {p.label}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <QuickAnswers faqs={JAIHO_FAQS} title="JAIHO: Quick Answers" maroon />
      <InitiativesClosing other={{ title: "ICON Academy", text: "Where Every Intelligence Finds Its Stage", href: "/academics/academic-initiatives/icon-academy", logo: iconAcademyLogo }} />
    </main>
  );
}
