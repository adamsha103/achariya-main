import { pageSerif } from "@/components/about/PageHero";
import DayInAchariya, { DayCTA } from "@/components/beyond-academics/DayInAchariya";
import JsonLd from "@/components/seo/JsonLd";
import AboutHero from "@/components/about/AboutHero";
import BrandBand from "@/components/ui/BrandBand";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

const PATH = "/campus-life/a-day-in-achariya-life";

export const metadata = pageMeta({
  title: "A Day in ACHARIYA Life | School Day at ACHARIYA",
  description:
    "Follow a typical day at ACHARIYA, from the morning bus and Golden Smile Meditation to classes, labs, sports, the 5 Arts and the evening at the hostel.",
  path: PATH,
});

export default function DayInAchariyaPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Campus Life", path: "/campus-life" }, { name: "A Day in ACHARIYA Life", path: PATH }])} />
      <AboutHero label="Campus Life" title="A Day in ACHARIYA Life" subtitle="From the Morning Bus to the Evening at the Hostel" trail={[{ label: "Campus Life", href: "/campus-life" }]} current="A Day in ACHARIYA Life" />
      <BrandBand />
      <DayInAchariya />
      <DayCTA />
    </main>
  );
}
