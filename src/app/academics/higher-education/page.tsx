import { pageSerif } from "@/components/about/PageHero";
import HigherEducation from "@/components/academics/HigherEducation";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

const PATH = "/academics/higher-education";

export const metadata = pageMeta({
  title: "Higher Education | ACHARIYA Arts & Science, Engineering and Hotel Management Colleges",
  description:
    "ACHARIYA colleges in Puducherry: Arts and Science (AASC), Engineering and Technology (ACET), and Tourism and Hotel Management (ASTHM). Career-ready programmes with placement support.",
  path: PATH,
});

export default function HigherEducationPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Academics", path: "/academics" }, { name: "Higher Education", path: PATH }])} />
      <HigherEducation />
    </main>
  );
}
