import { pageSerif } from "@/components/about/PageHero";
import HigherEducation from "@/components/academics/HigherEducation";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, pageMeta, webPageSchema } from "@/lib/seo";
import PageFaqs from "@/components/seo/PageFaqs";

const PATH = "/colleges";

export const metadata = pageMeta({
  title: "Colleges | ACHARIYA Arts & Science, Engineering and Hotel Management Colleges",
  description:
    "ACHARIYA colleges in Puducherry: Arts and Science (AASC), Engineering and Technology (ACET), and Tourism and Hotel Management (ASTHM). Career-ready programmes with placement support.",
  path: PATH,
});

export default function CollegesPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Colleges", path: PATH }])} />
      <JsonLd data={webPageSchema({ title: String(metadata.title), description: String(metadata.description), path: String(metadata.alternates?.canonical), type: "CollectionPage" })} />
      <HigherEducation />
    <PageFaqs path={PATH} />
    </main>
  );
}
