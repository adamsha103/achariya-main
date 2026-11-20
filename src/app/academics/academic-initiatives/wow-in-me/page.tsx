import Image from "next/image";
import PageSchema from "@/components/seo/PageSchema";
import { pageMeta } from "@/lib/seo";
import AboutHero from "@/components/about/AboutHero";
import { pageSerif } from "@/components/about/PageHero";
import { CreamSection } from "@/components/beyond-academics/PremiumKit";
import { StageArt } from "@/components/beyond-academics/StageArt";
import { PAGE_BANNERS } from "@/data/pageBanners";
import wowInMeLogo from "@/assets/images/assosiates-logo/WOW-Schooling.webp";
import WowOverview from "@/components/academic-initiatives/wow-in-me/WowOverview";
import WowColorBooks from "@/components/academic-initiatives/wow-in-me/WowColorBooks";
import WowMethodology from "@/components/academic-initiatives/wow-in-me/WowMethodology";
import GroupNavBand from "@/components/ui/GroupNavBand";
import GroupMoreBand from "@/components/ui/GroupMoreBand";
import { INITIATIVES_GROUP, INITIATIVES_GROUP_ICON, INITIATIVE_ICONS } from "@/data/initiatives";

const PATH = "/academics/academic-initiatives/wow-in-me";
const DESCRIPTION = "WOW in Me is ACHARIYA's signature life-skills curriculum for students from Grades 1 to 12.";

export const metadata = pageMeta({ title: "WOW in Me | Life Skills Curriculum | ACHARIYA", description: DESCRIPTION, path: PATH });

export default function WowInMePage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <PageSchema title="WOW in Me – Life Skills Curriculum" description={DESCRIPTION} path={PATH} crumbs={[{ name: "Academics", path: "/academics" }, { name: "Academic Initiatives", path: "/academics/academic-initiatives" }, { name: "WOW in Me", path: PATH }]} about={["Life skills education"]} />
      <AboutHero {...PAGE_BANNERS[PATH]} label="Academic Initiatives" title="WOW in Me" subtitle="Life Skills Curriculum" trail={[{ label: "Academics", href: "/academics" }]} current="WOW in Me" />
      <GroupNavBand group={INITIATIVES_GROUP} page={INITIATIVES_GROUP.pages.find((p) => p.slug === "wow-in-me")!} icons={INITIATIVE_ICONS} groupIcon={INITIATIVES_GROUP_ICON} />
      <CreamSection id="wow-in-me" className="pt-14 pb-10 sm:pt-16 sm:pb-12" bottom={false}>
        <div className="relative flex justify-center pb-2">
          <span className="aw-float rounded-2xl bg-white px-6 py-3 ring-2 ring-[#e8b531] shadow-[0_16px_30px_-16px_rgba(120,80,0,0.8)]">
            <Image src={wowInMeLogo} alt="WOW in Me logo" className="h-14 sm:h-16 w-auto object-contain" />
          </span>
        </div>
        <StageArt kind="star" className="aw-float left-[3%] top-[30%] w-16 h-16" delay="0s" />
        <StageArt kind="brain" className="sg-bob left-[3%] top-[70%] w-16 h-16" delay="0s" />
        <StageArt kind="bulb" className="au-glow right-[3%] top-[30%] w-16 h-16" delay="-1.4s" />
        <StageArt kind="lotus" className="sg-bob right-[3%] top-[70%] w-16 h-16" delay="-1.4s" />
        <WowOverview />
      </CreamSection>
      <CreamSection id="wow-books" className="pt-10 pb-10 sm:pt-12 sm:pb-12" bottom={false}>
        <StageArt kind="book" className="sg-bob left-[3%] top-[24%] w-16 h-16" delay="0s" />
        <StageArt kind="pencil" className="sg-swing left-[3%] top-[70%] w-16 h-16" delay="0s" />
        <StageArt kind="cap" className="aw-float right-[3%] top-[24%] w-16 h-16" delay="-1.4s" />
        <StageArt kind="star" className="aw-float right-[3%] top-[70%] w-16 h-16" delay="-1.4s" />
        <WowColorBooks />
      </CreamSection>
      <CreamSection id="wow-method" className="pt-10 pb-10 sm:pt-12 sm:pb-12" bottom={false}>
        <StageArt kind="checklist" className="sg-bob left-[3%] top-[24%] w-16 h-16" delay="0s" />
        <StageArt kind="gear" className="ce-spin left-[3%] top-[70%] w-16 h-16" delay="0s" />
        <StageArt kind="puzzle" className="ce-spin right-[3%] top-[24%] w-16 h-16" delay="-1.4s" />
        <StageArt kind="thought" className="au-note right-[3%] top-[70%] w-16 h-16" delay="-1.4s" />
        <WowMethodology />
      </CreamSection>
      <GroupMoreBand group={INITIATIVES_GROUP} page={INITIATIVES_GROUP.pages.find((p) => p.slug === "wow-in-me")!} icons={INITIATIVE_ICONS} />
    </main>
  );
}
