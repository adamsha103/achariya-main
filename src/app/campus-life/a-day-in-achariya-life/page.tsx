import { pageSerif } from "@/components/about/PageHero";
import DayInAchariya, { DayCTA } from "@/components/beyond-academics/DayInAchariya";
import JsonLd from "@/components/seo/JsonLd";
import QuickAnswers from "@/components/seo/QuickAnswers";
import PremiumHero from "@/components/ui/PremiumHero";
import BrandBand from "@/components/ui/BrandBand";
import { DAY_FAQS } from "@/data/pageFaqs";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

const PATH = "/campus-life/a-day-in-achariya-life";

export const metadata = pageMeta({
  title: "A Day in Achariya Life | School Day at Achariya",
  description:
    "Follow a typical day at Achariya, from the morning bus and Golden Smile Meditation to classes, labs, sports, the 5 Arts and the evening at the hostel.",
  path: PATH,
});

export default function DayInAchariyaPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Campus Life", path: "/campus-life" }, { name: "A Day in Achariya Life", path: PATH }])} />
      <PremiumHero title="A Day in Achariya Life" subtitle="From the Morning Bus to the Evening at the Hostel" />
      <BrandBand />
      <DayInAchariya />
      <QuickAnswers faqs={DAY_FAQS} title="School Day: Quick Answers" maroon />
      <DayCTA />
    </main>
  );
}
