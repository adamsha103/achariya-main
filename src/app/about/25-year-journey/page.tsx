import AboutHero from "@/components/about/AboutHero";
import Journey25 from "@/components/about/Journey25";
import { pageSerif } from "@/components/about/PageHero";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, pageMeta, webPageSchema } from "@/lib/seo";
import ScrollEnter from "@/components/ui/ScrollEnter";
import PageFaqs from "@/components/seo/PageFaqs";

const PATH = "/about/25-year-journey";

export const metadata = pageMeta({
  title: "The 25-Year Journey | ACHARIYA World Class Education 2000–2025",
  description:
    "One Parent. Four Children. A quarter-century of golden transformation: how ACHARIYA grew from one conviction in 2000 into colleges, schools, companies and initiatives.",
  path: PATH,
});

export default function JourneyPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About Us", path: "/about" }, { name: "The 25-Year Journey", path: PATH }])} />
      <JsonLd data={webPageSchema({ title: String(metadata.title), description: String(metadata.description), path: String(metadata.alternates?.canonical), type: "AboutPage" })} />
      <ScrollEnter />
      <AboutHero
        label="2000 – 2025"
        title="The 25-Year Journey"
        subtitle="One Parent. Four Children. A Quarter-Century of Golden Transformation."
        trail={[{ label: "About Us", href: "/about" }]}
        current="The 25-Year Journey"
        photo="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033418/banner-25-year-journey_eyzhk9.webp"
        photoPosition="object-[80%_45%]"
      />
      <Journey25 />
    <PageFaqs path={PATH} />
    </main>
  );
}
