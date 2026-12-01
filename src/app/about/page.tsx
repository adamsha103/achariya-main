import AboutOverview, { AboutCta } from "@/components/about/AboutOverview";
import { GraduationCap, Users } from "lucide-react";
import AboutHero from "@/components/about/AboutHero";
import JsonLd from "@/components/seo/JsonLd";
import { pageMeta } from "@/lib/seo";
import {
  ABOUT_BREADCRUMB_SCHEMA,
  ABOUT_EVENT_SCHEMA,
  ABOUT_FAQ_SCHEMA,
  ABOUT_PAGE_SCHEMA,
} from "@/data/aboutSchemas";
import ScrollEnter from "@/components/ui/ScrollEnter";
import PageFaqs from "@/components/seo/PageFaqs";

const title = "About ACHARIYA World Class Education | Since 2000";
const description =
  "Since 2000, ACHARIYA has built ICSE, CBSE and State Board schools and colleges across Puducherry and Tamil Nadu. Read our story, programmes and results.";

export const metadata = pageMeta({ title, description, path: "/about" });

export default function AboutPage() {
  return (
    <main className="flex-1 bg-white">
      <JsonLd data={ABOUT_PAGE_SCHEMA} />
      <JsonLd data={ABOUT_BREADCRUMB_SCHEMA} />
      <JsonLd data={ABOUT_EVENT_SCHEMA} />
      <JsonLd data={ABOUT_FAQ_SCHEMA} />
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
      <PageFaqs path="/about" includeSchema={false} />
      <AboutCta />
    </main>
  );
}
