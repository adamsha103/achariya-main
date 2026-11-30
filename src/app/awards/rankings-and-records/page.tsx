import { pageSerif } from "@/components/about/PageHero";
import EnrolCTA from "@/components/awards/EnrolCTA";
import RankingsRecords from "@/components/awards/RankingsRecords";
import JsonLd from "@/components/seo/JsonLd";
import BannerImageSchema from "@/components/seo/BannerImageSchema";
import { breadcrumbSchema, pageMeta, webPageSchema } from "@/lib/seo";
import PageFaqs from "@/components/seo/PageFaqs";

const PATH = "/awards/rankings-and-records";

export const metadata = pageMeta({
  title: "Rankings & Records | ACHARIYA Awards",
  description: "ACHARIYA's school rankings, the British Council International School Award and the Swachh Vidyalaya Puraskar Award.",
  path: PATH,
});

export default function RankingsPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <BannerImageSchema src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032740/banner-rankings-records_es8k3g.webp" width={2000} height={670} title="Rankings & Records" subtitle="ACHARIYA rankings, world records and national awards" />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Awards & Honours", path: "/awards" }, { name: "Rankings & Records", path: PATH }])} />
      <JsonLd data={webPageSchema({ title: String(metadata.title), description: String(metadata.description), path: String(metadata.alternates?.canonical), type: "WebPage" })} />
      <RankingsRecords />
      <PageFaqs path={PATH} />
      <EnrolCTA />
    </main>
  );
}
