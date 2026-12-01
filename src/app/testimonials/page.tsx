import React from "react";
import WhyAchariya from "@/components/WhyAchariya";
import JsonLd from "@/components/seo/JsonLd";
import { pageMeta } from "@/lib/seo";
import {
  TESTIMONIALS_BREADCRUMB_SCHEMA,
  TESTIMONIALS_FAQ_SCHEMA,
  TESTIMONIALS_PAGE_SCHEMA,
  TESTIMONIALS_VIDEOS_SCHEMA,
} from "@/data/testimonialsSchemas";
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
      <JsonLd data={TESTIMONIALS_PAGE_SCHEMA} />
      <JsonLd data={TESTIMONIALS_BREADCRUMB_SCHEMA} />
      <JsonLd data={TESTIMONIALS_VIDEOS_SCHEMA} />
      <JsonLd data={TESTIMONIALS_FAQ_SCHEMA} />
      <WhyAchariya />
      <PageFaqs path={PATH} includeSchema={false} />
    </>
  );
}
