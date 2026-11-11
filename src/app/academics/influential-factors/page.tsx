import { pageSerif } from "@/components/about/PageHero";
import { CurriculumCTA } from "@/components/academics/curriculum/CurriculumSections";
import SectionHeading from "@/components/academics/curriculum/SectionHeading";
import JsonLd from "@/components/seo/JsonLd";
import QuickAnswers from "@/components/seo/QuickAnswers";
import PremiumHero from "@/components/ui/PremiumHero";
import BrandBand from "@/components/ui/BrandBand";
import { SubPageCards } from "@/components/ui/SubPageShell";
import { INFLUENTIAL_FAQS } from "@/data/pageFaqs";
import { INFLUENTIAL_GROUP as GROUP } from "@/data/subPages";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Influential Factors | Strategies & Results | ACHARIYA",
  description: "To build proactive support and accelerate constant progression: ACHARIYA's empowering and enriching strategies, impact creation and results.",
  path: GROUP.href,
});

export default function InfluentialFactorsPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Academics", path: "/academics" }, { name: GROUP.label, path: GROUP.href }])} />
      <PremiumHero title="Influential Factors" subtitle="Proactive Support, Constant Progression" />
      <BrandBand />
      <section className="pt-8 sm:pt-12 pb-2 bg-[radial-gradient(ellipse_at_top,#fdf8ef_0%,#f9f1e1_100%)]">
        <div className="site-container">
          <SectionHeading label="Influential Factors" intro="To build proactive support and accelerate constant progression.">
            Strategies That <span className="text-[#98141a]">Create Impact</span>
          </SectionHeading>
        </div>
      </section>
      <SubPageCards group={GROUP} />
      <QuickAnswers faqs={INFLUENTIAL_FAQS} title="Influential Factors: Quick Answers" maroon />
      <CurriculumCTA />
    </main>
  );
}
