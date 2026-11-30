import Contact from "@/components/contact/Contact";
import AboutHero from "@/components/about/AboutHero";
import { pageSerif } from "@/components/about/PageHero";
import { PAGE_BANNERS } from "@/data/pageBanners";
import PageSchema from "@/components/seo/PageSchema";
import { pageMeta } from "@/lib/seo";
import { campusesSchema } from "@/lib/campusSchema";
import JsonLd from "@/components/seo/JsonLd";
import PageFaqs from "@/components/seo/PageFaqs";

const PATH = "/admissions";
const DESCRIPTION =
  "Admissions 2027–28 are open at ACHARIYA World Class Education. Register your admission enquiry, find your nearest campus or call the toll-free helpline 1800 890 1969.";

export const metadata = pageMeta({ title: "Admissions 2027–28 | ACHARIYA Group of Institutions", description: DESCRIPTION, path: PATH });

export default function AdmissionsPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={campusesSchema(PATH)} />
      <PageSchema title="Admissions 2027–28" description={DESCRIPTION} path={PATH} crumbs={[{ name: "Admissions 2027–28", path: PATH }]} about={["Admissions 2027–28", "Admission enquiry", "Campus contacts"]} />
      <AboutHero {...PAGE_BANNERS[PATH]} label="Admissions Open" title="Admissions 2027–28" subtitle="Register your admission enquiry for the academic year 2027–28." current="Admissions 2027–28" />
      <Contact source="admissions" />
      <PageFaqs path={PATH} />
    </main>
  );
}
