import { pageSerif } from "@/components/about/PageHero";
import BrandBand from "@/components/ui/BrandBand";
import { CurriculumCTA, CurriculumIntro } from "@/components/academics/curriculum/CurriculumSections";
import JsonLd from "@/components/seo/JsonLd";
import QuickAnswers from "@/components/seo/QuickAnswers";
import PremiumHero from "@/components/ui/PremiumHero";
import { SubPageCards } from "@/components/ui/SubPageShell";
import { CURRICULUM_GROUP } from "@/data/subPages";
import { CURRICULUM_FAQS } from "@/data/pageFaqs";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

const PATH = "/academics/curriculum";

export const metadata = pageMeta({
  title: "Curriculum | CBSE, ICSE, 5 H and Sports at Achariya",
  description:
    "Explore the Achariya curriculum: the 5 H model, Montessori, CBSE Primary to Higher Secondary, the ICSE / ISC campus, 17 sports, music, arts and clubs.",
  path: PATH,
});

export default function CurriculumPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Academics", path: "/academics" }, { name: "Curriculum", path: PATH }])} />
      <PremiumHero title="Academic Curriculum" subtitle="Nurturing Excellence Across All Stages" />
      <BrandBand />
      <CurriculumIntro />
      <SubPageCards group={CURRICULUM_GROUP} />
      <QuickAnswers faqs={CURRICULUM_FAQS} title="Curriculum: Quick Answers" maroon />
      <CurriculumCTA />
    </main>
  );
}
