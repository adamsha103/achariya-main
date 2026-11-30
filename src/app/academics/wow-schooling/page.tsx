import { pageSerif } from "@/components/about/PageHero";
import { CurriculumCTA } from "@/components/academics/curriculum/CurriculumSections";
import { WowIntro } from "@/components/academics/WowSchooling";
import JsonLd from "@/components/seo/JsonLd";
import { QuoteFaq } from "@/components/beyond-academics/PremiumKit";
import GroupCardsBand from "@/components/beyond-academics/GroupCardsBand";
import { StageArt } from "@/components/beyond-academics/StageArt";
import { WOW_ICONS } from "@/data/groupIcons";
import PremiumHero from "@/components/ui/PremiumHero";
import { WOW_GROUP } from "@/data/subPages";
import { WOW_FAQS } from "@/data/pageFaqs";
import { breadcrumbSchema, pageMeta, webPageSchema } from "@/lib/seo";

const PATH = "/academics/wow-schooling";

export const metadata = pageMeta({
  title: "WOW Schooling | 3C, 3D, Life Blueprint | ACHARIYA",
  description: "See how WOW Schooling at ACHARIYA works: 3C Practices, 3D Education, the ICAN to ICON Life Blueprint, Energy to Expression and the journey from KG to Grade 12.",
  path: PATH,
});

export default function WowSchoolingPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Academics", path: "/academics" }, { name: "WOW Schooling", path: PATH }])} />
      <JsonLd data={webPageSchema({ title: String(metadata.title), description: String(metadata.description), path: String(metadata.alternates?.canonical), type: "CollectionPage" })} />
      <PremiumHero title="WOW Schooling" subtitle="Class to World Class Education" />
      <WowIntro />
      <GroupCardsBand
        id="wow-pages"
        group={WOW_GROUP}
        icons={WOW_ICONS}
        title={<>Explore <span className="bg-[linear-gradient(180deg,#ffe28a_0%,#f0bf3c_60%,#d99a1c_100%)] bg-clip-text text-transparent">WOW Schooling</span></>}
        art={
          <>
            <StageArt tone="medal" kind="star" className="aw-float left-[3%] top-[14%] w-16 h-16" delay="0s" />
            <StageArt tone="medal" kind="brain" className="sg-bob left-[5%] top-[46%] w-16 h-16" delay="-1.2s" />
            <StageArt tone="medal" kind="compass" className="ce-spin left-[3%] top-[74%] w-16 h-16" delay="0s" />
            <StageArt tone="medal" kind="bulb" className="au-glow right-[4%] top-[14%] w-16 h-16" delay="-0.6s" />
            <StageArt tone="medal" kind="lotus" className="sg-bob right-[3%] top-[46%] w-16 h-16" delay="-1.8s" />
            <StageArt tone="medal" kind="cap" className="aw-float right-[5%] top-[74%] w-16 h-16" delay="-2.4s" />
          </>
        }
      />
      <QuoteFaq id="wow" faqs={WOW_FAQS} title="WOW Schooling" icons={["search", "award", "chart"]} leftArt="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014564/art-globe-books_bfoldm.webp" />
      <CurriculumCTA />
    </main>
  );
}
