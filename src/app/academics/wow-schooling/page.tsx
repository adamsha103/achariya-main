import { pageSerif } from "@/components/about/PageHero";
import { CurriculumCTA } from "@/components/academics/curriculum/CurriculumSections";
import { EnergyToExpression, LifeBlueprint, ThreeCPractices, ThreeDEducation, WowIntro, WowJourney } from "@/components/academics/WowSchooling";
import JsonLd from "@/components/seo/JsonLd";
import QuickAnswers from "@/components/seo/QuickAnswers";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";
import BrandBand from "@/components/ui/BrandBand";
import { WOW_FAQS } from "@/data/pageFaqs";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

const PATH = "/academics/wow-schooling";

export const metadata = pageMeta({
  title: "WOW Schooling | 3C, 3D, Life Blueprint | Achariya",
  description: "See how WOW Schooling at Achariya works: 3C Practices, 3D Education, the ICAN to ICON Life Blueprint, Energy to Expression and the journey from KG to Grade 12.",
  path: PATH,
});

export default function WowSchoolingPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Academics", path: "/academics" }, { name: "WOW Schooling", path: PATH }])} />
      <BannerAndBreadCrumb title="WOW Schooling" />
      <BrandBand />
      <WowIntro />
      <ThreeCPractices />
      <ThreeDEducation />
      <LifeBlueprint />
      <EnergyToExpression />
      <WowJourney />
      <QuickAnswers faqs={WOW_FAQS} title="WOW Schooling: Quick Answers" />
      <CurriculumCTA />
    </main>
  );
}
