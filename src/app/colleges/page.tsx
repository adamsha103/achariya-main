import { pageSerif } from "@/components/about/PageHero";
import HigherEducation from "@/components/academics/HigherEducation";
import JsonLd from "@/components/seo/JsonLd";
import { pageMeta } from "@/lib/seo";
import {
  COLLEGES_BREADCRUMB_SCHEMA,
  COLLEGES_FAQ_SCHEMA,
  COLLEGES_ITEM_LIST_SCHEMA,
  COLLEGES_PAGE_SCHEMA,
} from "@/data/collegesSchemas";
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
      <JsonLd data={COLLEGES_PAGE_SCHEMA} />
      <JsonLd data={COLLEGES_BREADCRUMB_SCHEMA} />
      <JsonLd data={COLLEGES_ITEM_LIST_SCHEMA} />
      <JsonLd data={COLLEGES_FAQ_SCHEMA} />
      <HigherEducation />
      <PageFaqs path={PATH} includeSchema={false} />
    </main>
  );
}
