import AboutOverview, { AboutCta } from "@/components/about/AboutOverview";
import { GraduationCap, Users } from "lucide-react";
import AboutHero from "@/components/about/AboutHero";
import JsonLd from "@/components/seo/JsonLd";
import { ORG_ID, absoluteUrl, breadcrumbSchema, pageMeta, webPageSchema } from "@/lib/seo";
import ScrollEnter from "@/components/ui/ScrollEnter";
import PageFaqs from "@/components/seo/PageFaqs";

const title = "About ACHARIYA World Class Education | Since 2000";
const description =
  "Since 2000, ACHARIYA has built ICSE, CBSE and State Board schools and colleges across Puducherry and Tamil Nadu. Read our story, programmes and results.";

export const metadata = pageMeta({ title, description, path: "/about" });

export default function AboutPage() {
  return (
    <main className="flex-1 bg-white">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "AboutPage", name: title, description, url: absoluteUrl("/about"), about: { "@id": ORG_ID } }} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About Us", path: "/about" }])} />
      <JsonLd data={webPageSchema({ title: String(metadata.title), description: String(metadata.description), path: String(metadata.alternates?.canonical), type: "AboutPage" })} />
      <ScrollEnter />
      <AboutHero
        label="Discover"
        subtitle="A Legacy of Excellence in Education for Holistic Growth"
        features={[
          { icon: GraduationCap, label: "Quality Education" },
          { icon: Users, label: "Holistic Development" },
        ]}
      />
      {/* Page body on a plain cream background */}
      <div className="relative bg-[#fdf8ef]">
        <AboutOverview />
      </div>
      <PageFaqs path="/about" />
      <AboutCta />
    </main>
  );
}
