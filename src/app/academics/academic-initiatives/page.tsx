import CardReveal from "@/components/ui/CardReveal";
import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AboutHero from "@/components/about/AboutHero";
import { GOLD_BORDER, IVORY } from "@/components/home/PremiumParts";
import { CreamSection, KitHeading, QuoteFaq, RedMedal } from "@/components/beyond-academics/PremiumKit";
import { ICON_ACADEMY_FAQS, JAIHO_FAQS } from "@/data/pageFaqs";
import { subHref } from "@/data/subPages";
import { pageSerif } from "@/components/about/PageHero";
import GroupCardsBand from "@/components/beyond-academics/GroupCardsBand";
import { StageArt } from "@/components/beyond-academics/StageArt";
import EnrolCTA from "@/components/awards/EnrolCTA";
import JsonLd from "@/components/seo/JsonLd";
import { INITIATIVES_GROUP, INITIATIVE_ICONS } from "@/data/initiatives";
import { breadcrumbSchema, pageMeta, webPageSchema } from "@/lib/seo";
import { assetImg } from "@/data/assetImages";

const iconLogo = assetImg("assosiates-logo/ICON-ACADEMY-Banner-png.webp");
const jaihoLogo = assetImg("assosiates-logo/JAIHO.webp");
const miwayLogo = assetImg("assosiates-logo/Miway.webp");
const wowLogo = assetImg("assosiates-logo/WOW-Schooling.webp");

const PATH = "/academics/academic-initiatives";

export const metadata = pageMeta({
  title: "Academic Initiatives | ICON Academy, JAIHO, MIWAY, WOW in Me | ACHARIYA",
  description: "ACHARIYA's academic initiatives: ICON Academy for multiple intelligences, JAIHO for entrepreneurship, MIWAY ed-tech and the WOW in Me life-skills curriculum.",
  path: PATH,
});

const LOGOS = { "icon-academy": iconLogo, jaiho: jaihoLogo, miway: miwayLogo, "wow-in-me": wowLogo };

