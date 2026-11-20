import Image from "next/image";
import PageSchema from "@/components/seo/PageSchema";
import { pageMeta } from "@/lib/seo";
import AboutHero from "@/components/about/AboutHero";
import { pageSerif } from "@/components/about/PageHero";
import { CreamSection } from "@/components/beyond-academics/PremiumKit";
import { StageArt } from "@/components/beyond-academics/StageArt";
import { PAGE_BANNERS } from "@/data/pageBanners";
import miwayLogo from "@/assets/images/assosiates-logo/Miway.webp";
import Link from "next/link";
import redBg from "@/assets/images/bg/New-banner-BG.webp";
import { bgImage } from "@/lib/bgImage";
import ctaImage from "@/assets/images/cbse-achievers/dummy-student.webp";
import OurPhilosophy from "@/components/academic-initiatives/miway/OurPhilosophy";
import EightPillars from "@/components/academic-initiatives/miway/EightPillars";
import ParentChoose from "@/components/academic-initiatives/miway/ParentChoose";
import TenDimensions from "@/components/academic-initiatives/miway/TenDimensions";
import OurEnvironment from "@/components/academic-initiatives/miway/OurEnvironment";
import Testimonials from "@/components/academic-initiatives/miway/Testimonials";
import GroupNavBand from "@/components/ui/GroupNavBand";
import GroupMoreBand from "@/components/ui/GroupMoreBand";
import { INITIATIVES_GROUP, INITIATIVES_GROUP_ICON, INITIATIVE_ICONS } from "@/data/initiatives";

const PATH = "/academics/academic-initiatives/miway";
const DESCRIPTION = "MIWAY is ACHARIYA's own ed-tech division, creating video lessons, audio-visual resources and music-based memory aids for the neuroscience-backed MIWAY curriculum.";

export const metadata = pageMeta({ title: "MIWAY | ACHARIYA's Own Ed-Tech Division", description: DESCRIPTION, path: PATH });

