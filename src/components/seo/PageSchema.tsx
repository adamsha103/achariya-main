import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/seo";

type Crumb = { name: string; path: string };

// Breadcrumb trail and page description for search engines and AI answer tools.
// crumbs: the trail after Home, ending with this page.
export default function PageSchema({
  title,
  description,
  path,
  crumbs,
  type,
  about,
  image,
}: {
  title: string;
  description: string;
  path: string;
  crumbs: Crumb[];
  type?: "WebPage" | "AboutPage" | "CollectionPage" | "ContactPage";
  about?: string[];
  image?: string;
}) {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, ...crumbs])} />
      <JsonLd data={webPageSchema({ title, description, path, type, about, image })} />
    </>
  );
}
