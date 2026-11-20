import { pageSerif } from "@/components/about/PageHero";
import { InfrastructureCTA } from "@/components/beyond-academics/Infrastructure";
import InfrastructureOverview from "@/components/beyond-academics/InfrastructureOverview";
import JsonLd from "@/components/seo/JsonLd";
import PremiumHero from "@/components/ui/PremiumHero";
import { breadcrumbSchema, pageMeta, webPageSchema } from "@/lib/seo";

const PATH = "/campus-life/infrastructure";

export const metadata = pageMeta({
  title: "Infrastructure & Facilities | ACHARIYA Campuses",
  description: "See ACHARIYA's campuses, Think Rooms, Enriching and ICT Labs, auditorium, sports courts, Health Centre, cafeteria, security, buses and residential facilities.",
  path: PATH,
});

export default function InfrastructurePage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Campus Life", path: "/campus-life" }, { name: "Infrastructure & Facilities", path: PATH }])} />
      <JsonLd data={webPageSchema({ title: String(metadata.title), description: String(metadata.description), path: String(metadata.alternates?.canonical), type: "CollectionPage" })} />
      <PremiumHero title="Infrastructure & Facilities" subtitle="Spaces That Inspire Learning" />
      <InfrastructureOverview />
      <InfrastructureCTA />
    </main>
  );
}
