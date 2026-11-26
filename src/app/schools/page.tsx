import AboutHero from "@/components/about/AboutHero";
import { pageSerif } from "@/components/about/PageHero";
import EnrolCTA from "@/components/awards/EnrolCTA";
import BoardsDetail from "@/components/schools/BoardsDetail";
import CampusFinder from "@/components/home/CampusFinder";
import SchoolsOverview from "@/components/schools/SchoolsOverview";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, pageMeta, webPageSchema } from "@/lib/seo";
import { campusesSchema } from "@/lib/campusSchema";
import ScrollEnter from "@/components/ui/ScrollEnter";
import PageFaqs from "@/components/seo/PageFaqs";

const PATH = "/schools";

export const metadata = pageMeta({
  title: "Schools | ACHARIYA ICSE, CBSE and State Board Schools in Puducherry & Tamil Nadu",
  description:
    "43 ACHARIYA schools across Puducherry and Tamil Nadu: ACHARIYA Siksha Mandir, Bala Siksha Mandir, Aklavya International School and Sri Sampourna Vidyalayam. Find your nearest campus.",
  path: PATH,
});

export default function SchoolsPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={campusesSchema("/schools")} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Schools", path: PATH }])} />
      <JsonLd data={webPageSchema({ title: String(metadata.title), description: String(metadata.description), path: String(metadata.alternates?.canonical), type: "CollectionPage" })} />
      <ScrollEnter />
      <AboutHero
        label="Our Institutions"
        title="Schools"
        subtitle="43 schools across Puducherry and Tamil Nadu, from Montessori to Class 12."
        current="Schools"
      />
      <BoardsDetail />
      <SchoolsOverview />
      <CampusFinder />
      <PageFaqs path={PATH} />
      <EnrolCTA />
    </main>
  );
}
