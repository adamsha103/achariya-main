import Contact from "@/components/contact/Contact";
import AboutHero from "@/components/about/AboutHero";
import { pageSerif } from "@/components/about/PageHero";
import { PAGE_BANNERS } from "@/data/pageBanners";
import PageSchema from "@/components/seo/PageSchema";
import { pageMeta } from "@/lib/seo";
import { campusesSchema } from "@/lib/campusSchema";
import JsonLd from "@/components/seo/JsonLd";
import PageFaqs from "@/components/seo/PageFaqs";

const PATH = "/contact";
const DESCRIPTION =
  "Get in touch with ACHARIYA Group of Institutions. Submit admission enquiries, locate our campuses, or speak to our toll-free helpline.";

export const metadata = pageMeta({ title: "Contact Us | ACHARIYA Group of Institutions", description: DESCRIPTION, path: PATH });

export default function ContactPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={campusesSchema("/contact")} />
      <PageSchema title="Contact Us" description={DESCRIPTION} path={PATH} crumbs={[{ name: "Contact Us", path: "/contact" }]} type="ContactPage" about={["Admissions","Campus contacts"]} />
      <AboutHero {...PAGE_BANNERS["/contact"]} label="Connect" title="Contact Us" subtitle="Admissions 2027–28" current="Contact Us" />
      <Contact />
    <PageFaqs path={PATH} />
    </main>
  );
}
