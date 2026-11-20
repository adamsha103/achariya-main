import type { Metadata } from "next";
import type { ReactNode } from "react";
import JsonLd from "@/components/seo/JsonLd";
import PageSchema from "@/components/seo/PageSchema";
import { cbseSyllabusData } from "@/data/cbseSyllabusData";
import { faqSchema, pageMeta } from "@/lib/seo";

// Each syllabus page runs in the browser, so its title, description, schema and FAQs are set here
export async function generateMetadata({ params }: { params: Promise<{ classSlug: string }> }): Promise<Metadata> {
  const { classSlug } = await params;
  const syllabus = cbseSyllabusData[classSlug];
  if (!syllabus) return { title: "Syllabus not found | ACHARIYA" };
  return pageMeta({
    title: `CBSE ${syllabus.className} Syllabus ${syllabus.academicYear} | ACHARIYA`,
    description: syllabus.description,
    path: `/study-materials/cbse-syllabus/${classSlug}`,
  });
}

export default async function SyllabusLayout({ params, children }: { params: Promise<{ classSlug: string }>; children: ReactNode }) {
  const { classSlug } = await params;
  const syllabus = cbseSyllabusData[classSlug];
  const path = `/study-materials/cbse-syllabus/${classSlug}`;
  return (
    <>
      {syllabus && (
        <>
          <PageSchema
            title={`CBSE ${syllabus.className} Syllabus`}
            description={syllabus.description}
            path={path}
            crumbs={[{ name: "CBSE Syllabus", path }, { name: syllabus.className, path }]}
            about={["CBSE syllabus", syllabus.className]}
          />
          {syllabus.faqs?.length > 0 && <JsonLd data={faqSchema(syllabus.faqs)} />}
        </>
      )}
      {children}
    </>
  );
}