export default function AcademicInitiativesPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Academics", path: "/academics" }, { name: "Academic Initiatives", path: PATH }])} />
      <JsonLd data={webPageSchema({ title: String(metadata.title), description: String(metadata.description), path: String(metadata.alternates?.canonical), type: "CollectionPage" })} />
      <AboutHero photo="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032014/hero-academic-initiatives_wirgw9.webp" photoPosition="object-[70%_45%]" label="Academics" title="Academic Initiatives" subtitle="Change-makers, Choice-makers and Chance-makers" trail={[{ label: "Academics", href: "/academics" }]} current="Academic Initiatives" />
      {/* The four initiatives with their logos */}
      <CreamSection flow id="initiatives-intro">
        <StageArt tone="medal" kind="cap" className="aw-float left-[3%] top-[30%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="book" className="sg-bob left-[4%] top-[68%] w-14 h-14" delay="-1.2s" />
        <StageArt tone="medal" kind="bulb" className="au-glow right-[3%] top-[30%] w-16 h-16" delay="-0.6s" />
        <StageArt tone="medal" kind="star" className="aw-float right-[4%] top-[68%] w-14 h-14" delay="-1.8s" />
        <div className="site-container">
          <KitHeading>
            Academic <em className="text-[#98141a]" style={{ fontFamily: "var(--font-founder), serif" }}>Initiatives</em>
          </KitHeading>
          <ul className="mt-10 lg:mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-14 max-w-[76rem] mx-auto">
            {INITIATIVES_GROUP.pages.map((p, i) => (
              <CardReveal as="li" key={p.slug} delay={i * 0.14}>
                <Link href={subHref(INITIATIVES_GROUP, p)} className={`group relative block h-full rounded-2xl p-[1.5px] shadow-[0_22px_40px_-24px_rgba(120,80,0,0.7)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_0_26px_rgba(240,191,60,0.4)] ${GOLD_BORDER}`}>
                  <span className={`relative flex h-full flex-col items-center overflow-hidden rounded-[calc(1rem-1.5px)] px-5 pt-11 pb-10 text-center ${IVORY}`}>
                    {/* Light sweeping across the card */}
                    <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent" style={{ animationDelay: `${i * 1.2}s` }} aria-hidden="true" />
                    <span className="flex h-16 items-center"><Image src={LOGOS[p.slug as keyof typeof LOGOS]} alt={`${p.label} logo`} className="max-h-16 w-auto object-contain transition-transform duration-500 group-hover:scale-105" /></span>
                    <span className="mt-3 font-bold text-xl text-[#14183a]" style={{ fontFamily: "var(--font-founder), serif" }}>{p.label}</span>
                    <span className="mt-2 block h-[3px] w-10 rounded-full bg-gradient-to-r from-[#f2cf63] to-[#c9962c] transition-all duration-500 group-hover:w-16" aria-hidden="true" />
                    <span className="mt-3 flex-1 text-sm leading-relaxed text-slate-700">{p.text}</span>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#98141a]">Explore <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
                    <svg viewBox="0 0 300 60" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-6" aria-hidden="true">
                      <path d="M0 52C100 50 200 34 300 6V60H0Z" fill="#e8b531" fillOpacity="0.8" />
                      <path d="M60 60C150 54 230 40 300 22V60Z" fill="#98141a" />
                    </svg>
                  </span>
                  <span className="absolute z-10 -top-7 left-1/2 -translate-x-1/2"><RedMedal icon={INITIATIVE_ICONS[p.slug as keyof typeof INITIATIVE_ICONS]} spin /></span>
                </Link>
              </CardReveal>
            ))}
          </ul>
        </div>
      </CreamSection>
      <GroupCardsBand
        id="initiatives"
        group={INITIATIVES_GROUP}
        icons={INITIATIVE_ICONS}
        title={<>Our Academic <span className="bg-[linear-gradient(180deg,#ffe28a_0%,#f0bf3c_60%,#d99a1c_100%)] bg-clip-text text-transparent">Initiatives</span></>}
        art={
          <>
            <StageArt tone="medal" kind="star" className="aw-float left-[3%] top-[16%] w-16 h-16" delay="0s" />
            <StageArt tone="medal" kind="bulb" className="au-glow left-[5%] top-[60%] w-16 h-16" delay="-1s" />
            <StageArt tone="medal" kind="robot" className="sg-bob right-[4%] top-[16%] w-16 h-16" delay="-0.6s" />
            <StageArt tone="medal" kind="lotus" className="sg-bob right-[3%] top-[60%] w-16 h-16" delay="-1.8s" />
            <StageArt tone="medal" kind="brain" className="aw-float left-[16%] top-[34%] w-14 h-14" delay="-0.9s" />
            <StageArt tone="medal" kind="cap" className="sg-bob left-[13%] top-[82%] w-16 h-16" delay="-2.2s" />
            <StageArt tone="medal" kind="compass" className="ce-spin left-[4%] top-[86%] w-12 h-12" delay="0s" />
            <StageArt tone="medal" kind="laptop" className="aw-float right-[15%] top-[34%] w-14 h-14" delay="-1.3s" />
            <StageArt tone="medal" kind="book" className="sg-bob right-[13%] top-[82%] w-14 h-14" delay="-0.4s" />
            <StageArt tone="medal" kind="star" className="aw-float right-[4%] top-[86%] w-12 h-12" delay="-2.6s" />
          </>
        }
      />
      <QuoteFaq
        id="initiatives"
        quote={<>Together, ICON Academy and JAIHO raise Change-makers, Choice-makers and Chance-makers –<br className="hidden sm:block" /> students who do not wait for opportunities, but <span className="font-bold text-[#fad000]">create them.</span></>}
        faqs={[...ICON_ACADEMY_FAQS, ...JAIHO_FAQS]}
        title="Academic Initiatives"
        icons={["search", "award", "chart"]}
        leftArt="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014564/art-globe-books_bfoldm.webp"
      />
      <EnrolCTA />
    </main>
  );
}
