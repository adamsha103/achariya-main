type Crumb = { name: string; path: string };

// Disabled: old auto-generated WebPage/BreadcrumbList schemas removed in favour of explicit per-page schemas.
export default function PageSchema(_props: {
  title: string;
  description: string;
  path: string;
  crumbs: Crumb[];
  type?: "WebPage" | "AboutPage" | "CollectionPage" | "ContactPage";
  about?: string[];
  image?: string;
}) {
  return null;
}
