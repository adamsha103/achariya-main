import Link from "next/link";
import { ArrowRight, BadgeCheck, Briefcase, Building2, Flame, Heart, ShieldCheck, Sprout, Users } from "lucide-react";
import AboutHero from "@/components/about/AboutHero";
import { pageSerif } from "@/components/about/PageHero";
import { GOLD_BORDER, IVORY } from "@/components/home/PremiumParts";
import { Band, CreamSection, GoldPhoto, KitHeading, QuoteFaq, RedMedal, Story } from "@/components/beyond-academics/PremiumKit";
import { StageArt } from "@/components/beyond-academics/StageArt";
import JsonLd from "@/components/seo/JsonLd";
import Reveal from "@/components/ui/Reveal";
import { breadcrumbSchema, pageMeta, webPageSchema } from "@/lib/seo";
import { CAREERS_FAQS } from "@/data/pageFaqs";

// Careers (ACHARIYA core content, "15. Careers")
// Still to come from ACHARIYA: the careers e-mail address or application form link, and the list of current openings.
// Until then the Apply button opens the Contact page.

const PATH = "/careers";

export const metadata = pageMeta({
  title: "Careers | Come as a Professional. Grow as a Transformer. | ACHARIYA",
  description:
    "ACHARIYA does not offer jobs. It offers a purpose. Careers in teaching, administration and campus services across 43 schools and 3 college streams in Puducherry and Tamil Nadu.",
  path: PATH,
});

const SERIF = { fontFamily: "var(--font-founder), serif" };
const GOLD_TEXT = "bg-[linear-gradient(180deg,#ffe28a_0%,#f0bf3c_60%,#d99a1c_100%)] bg-clip-text text-transparent";

const QUALITIES = [
  { icon: ShieldCheck, name: "Integrity" },
  { icon: Flame, name: "Energy" },
  { icon: Sprout, name: "The Hunger to Grow" },
];
const AREAS = ["Teaching", "Administration", "Campus Services"];
const CULTURE = ["Empower", "Enliven", "Enrich", "Ensure", "Enable"];

