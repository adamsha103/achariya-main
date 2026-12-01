import AboutHero from "@/components/about/AboutHero";
import { pageSerif } from "@/components/about/PageHero";
import EnrolCTA from "@/components/awards/EnrolCTA";
import BoardsDetail from "@/components/schools/BoardsDetail";
import CampusFinder from "@/components/home/CampusFinder";
import SchoolsOverview from "@/components/schools/SchoolsOverview";
import JsonLd from "@/components/seo/JsonLd";
import { pageMeta } from "@/lib/seo";
import { campusesSchema } from "@/lib/campusSchema";
import {
  SCHOOLS_BOARDS_SERVICE_SCHEMA,
  SCHOOLS_BREADCRUMB_SCHEMA,
  SCHOOLS_FAMILY_SCHEMA,
  SCHOOLS_FAQ_SCHEMA,
  SCHOOLS_PAGE_SCHEMA,
} from "@/data/schoolsSchemas";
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
      <JsonLd data={SCHOOLS_PAGE_SCHEMA} />
      <JsonLd data={SCHOOLS_BREADCRUMB_SCHEMA} />
      <JsonLd data={SCHOOLS_FAMILY_SCHEMA} />
      <JsonLd data={SCHOOLS_BOARDS_SERVICE_SCHEMA} />
      <JsonLd data={SCHOOLS_FAQ_SCHEMA} />
      <JsonLd data={campusesSchema("/schools")} />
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
      <PageFaqs path={PATH} includeSchema={false} />
      <EnrolCTA />
    </main>
  );
}
