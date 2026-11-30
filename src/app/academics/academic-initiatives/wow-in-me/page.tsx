import Image from "@/components/ui/SmartImage";
import PageSchema from "@/components/seo/PageSchema";
import { pageMeta } from "@/lib/seo";
import AboutHero from "@/components/about/AboutHero";
import { pageSerif } from "@/components/about/PageHero";
import { CreamSection } from "@/components/beyond-academics/PremiumKit";
import { StageArt } from "@/components/beyond-academics/StageArt";
import { PAGE_BANNERS } from "@/data/pageBanners";
import WowOverview from "@/components/academic-initiatives/wow-in-me/WowOverview";
import WowColorBooks from "@/components/academic-initiatives/wow-in-me/WowColorBooks";
import WowMethodology from "@/components/academic-initiatives/wow-in-me/WowMethodology";
import GroupNavBand from "@/components/ui/GroupNavBand";
import GroupMoreBand from "@/components/ui/GroupMoreBand";
import { INITIATIVES_GROUP, INITIATIVES_GROUP_ICON, INITIATIVE_ICONS } from "@/data/initiatives";
import PageFaqs from "@/components/seo/PageFaqs";
import { assetImg } from "@/data/assetImages";

const wowInMeLogo = assetImg("assosiates-logo/WOW-Schooling.webp");

const PATH = "/academics/academic-initiatives/wow-in-me";
const DESCRIPTION = "WOW in Me is ACHARIYA's signature life-skills curriculum for students from Grades 1 to 12.";

export const metadata = pageMeta({ title: "WOW in Me | Life Skills Curriculum | ACHARIYA", description: DESCRIPTION, path: PATH });

export default function WowInMePage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <PageSchema title="WOW in Me – Life Skills Curriculum" description={DESCRIPTION} path={PATH} crumbs={[{ name: "Academics", path: "/academics" }, { name: "Academic Initiatives", path: "/academics/academic-initiatives" }, { name: "WOW in Me", path: PATH }]} about={["Life skills education"]} />
      <AboutHero {...PAGE_BANNERS[PATH]} label="Academic Initiatives" title="WOW in Me" subtitle="Life Skills Curriculum" trail={[{ label: "Academics", href: "/academics" }]} current="WOW in Me" />
      <GroupNavBand group={INITIATIVES_GROUP} page={INITIATIVES_GROUP.pages.find((p) => p.slug === "wow-in-me")!} icons={INITIATIVE_ICONS} groupIcon={INITIATIVES_GROUP_ICON} />
      <CreamSection flow id="wow-in-me" className="pt-10 pb-8 lg:pt-16 lg:pb-12" bottom={false}>
        <div className="relative flex justify-center pb-2">
          <span className="aw-float rounded-2xl bg-white px-6 py-3 ring-2 ring-[#e8b531] shadow-[0_16px_30px_-16px_rgba(120,80,0,0.8)]">
            <Image src={wowInMeLogo} alt="WOW in Me logo" className="h-14 sm:h-16 w-auto object-contain" />
          </span>
        </div>
        <StageArt tone="medal" kind="star" className="aw-float left-[3%] top-[30%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="brain" className="sg-bob left-[3%] top-[70%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="bulb" className="au-glow right-[3%] top-[30%] w-16 h-16" delay="-1.4s" />
        <StageArt tone="medal" kind="lotus" className="sg-bob right-[3%] top-[70%] w-16 h-16" delay="-1.4s" />
        <WowOverview />
      </CreamSection>
      <CreamSection flow id="wow-books" className="pt-8 pb-8 lg:pt-12 lg:pb-12" bottom={false}>
        <StageArt tone="medal" kind="book" className="sg-bob left-[3%] top-[24%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="pencil" className="sg-swing left-[3%] top-[70%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="cap" className="aw-float right-[3%] top-[24%] w-16 h-16" delay="-1.4s" />
        <StageArt tone="medal" kind="star" className="aw-float right-[3%] top-[70%] w-16 h-16" delay="-1.4s" />
        <WowColorBooks />
      </CreamSection>
      <CreamSection flow id="wow-method" className="pt-8 pb-8 lg:pt-12 lg:pb-12" bottom={false}>
        <StageArt tone="medal" kind="checklist" className="sg-bob left-[3%] top-[24%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="gear" className="ce-spin left-[3%] top-[70%] w-16 h-16" delay="0s" />
        <StageArt tone="medal" kind="puzzle" className="ce-spin right-[3%] top-[24%] w-16 h-16" delay="-1.4s" />
        <StageArt tone="medal" kind="thought" className="au-note right-[3%] top-[70%] w-16 h-16" delay="-1.4s" />
        <WowMethodology />
      </CreamSection>
      <PageFaqs path={PATH} />
      <GroupMoreBand group={INITIATIVES_GROUP} page={INITIATIVES_GROUP.pages.find((p) => p.slug === "wow-in-me")!} icons={INITIATIVE_ICONS} />
    </main>
  );
}