export default function CareersPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={webPageSchema({ title: "Careers – Come as a Professional. Grow as a Transformer.", description: "Careers in teaching, administration and campus services across 43 schools and 3 college streams.", path: PATH, about: ["Teaching jobs","Careers in education"] })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Careers", path: PATH }])} />
      <AboutHero label="Connect" title="Careers" subtitle="Come as a Professional. Grow as a Transformer." current="Careers" photo="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033422/banner-careers_xshaht.webp" photoPosition="object-[58%_50%]" />

      {/* Introduction */}
      <CreamSection id="careers">
        <StageArt kind="badge" className="aw-float left-[3%] top-[22%] w-14 h-14" delay="0s" />
        <StageArt kind="cap" className="sg-bob left-[4%] top-[64%] w-16 h-16" delay="-1.2s" />
        <StageArt kind="star" className="aw-float right-[3%] top-[22%] w-14 h-14" delay="-0.6s" />
        <StageArt kind="checklist" className="sg-bob right-[4%] top-[64%] w-14 h-14" delay="-1.8s" />
        <div className="site-container">
          <KitHeading eyebrow="Careers at ACHARIYA">
            Come as a Professional.<br /><em className="text-[#98141a]" style={SERIF}>Grow as a Transformer.</em>
          </KitHeading>
          <Reveal delay={0.1}>
            <p className="-mt-1 text-center text-lg sm:text-2xl italic text-[#98141a]" style={SERIF}>ACHARIYA does not offer jobs. It offers a purpose.</p>
          </Reveal>

          <div className="mt-8 lg:mt-10 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center max-w-[74rem] mx-auto">
            <Reveal from="left">
              <GoldPhoto src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796030614/asm-villianur-campus_gcx3fd.webp" alt="An ACHARIYA campus building with palm trees and a wide lawn in front" aspect="aspect-[3/2]" sizes="(min-width: 1024px) 560px, 92vw" />
            </Reveal>
            <Reveal from="right" delay={0.1}>
              <Story icon={Briefcase}>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                If you believe that <strong className="font-bold text-[#98141a]">education can change a child</strong>, and that{" "}
                <strong className="font-bold text-[#98141a]">a child can change the world</strong>, you belong at ACHARIYA.
              </p>
              <p className="mt-2.5 sm:mt-4 text-base sm:text-lg text-slate-700 leading-relaxed">
                We look for people with integrity, energy and the hunger to grow – in teaching, administration and campus services.
              </p>
              <ul className="mt-3.5 sm:mt-5 flex flex-wrap gap-2 sm:gap-2.5">
                {AREAS.map((a) => (
                  <li key={a} className="rounded-full bg-[#14183a] px-4 py-1.5 text-sm font-bold text-[#f0cf7a] ring-1 ring-[#e8b531]/60">{a}</li>
                ))}
              </ul>
              </Story>
            </Reveal>
          </div>

          {/* What we look for */}
          <ul className="mt-9 sm:mt-10 lg:mt-16 grid grid-cols-3 gap-x-2 sm:gap-x-5 gap-y-12 max-w-[64rem] mx-auto">
            {QUALITIES.map((q, i) => (
              <Reveal as="li" key={q.name} delay={i * 0.1} className={`group relative rounded-2xl p-[1.5px] shadow-[0_20px_36px_-24px_rgba(120,80,0,0.7)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_0_26px_rgba(240,191,60,0.4),0_26px_44px_-24px_rgba(120,80,0,0.75)] ${GOLD_BORDER}`}>
                <div className={`relative h-full overflow-hidden rounded-[calc(1rem-1.5px)] px-1.5 sm:px-4 pt-9 sm:pt-11 pb-3 sm:pb-6 text-center ${IVORY}`}>
                  <h3 className="relative font-bold text-sm min-[400px]:text-base sm:text-2xl leading-tight text-[#14183a]" style={SERIF}>{q.name}</h3>
                  <span className="relative mx-auto mt-2.5 block h-[3px] w-10 rounded-full bg-gradient-to-r from-[#f2cf63] to-[#c9962c] transition-all duration-500 group-hover:w-16" aria-hidden="true" />
                </div>
                <span className="absolute z-10 -top-7 left-1/2 -translate-x-1/2 max-sm:scale-[0.8]"><RedMedal icon={q.icon} spin /></span>
              </Reveal>
            ))}
          </ul>
        </div>
      </CreamSection>

      {/* What ACHARIYA gives */}
      <Band id="careers-gives">
        <StageArt kind="gear" className="ce-spin left-[3%] top-[20%] w-14 h-14" delay="0s" />
        <StageArt kind="bulb" className="au-glow left-[4%] top-[66%] w-14 h-14" delay="-1.2s" />
        <StageArt kind="trophy" className="aw-float right-[3%] top-[20%] w-14 h-14" delay="-0.6s" />
        <StageArt kind="lotus" className="sg-bob right-[4%] top-[66%] w-14 h-14" delay="-1.8s" />
        <div className="relative site-container grid md:grid-cols-3 gap-3.5 sm:gap-5 lg:gap-6 max-w-[76rem] mx-auto">
          <Reveal className="rounded-3xl p-[1.5px] bg-[linear-gradient(150deg,#fff0a8_0%,#e8b531_45%,#f0cf7a_100%)] shadow-[0_0_26px_rgba(240,191,60,0.35),0_24px_44px_-22px_rgba(0,0,0,0.8)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_0_34px_rgba(240,191,60,0.55)]">
            <div className="relative h-full overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-[linear-gradient(160deg,#242e6b_0%,#161e50_55%,#111840_100%)] p-4 sm:p-6 max-md:grid max-md:grid-cols-[auto_1fr] max-md:items-center max-md:gap-x-3.5 max-md:[&>:nth-child(n+3)]:col-span-2">
              <RedMedal icon={BadgeCheck} />
              <h3 className="md:mt-4 font-bold text-xl sm:text-2xl leading-tight" style={SERIF}>Structured <span className={GOLD_TEXT}>Training and Certification</span></h3>
              <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-white/85">Through the ACHARIYA Centre of Excellence.</p>
              <Link href="/campus-life/infrastructure/centre-of-excellence" className="mt-2.5 sm:mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#f0cf7a] hover:text-white transition-colors">
                The Centre of Excellence <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="rounded-3xl p-[1.5px] bg-[linear-gradient(150deg,#fff0a8_0%,#e8b531_45%,#f0cf7a_100%)] shadow-[0_0_26px_rgba(240,191,60,0.35),0_24px_44px_-22px_rgba(0,0,0,0.8)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_0_34px_rgba(240,191,60,0.55)]">
            <div className="relative h-full overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-[linear-gradient(160deg,#242e6b_0%,#161e50_55%,#111840_100%)] p-4 sm:p-6 max-md:grid max-md:grid-cols-[auto_1fr] max-md:items-center max-md:gap-x-3.5 max-md:[&>:nth-child(n+3)]:col-span-2">
              <RedMedal icon={Heart} />
              <h3 className="md:mt-4 font-bold text-xl sm:text-2xl leading-tight" style={SERIF}>A Culture of <span className={GOLD_TEXT}>Five E&apos;s</span></h3>
              <ul className="mt-3 sm:mt-4 flex flex-wrap gap-2">
                {CULTURE.map((c) => (
                  <li key={c} className="rounded-full border border-[#e3b64a]/50 bg-white/[0.07] px-3.5 py-1 text-sm font-semibold">{c}</li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.2} className="rounded-3xl p-[1.5px] bg-[linear-gradient(150deg,#fff0a8_0%,#e8b531_45%,#f0cf7a_100%)] shadow-[0_0_26px_rgba(240,191,60,0.35),0_24px_44px_-22px_rgba(0,0,0,0.8)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_0_34px_rgba(240,191,60,0.55)]">
            <div className="relative h-full overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-[linear-gradient(160deg,#242e6b_0%,#161e50_55%,#111840_100%)] p-4 sm:p-6 max-md:grid max-md:grid-cols-[auto_1fr] max-md:items-center max-md:gap-x-3.5 max-md:[&>:nth-child(n+3)]:col-span-2">
              <RedMedal icon={Building2} />
              <h3 className="md:mt-4 font-bold text-xl sm:text-2xl leading-tight" style={SERIF}>Room to <span className={GOLD_TEXT}>Grow</span></h3>
              <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-white/85">Growth across 43 schools and 3 college streams in Puducherry and Tamil Nadu.</p>
              <div className="mt-3 sm:mt-4 flex gap-3">
                <span className="rounded-2xl bg-white/[0.07] ring-1 ring-[#e3b64a]/50 px-4 py-2 text-center"><span className={`block font-bold text-2xl lining-nums ${GOLD_TEXT}`} style={SERIF}>43</span><span className="text-[11px] font-bold uppercase tracking-wide text-white/75">Schools</span></span>
                <span className="rounded-2xl bg-white/[0.07] ring-1 ring-[#e3b64a]/50 px-4 py-2 text-center"><span className={`block font-bold text-2xl lining-nums ${GOLD_TEXT}`} style={SERIF}>3</span><span className="text-[11px] font-bold uppercase tracking-wide text-white/75">College Streams</span></span>
              </div>
            </div>
          </Reveal>
        </div>
      </Band>

      <QuoteFaq
        id="careers"
        quote={<>Join us, and help raise<br className="hidden sm:block" /> <span className="font-bold text-[#fad000]">Change-makers, Choice-makers and Chance-makers.</span></>}
        faqs={CAREERS_FAQS}
        title="Careers"
        icons={["search", "award", "chart"]}
        leftArt="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014564/art-globe-books_bfoldm.webp"
      />
      <div className="relative pt-2 pb-14 flex justify-center bg-[#faf3e6]">
        <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(100deg,#7a0f14_0%,#98141a_55%,#b3262c_100%)] px-7 py-3.5 text-sm font-bold text-white ring-2 ring-[#e8b531] shadow-[0_0_20px_rgba(240,191,60,0.4)] transition-all hover:-translate-y-0.5">
          <Users size={16} className="text-[#f6c945]" aria-hidden="true" /> Apply to ACHARIYA <ArrowRight size={16} className="text-[#f6c945]" aria-hidden="true" />
        </Link>
      </div>
    </main>
  );
}
