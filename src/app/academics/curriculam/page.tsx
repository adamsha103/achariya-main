import { pageSerif } from "@/components/about/PageHero";
import { ArtsAndClubs, CurriculumCTA, CurriculumIntro, IcseCampus, MultiSport, PhysicalEducation } from "@/components/academics/curriculum/CurriculumSections";
import FiveHCurriculum from "@/components/academics/curriculum/FiveHCurriculum";
import StageTabs from "@/components/academics/curriculum/StageTabs";
import JsonLd from "@/components/seo/JsonLd";
import QuickAnswers from "@/components/seo/QuickAnswers";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";
import { CURRICULUM_FAQS } from "@/data/pageFaqs";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

const PATH = "/academics/curriculam";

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
      <BannerAndBreadCrumb title="Academic Curriculum" />
      <CurriculumIntro />
      <FiveHCurriculum />
      <StageTabs />
      <IcseCampus />
      <PhysicalEducation />
      <MultiSport />
      <ArtsAndClubs />
      <QuickAnswers faqs={CURRICULUM_FAQS} title="Curriculum: Quick Answers" />
      <CurriculumCTA />
    </main>
  );
}
