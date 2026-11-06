import AboutOverview, { AboutCta } from "@/components/about/AboutOverview";
import PageHero, { pageSerif } from "@/components/about/PageHero";
import JsonLd from "@/components/seo/JsonLd";
import QuickAnswers from "@/components/seo/QuickAnswers";
import { ABOUT_FAQS } from "@/data/pageFaqs";
import { ORG_ID, absoluteUrl, breadcrumbSchema, pageMeta } from "@/lib/seo";

const title = "About Achariya World Class Education | Since 1998";
const description =
  "Since 1998, Achariya has built CBSE, ICSE and State Board schools and colleges across Puducherry, Chennai and Tamil Nadu. Read our story, programmes and results.";

export const metadata = pageMeta({ title, description, path: "/about" });

export default function AboutPage() {
  return (
    <main className="flex-1 bg-white">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "AboutPage", name: title, description, url: absoluteUrl("/about"), about: { "@id": ORG_ID } }} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About Us", path: "/about" }])} />
      {/* Same hero as the Vision & Mission page; the serif font applies to the hero only */}
      <div className={`founder-page ${pageSerif.variable}`}>
        <PageHero
          label="Story • Schools • Journey"
          title="About Us"
          subtitle="Every child carries a unique kingdom of intelligences."
          crumb="About Us"
        />
      </div>
      <AboutOverview />
      <QuickAnswers faqs={ABOUT_FAQS} title="About Achariya: Quick Answers" />
      <AboutCta />
    </main>
  );
}
