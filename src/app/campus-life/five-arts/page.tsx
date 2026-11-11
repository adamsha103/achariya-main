import { pageSerif } from "@/components/about/PageHero";
import FiveArtsDetail, { ArtBenefits, FiveArtsCTA, FiveArtsScene, TopFiveArts } from "@/components/beyond-academics/FiveArtsDetail";
import JsonLd from "@/components/seo/JsonLd";
import QuickAnswers from "@/components/seo/QuickAnswers";
import PremiumHero from "@/components/ui/PremiumHero";
import BrandBand from "@/components/ui/BrandBand";
import { FIVE_ARTS_FAQS } from "@/data/pageFaqs";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

const PATH = "/campus-life/five-arts";

export const metadata = pageMeta({
  title: "Top 5 Arts Curriculum | ACHARIYA World Class Education",
  description: "Meditation, Mallakhamb, Yoga, Silambam and Chess are mandatory for each Achariyan, from Pre-primary to Higher Secondary, to balance body, mind and spirit.",
  path: PATH,
});

export default function FiveArtsPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Campus Life", path: "/campus-life" }, { name: "5 Arts Curriculum", path: PATH }])} />
      <PremiumHero title="5 Arts Curriculum" subtitle="A Holistic Path to Body, Mind and Spirit" />
      <BrandBand />
      <TopFiveArts />
      <FiveArtsDetail />
      <FiveArtsScene />
      <ArtBenefits />
      <QuickAnswers faqs={FIVE_ARTS_FAQS} title="5 Arts: Quick Answers" maroon />
      <FiveArtsCTA />
    </main>
  );
}
