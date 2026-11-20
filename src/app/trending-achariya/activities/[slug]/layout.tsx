import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageSchema from "@/components/seo/PageSchema";
import { activitiesData } from "@/data/activitiesData";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }>; children: ReactNode };

const describe = (name: string, category: string) =>
  `${name} at ACHARIYA: why it helps children, the fundamentals, the level-by-level curriculum and the training facilities. A ${category.toLowerCase()} activity across ACHARIYA campuses.`;

// Each activity page runs in the browser, so its title, description and schema are set here
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const activity = activitiesData.find((a) => a.slug === slug);
  if (!activity) return { title: "Activity not found | ACHARIYA" };
  return pageMeta({ title: `${activity.name} | Co-Curricular Activities | ACHARIYA`, description: describe(activity.name, activity.category), path: `/trending-achariya/activities/${slug}` });
}

export default async function ActivityLayout({ params, children }: Props) {
  const { slug } = await params;
  const activity = activitiesData.find((a) => a.slug === slug);
  return (
    <>
      {activity && (
        <PageSchema
          title={`${activity.name} at ACHARIYA`}
          description={describe(activity.name, activity.category)}
          path={`/trending-achariya/activities/${slug}`}
          crumbs={[{ name: "Activities", path: "/trending-achariya/activities" }, { name: activity.name, path: `/trending-achariya/activities/${slug}` }]}
          about={[activity.name, activity.category]}
        />
      )}
      {children}
    </>
  );
}
