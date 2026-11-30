import Image from "@/components/ui/SmartImage";
import PageSchema from "@/components/seo/PageSchema";
import { pageMeta } from "@/lib/seo";
import AboutHero from "@/components/about/AboutHero";
import { pageSerif } from "@/components/about/PageHero";
import { CreamSection } from "@/components/beyond-academics/PremiumKit";
import { StageArt } from "@/components/beyond-academics/StageArt";
import { PAGE_BANNERS } from "@/data/pageBanners";
import OurPhilosophy from "@/components/academic-initiatives/miway/OurPhilosophy";
import EightPillars from "@/components/academic-initiatives/miway/EightPillars";
import ParentChoose from "@/components/academic-initiatives/miway/ParentChoose";
import TenDimensions from "@/components/academic-initiatives/miway/TenDimensions";
import OurEnvironment from "@/components/academic-initiatives/miway/OurEnvironment";
import GroupNavBand from "@/components/ui/GroupNavBand";
import GroupMoreBand from "@/components/ui/GroupMoreBand";
import { INITIATIVES_GROUP, INITIATIVES_GROUP_ICON, INITIATIVE_ICONS } from "@/data/initiatives";
import PageFaqs from "@/components/seo/PageFaqs";
import { assetImg } from "@/data/assetImages";

const miwayLogo = assetImg("assosiates-logo/Miway.webp");

const PATH = "/academics/academic-initiatives/miway";
const DESCRIPTION = "MIWAY is ACHARIYA's own ed-tech division, creating video lessons, audio-visual resources and music-based memory aids for the neuroscience-backed MIWAY curriculum.";

export const metadata = pageMeta({ title: "MIWAY | ACHARIYA's Own Ed-Tech Division", description: DESCRIPTION, path: PATH });

export default function MiwayPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <PageSchema title="MIWAY – ACHARIYA's Own Ed-Tech Division" description={DESCRIPTION} path={PATH} crumbs={[{ name: "Academics", path: "/academics" }, { name: "Academic Initiatives", path: "/academics/academic-initiatives" }, { name: "MIWAY", path: PATH }]} about={["Educational technology", "MIWAY curriculum"]} />
      <AboutHero {...PAGE_BANNERS[PATH]} label="Academic Initiatives" title="MIWAY" subtitle="ACHARIYA's Own Ed-Tech Division" trail={[{ label: "Academics", href: "/academics" }]} current="MIWAY" />
      <GroupNavBand group={INITIATIVES_GROUP} page={INITIATIVES_GROUP.pages.find((p) => p.slug === "miway")!} icons={INITIATIVE_ICONS} groupIcon={INITIATIVES_GROUP_ICON} />
      <CreamSection flow id="miway" className="pt-10 pb-8 lg:pt-16 lg:pb-12" bottom={false}>
        <div className="relative flex justify-center pb-2">
          <span className="aw-float rounded-2xl bg-white px-6 py-3 ring-2 ring-[#e8b531] shadow-[0_16px_30px_-16px_rgba(120,80,0,0.8)]">
            <Image src={miwayLogo} alt="MIWAY logo" className="h-14 sm:h-16 w-auto object-contain" />
          </span>
        </div>
        <StageArt tone="medal" kind="laptop" className="aw-float left-[3%] top-[30%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="chip" className="ce-spin left-[3%] top-[70%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="robot" className="sg-bob right-[3%] top-[30%] w-16 h-16" delay="-1.4s" />
        <StageArt tone="medal" kind="bulb" className="au-glow right-[3%] top-[70%] w-16 h-16" delay="-1.4s" />
        <OurPhilosophy />
      </CreamSection>
      <CreamSection flow id="miway-pillars" className="pt-8 pb-8 lg:pt-12 lg:pb-12" bottom={false}>
        <StageArt tone="medal" kind="book" className="sg-bob left-[3%] top-[24%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="star" className="aw-float left-[3%] top-[70%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="cap" className="aw-float right-[3%] top-[24%] w-16 h-16" delay="-1.4s" />
        <StageArt tone="medal" kind="brain" className="sg-bob right-[3%] top-[70%] w-16 h-16" delay="-1.4s" />
        <EightPillars />
      </CreamSection>
      <CreamSection flow id="miway-choose" className="pt-8 pb-8 lg:pt-12 lg:pb-12" bottom={false}>
        <StageArt tone="medal" kind="shield" className="aw-float left-[3%] top-[30%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="badge" className="aw-float left-[3%] top-[70%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="checklist" className="sg-bob right-[3%] top-[30%] w-16 h-16" delay="-1.4s" />
        <StageArt tone="medal" kind="star" className="aw-float right-[3%] top-[70%] w-16 h-16" delay="-1.4s" />
        <ParentChoose />
      </CreamSection>
      <CreamSection flow id="miway-dimensions" className="pt-8 pb-8 lg:pt-12 lg:pb-12" bottom={false}>
        <StageArt tone="medal" kind="compass" className="ce-spin left-[3%] top-[24%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="puzzle" className="ce-spin left-[3%] top-[70%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="gear" className="ce-spin right-[3%] top-[24%] w-16 h-16" delay="-1.4s" />
        <StageArt tone="medal" kind="lotus" className="sg-bob right-[3%] top-[70%] w-16 h-16" delay="-1.4s" />
        <TenDimensions />
      </CreamSection>
      <CreamSection flow id="miway-environment" className="pt-8 pb-8 lg:pt-12 lg:pb-12" bottom={false}>
        <StageArt tone="medal" kind="school" className="sg-bob left-[3%] top-[30%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="tree" className="sg-swing left-[3%] top-[70%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="laptop" className="aw-float right-[3%] top-[30%] w-16 h-16" delay="-1.4s" />
        <StageArt tone="medal" kind="blocks" className="aw-float right-[3%] top-[70%] w-16 h-16" delay="-1.4s" />
        <OurEnvironment />
      </CreamSection>
      <PageFaqs path={PATH} />
      <GroupMoreBand group={INITIATIVES_GROUP} page={INITIATIVES_GROUP.pages.find((p) => p.slug === "miway")!} icons={INITIATIVE_ICONS} />
    </main>
  );
}
