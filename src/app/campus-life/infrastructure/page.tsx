import { pageSerif } from "@/components/about/PageHero";
import { InfrastructureCTA, InfrastructureIntro } from "@/components/beyond-academics/Infrastructure";
import JsonLd from "@/components/seo/JsonLd";
import QuickAnswers from "@/components/seo/QuickAnswers";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";
import BrandBand from "@/components/ui/BrandBand";
import { SubPageCards } from "@/components/ui/SubPageShell";
import { INFRASTRUCTURE_GROUP } from "@/data/subPages";
import { INFRASTRUCTURE_FAQS } from "@/data/pageFaqs";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

const PATH = "/campus-life/infrastructure";

export const metadata = pageMeta({
  title: "Infrastructure & Facilities | Achariya Campuses",
  description: "See Achariya's campuses, Think Rooms, Enriching and ICT Labs, auditorium, sports courts, Health Centre, cafeteria, security, buses and residential facilities.",
  path: PATH,
});

export default function InfrastructurePage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Campus Life", path: "/campus-life" }, { name: "Infrastructure & Facilities", path: PATH }])} />
      <BannerAndBreadCrumb title="Infrastructure & Facilities" />
      <BrandBand />
      <InfrastructureIntro />
      <SubPageCards group={INFRASTRUCTURE_GROUP} />
      <QuickAnswers faqs={INFRASTRUCTURE_FAQS} title="Facilities: Quick Answers" />
      <InfrastructureCTA />
    </main>
  );
}
