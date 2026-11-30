import { pageSerif } from "@/components/about/PageHero";
import { CurriculumCTA } from "@/components/academics/curriculum/CurriculumSections";
import SectionHeading from "@/components/academics/curriculum/SectionHeading";
import JsonLd from "@/components/seo/JsonLd";
import { CreamSection, QuoteFaq } from "@/components/beyond-academics/PremiumKit";
import GroupCardsBand from "@/components/beyond-academics/GroupCardsBand";
import { StageArt } from "@/components/beyond-academics/StageArt";
import { INFLUENTIAL_ICONS } from "@/data/groupIcons";
import PremiumHero from "@/components/ui/PremiumHero";
import { INFLUENTIAL_FAQS } from "@/data/pageFaqs";
import { INFLUENTIAL_GROUP as GROUP } from "@/data/subPages";
import { breadcrumbSchema, pageMeta, webPageSchema } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Influential Factors | Strategies & Results | ACHARIYA",
  description: "To build proactive support and accelerate constant progression: ACHARIYA's empowering and enriching strategies, impact creation and results.",
  path: GROUP.href,
});

export default function InfluentialFactorsPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Academics", path: "/academics" }, { name: GROUP.label, path: GROUP.href }])} />
      <JsonLd data={webPageSchema({ title: String(metadata.title), description: String(metadata.description), path: String(metadata.alternates?.canonical), type: "CollectionPage" })} />
      <PremiumHero title="Influential Factors" subtitle="Proactive Support, Constant Progression" />
      <CreamSection flow id="inf-intro" className="pt-10 pb-10 lg:pt-16 lg:pb-20">
        <div className="site-container">
          <SectionHeading label="Influential Factors" intro="To build proactive support and accelerate constant progression.">
            Strategies That <span className="text-[#98141a]">Create Impact</span>
          </SectionHeading>
        </div>
      </CreamSection>
      <GroupCardsBand
        id="inf-pages"
        group={GROUP}
        icons={INFLUENTIAL_ICONS}
        title={<>Explore <span className="bg-[linear-gradient(180deg,#ffe28a_0%,#f0bf3c_60%,#d99a1c_100%)] bg-clip-text text-transparent">Influential Factors</span></>}
        art={
          <>
            <StageArt tone="medal" kind="trophy" className="aw-float left-[3%] top-[14%] w-16 h-16" delay="0s" />
            <StageArt tone="medal" kind="book" className="sg-bob left-[5%] top-[50%] w-16 h-16" delay="-1.2s" />
            <StageArt tone="medal" kind="star" className="aw-float left-[3%] top-[80%] w-14 h-14" delay="-2s" />
            <StageArt tone="medal" kind="badge" className="aw-float right-[4%] top-[14%] w-16 h-16" delay="-0.6s" />
            <StageArt tone="medal" kind="checklist" className="sg-bob right-[3%] top-[50%] w-16 h-16" delay="-1.8s" />
            <StageArt tone="medal" kind="shield" className="aw-float right-[5%] top-[80%] w-14 h-14" delay="-2.4s" />
          </>
        }
      />
      <QuoteFaq id="influential" faqs={INFLUENTIAL_FAQS} title="Influential Factors" icons={["search", "award", "chart"]} leftArt="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014564/art-globe-books_bfoldm.webp" />
      <CurriculumCTA />
    </main>
  );
}
