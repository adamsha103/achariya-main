import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageSchema from "@/components/seo/PageSchema";
import celebrationsData from "@/data/celebrationsData.json";
import { pageMeta } from "@/lib/seo";
// The school's own photos (in the project or in its Cloudinary account) go into the schema and share preview; stock photos do not
const isOwnPhoto = (src?: string): src is string => !!src && (src.startsWith("/") || src.startsWith("https://res.cloudinary.com/y2q2jsq0/"));

type Fest = { slug: string; title: string; desc: string; image?: string };
const FESTS = celebrationsData as unknown as Fest[];

// Each celebration page runs in the browser, so its title, description and schema are set here
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const fest = FESTS.find((f) => f.slug === slug);
  if (!fest) return { title: "Celebration not found | ACHARIYA" };
  return pageMeta({
    title: `${fest.title} | Celebrations & Events | ACHARIYA`,
    description: fest.desc,
    path: `/campus-life/celebration/${slug}`,
    ...(isOwnPhoto(fest.image) ? { image: { url: fest.image, alt: fest.title } } : {}),
  });
}

export default async function CelebrationLayout({ params, children }: { params: Promise<{ slug: string }>; children: ReactNode }) {
  const { slug } = await params;
  const fest = FESTS.find((f) => f.slug === slug);
  return (
    <>
      {fest && (
        <PageSchema
          title={fest.title}
          description={fest.desc}
          path={`/campus-life/celebration/${slug}`}
          crumbs={[{ name: "Campus Life", path: "/campus-life" }, { name: "Celebrations & Events", path: "/campus-life/celebration" }, { name: fest.title, path: `/campus-life/celebration/${slug}` }]}
          about={["School celebrations", fest.title]}
          image={isOwnPhoto(fest.image) ? fest.image : undefined}
        />
      )}
      {children}
    </>
  );
}
