import React from "react";
import WhyAchariya from "@/components/WhyAchariya";
import PageSchema from "@/components/seo/PageSchema";
import VideoSchema from "@/components/seo/VideoSchema";
import { pageMeta } from "@/lib/seo";
import PageFaqs from "@/components/seo/PageFaqs";

const PATH = "/testimonials";
const DESCRIPTION =
  "Discover why ACHARIYA is the pioneer in 21st-century intelligence-based schooling, Multiple Intelligence (MI) methodology, and BMIT mapping in South India.";

export const metadata = pageMeta({ title: "Why Choose ACHARIYA | The Choice for World Class Education", description: DESCRIPTION, path: PATH });

export default function WhyChooseAchariyaPage() {
  return <WhyChooseAchariyaPageContent />;
}

function WhyChooseAchariyaPageContent() {
  return (
    <>
      <PageSchema title="Why Choose ACHARIYA" description={DESCRIPTION} path={PATH} crumbs={[{ name: "Why ACHARIYA", path: "/testimonials" }]} about={["Multiple Intelligence education","Testimonials"]} />
      <VideoSchema page={PATH} />
      <WhyAchariya />
      <PageFaqs path={PATH} />
    </>
  );
}
