import { FiveArtsCTA } from "@/components/beyond-academics/FiveArtsDetail";
import FiveArtsAwakening from "@/components/beyond-academics/FiveArtsAwakening";
import PageHero, { pageSerif } from "@/components/about/PageHero";
import { PAGE_BANNERS } from "@/data/pageBanners";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, pageMeta, webPageSchema } from "@/lib/seo";
import QuickAnswers from "@/components/seo/QuickAnswers";
import { FIVE_ARTS_CORE_FAQS } from "@/data/pageFaqs";

const PATH = "/campus-life/five-arts";

export const metadata = pageMeta({
  title: "5 Arts | Five Arts. One Awakening. | ACHARIYA",
  description: "Meditation, Mallakhamb, Yoga, Silambam and Chess: the 5 Arts curriculum, practised from pre-primary to Grade 12, is ACHARIYA's inner engineering for body, mind and spirit.",
  path: PATH,
});

export default function FiveArtsPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={webPageSchema({ title: "5 Arts – Five Arts. One Awakening.", description: "Meditation, Mallakhamb, Yoga, Silambam and Chess, practised from pre-primary to Grade 12.", path: PATH, about: ["Meditation","Mallakhamb","Yoga","Silambam","Chess"] })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Campus Life", path: "/campus-life" }, { name: "5 Arts Curriculum", path: PATH }])} />
      <PageHero {...PAGE_BANNERS[PATH]} label="Campus Life" title="5 Arts" subtitle="Five Arts. One Awakening." crumb="5 Arts" parent={{ label: "Campus Life", href: "/campus-life" }} />
      <FiveArtsAwakening />
      <QuickAnswers faqs={FIVE_ARTS_CORE_FAQS} title="5 Arts: Quick Answers" maroon />
      <FiveArtsCTA />
    </main>
  );
}