export default function MiwayPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <PageSchema title="MIWAY – ACHARIYA's Own Ed-Tech Division" description={DESCRIPTION} path={PATH} crumbs={[{ name: "Academics", path: "/academics" }, { name: "Academic Initiatives", path: "/academics/academic-initiatives" }, { name: "MIWAY", path: PATH }]} about={["Educational technology", "MIWAY curriculum"]} />
      <AboutHero {...PAGE_BANNERS[PATH]} label="Academic Initiatives" title="MIWAY" subtitle="ACHARIYA's Own Ed-Tech Division" trail={[{ label: "Academics", href: "/academics" }]} current="MIWAY" />
      <GroupNavBand group={INITIATIVES_GROUP} page={INITIATIVES_GROUP.pages.find((p) => p.slug === "miway")!} icons={INITIATIVE_ICONS} groupIcon={INITIATIVES_GROUP_ICON} />
      <CreamSection id="miway" className="pt-14 pb-10 sm:pt-16 sm:pb-12" bottom={false}>
        <div className="relative flex justify-center pb-2">
          <span className="aw-float rounded-2xl bg-white px-6 py-3 ring-2 ring-[#e8b531] shadow-[0_16px_30px_-16px_rgba(120,80,0,0.8)]">
            <Image src={miwayLogo} alt="MIWAY logo" className="h-14 sm:h-16 w-auto object-contain" />
          </span>
        </div>
        <StageArt kind="laptop" className="aw-float left-[3%] top-[30%] w-16 h-16" delay="0s" />
        <StageArt kind="chip" className="ce-spin left-[3%] top-[70%] w-16 h-16" delay="0s" />
        <StageArt kind="robot" className="sg-bob right-[3%] top-[30%] w-16 h-16" delay="-1.4s" />
        <StageArt kind="bulb" className="au-glow right-[3%] top-[70%] w-16 h-16" delay="-1.4s" />
        <OurPhilosophy />
      </CreamSection>
      <CreamSection id="miway-pillars" className="pt-10 pb-10 sm:pt-12 sm:pb-12" bottom={false}>
        <StageArt kind="book" className="sg-bob left-[3%] top-[24%] w-16 h-16" delay="0s" />
        <StageArt kind="star" className="aw-float left-[3%] top-[70%] w-16 h-16" delay="0s" />
        <StageArt kind="cap" className="aw-float right-[3%] top-[24%] w-16 h-16" delay="-1.4s" />
        <StageArt kind="brain" className="sg-bob right-[3%] top-[70%] w-16 h-16" delay="-1.4s" />
        <EightPillars />
      </CreamSection>
      <CreamSection id="miway-choose" className="pt-10 pb-10 sm:pt-12 sm:pb-12" bottom={false}>
        <StageArt kind="shield" className="aw-float left-[3%] top-[30%] w-16 h-16" delay="0s" />
        <StageArt kind="badge" className="aw-float left-[3%] top-[70%] w-16 h-16" delay="0s" />
        <StageArt kind="checklist" className="sg-bob right-[3%] top-[30%] w-16 h-16" delay="-1.4s" />
        <StageArt kind="star" className="aw-float right-[3%] top-[70%] w-16 h-16" delay="-1.4s" />
        <ParentChoose />
      </CreamSection>
      <CreamSection id="miway-dimensions" className="pt-10 pb-10 sm:pt-12 sm:pb-12" bottom={false}>
        <StageArt kind="compass" className="ce-spin left-[3%] top-[24%] w-16 h-16" delay="0s" />
        <StageArt kind="puzzle" className="ce-spin left-[3%] top-[70%] w-16 h-16" delay="0s" />
        <StageArt kind="gear" className="ce-spin right-[3%] top-[24%] w-16 h-16" delay="-1.4s" />
        <StageArt kind="lotus" className="sg-bob right-[3%] top-[70%] w-16 h-16" delay="-1.4s" />
        <TenDimensions />
      </CreamSection>
      <CreamSection id="miway-environment" className="pt-10 pb-10 sm:pt-12 sm:pb-12" bottom={false}>
        <StageArt kind="school" className="sg-bob left-[3%] top-[30%] w-16 h-16" delay="0s" />
        <StageArt kind="tree" className="sg-swing left-[3%] top-[70%] w-16 h-16" delay="0s" />
        <StageArt kind="laptop" className="aw-float right-[3%] top-[30%] w-16 h-16" delay="-1.4s" />
        <StageArt kind="blocks" className="aw-float right-[3%] top-[70%] w-16 h-16" delay="-1.4s" />
        <OurEnvironment />
      </CreamSection>
      <CreamSection id="miway-voices" className="pt-10 pb-10 sm:pt-12 sm:pb-12" bottom={false}>
        <StageArt kind="thought" className="au-note left-[3%] top-[30%] w-16 h-16" delay="0s" />
        <StageArt kind="star" className="aw-float left-[3%] top-[70%] w-16 h-16" delay="0s" />
        <StageArt kind="notes" className="au-note right-[3%] top-[30%] w-16 h-16" delay="-1.4s" />
        <StageArt kind="masks" className="sg-bob right-[3%] top-[70%] w-16 h-16" delay="-1.4s" />
        <Testimonials />
      </CreamSection>
      {/* CTA Section */}
      <section className="pt-14 pb-10 md:pt-36 md:pb-12 container mx-auto px-6 overflow-visible">
        <div className="max-w-5xl mx-auto relative border border-white/10 rounded-3xl shadow-2xl overflow-visible">
          {/* Rounded clipped background and overlay container */}
          <div
            className="absolute inset-0 rounded-3xl overflow-hidden z-0"
            style={{
              backgroundImage: bgImage(redBg, 1600),
              backgroundPosition: "center",
              backgroundSize: "cover",
            }}
          >
            {/* Subtle red tint overlay for premium contrast */}
            <div className="absolute inset-0 bg-brand-red-dark/20 z-0" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch p-8 md:p-12 relative z-10 overflow-visible">
            {/* Left side: Content (Col span 8) */}
            <div className="md:col-span-8 space-y-5 text-left relative z-10 py-6 md:py-8">
              <h3 className="text-2xl md:text-3.5xl font-heading font-extrabold text-white leading-tight uppercase tracking-wider">
                Get to Know More About MIWAY
              </h3>
              <p className="text-sm md:text-base text-white/95 font-sans font-medium max-w-xl leading-relaxed">
                Discover how the neuroscience-backed MIWAY curriculum and intelligent tools shape young minds into innovative, well-rounded leaders.
              </p>
              <div className="pt-2">
                <Link
                  href="https://miway.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-3.5 bg-[#FCED09] hover:bg-[#e6d808] text-brand-dark font-sans font-extrabold text-xs md:text-sm uppercase tracking-widest rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
                >
                  Visit Official Website
                </Link>
              </div>
            </div>

            {/* Right side: PNG Image (Col span 4) overflowing top/bottom with circled bg layers */}
            <div className="md:col-span-4 flex justify-center md:justify-end overflow-visible relative min-h-[300px] md:min-h-0">
              {/* Concentric circled bg layers */}
              <div className="absolute top-1/2 left-1/2 md:left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] rounded-full bg-white/5 pointer-events-none z-0" />
              <div className="absolute top-1/2 left-1/2 md:left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] rounded-full bg-white/8 pointer-events-none z-0" />
              <div className="absolute top-1/2 left-1/2 md:left-1/2 -translate-x-1/2 -translate-y-1/2 w-[180px] h-[180px] rounded-full bg-white/12 pointer-events-none z-0" />

              {/* Student Image container positioned absolutely at the bottom edge */}
              <div className="md:absolute md:bottom-0 md:right-4 w-[280px] md:w-[520px] h-[380px] md:h-[450px] z-10 overflow-visible flex items-end">
                <Image
                  src={ctaImage}
                  alt="Student Image"
                  className="object-contain object-bottom w-full h-full drop-shadow-2xl"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      <GroupMoreBand group={INITIATIVES_GROUP} page={INITIATIVES_GROUP.pages.find((p) => p.slug === "miway")!} icons={INITIATIVE_ICONS} />
    </main>
  );
}
