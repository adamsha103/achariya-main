import { pageSerif } from "@/components/about/PageHero";
import FiveArtsDetail, { FiveArtsCTA, TopFiveArts } from "@/components/beyond-academics/FiveArtsDetail";
import JsonLd from "@/components/seo/JsonLd";
import QuickAnswers from "@/components/seo/QuickAnswers";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";
import BrandBand from "@/components/ui/BrandBand";
import { FIVE_ARTS_FAQS } from "@/data/pageFaqs";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

const PATH = "/beyond-academics/five-arts";

export const metadata = pageMeta({
  title: "Top 5 Arts Curriculum | Achariya World Class Education",
  description: "Meditation, Yoga, Malkhamb, Silambam and Chess are mandatory for each Achariyan, from Pre-primary to Higher Secondary, to balance body, mind and spirit.",
  path: PATH,
});

export default function FiveArtsPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Campus Life", path: "/beyond-academics" }, { name: "5 Arts Curriculum", path: PATH }])} />
      <BannerAndBreadCrumb title="5 Arts Curriculum" />
      <BrandBand />
      <TopFiveArts />
      <FiveArtsDetail />
      <QuickAnswers faqs={FIVE_ARTS_FAQS} title="5 Arts: Quick Answers" />
      <FiveArtsCTA />
    </main>
  );
}
