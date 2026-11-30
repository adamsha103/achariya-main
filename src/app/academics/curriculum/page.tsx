import { pageSerif } from "@/components/about/PageHero";
import { CurriculumCTA, CurriculumIntro } from "@/components/academics/curriculum/CurriculumSections";
import JsonLd from "@/components/seo/JsonLd";
import { QuoteFaq } from "@/components/beyond-academics/PremiumKit";
import { StageArt } from "@/components/beyond-academics/StageArt";
import GroupCardsBand from "@/components/beyond-academics/GroupCardsBand";
import { CURRICULUM_ICONS } from "@/data/curriculumIcons";
import PremiumHero from "@/components/ui/PremiumHero";
import { CURRICULUM_GROUP } from "@/data/subPages";
import { CURRICULUM_FAQS } from "@/data/pageFaqs";
import { breadcrumbSchema, pageMeta, webPageSchema } from "@/lib/seo";

const PATH = "/academics/curriculum";

export const metadata = pageMeta({
  title: "Curriculum | ICSE, CBSE, 5 H and Sports at ACHARIYA",
  description:
    "Explore the ACHARIYA curriculum: the 5 H model, Montessori, the ICSE / ISC campus, CBSE Primary to Higher Secondary, 17 sports, music, arts and clubs.",
  path: PATH,
});

export default function CurriculumPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Academics", path: "/academics" }, { name: "Curriculum", path: PATH }])} />
      <JsonLd data={webPageSchema({ title: String(metadata.title), description: String(metadata.description), path: String(metadata.alternates?.canonical), type: "CollectionPage" })} />
      <PremiumHero title="Academic Curriculum" subtitle="Nurturing Excellence Across All Stages" />
      <CurriculumIntro />
      <GroupCardsBand
        id="cur-pages"
        group={CURRICULUM_GROUP}
        icons={CURRICULUM_ICONS}
        art={
          <>
            <StageArt tone="medal" kind="cap" className="aw-float left-[3%] top-[12%] w-20 h-20" delay="0s" />
            <StageArt tone="medal" kind="book" className="sg-bob left-[5%] top-[40%] w-16 h-16" delay="-1.2s" />
            <StageArt tone="medal" kind="pencil" className="sg-swing left-[3%] top-[68%] w-16 h-16" delay="-2s" />
            <StageArt tone="medal" kind="bulb" className="au-glow right-[4%] top-[12%] w-16 h-16" delay="0s" />
            <StageArt tone="medal" kind="notes" className="au-note right-[3%] top-[40%] w-16 h-16" delay="-1s" />
            <StageArt tone="medal" kind="abacus" className="sg-bob right-[5%] top-[68%] w-16 h-16" delay="-1.8s" />
          </>
        }
        title={<>Explore Our <span className="bg-[linear-gradient(180deg,#ffe28a_0%,#f0bf3c_60%,#d99a1c_100%)] bg-clip-text text-transparent">Curriculum</span></>}
      />
      <QuoteFaq id="curriculum" faqs={CURRICULUM_FAQS} title="Curriculum" icons={["search", "award", "chart"]} leftArt="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014564/art-globe-books_bfoldm.webp" />
      <CurriculumCTA />
    </main>
  );
}
