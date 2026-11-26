import Methodology from "@/components/academics/Methodology";
import { pageSerif } from "@/components/about/PageHero";
import EnrolCTA from "@/components/awards/EnrolCTA";
import JsonLd from "@/components/seo/JsonLd";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";
import { breadcrumbSchema, pageMeta, webPageSchema } from "@/lib/seo";
import ScrollEnter from "@/components/ui/ScrollEnter";
import PageFaqs from "@/components/seo/PageFaqs";

const PATH = "/academics/methods-and-learning-styles";

export const metadata = pageMeta({
  title: "Methodology & Learning | The ACHARIYA XYZ – 3D Method",
  description:
    "The Truly Intelligent Schooling: BMIT brain-map profiling and the ACHARIYA XYZ – 3D Method awaken academic, creative and inner intelligence in every child.",
  path: PATH,
});

export default function MethodologyPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Academics", path: "/academics" }, { name: "Methodology & Learning", path: PATH }])} />
      <JsonLd data={webPageSchema({ title: String(metadata.title), description: String(metadata.description), path: String(metadata.alternates?.canonical), type: "WebPage" })} />
      <ScrollEnter />
      <BannerAndBreadCrumb title="Methodology & Learning" />
      <Methodology />
      <PageFaqs path={PATH} />
      <EnrolCTA />
    </main>
  );
}
