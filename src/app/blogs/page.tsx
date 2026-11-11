import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";
import BlogCard from "@/components/blogs/BlogCard";
import BlogList from "@/components/blogs/BlogList";
import JsonLd from "@/components/seo/JsonLd";
import { BLOG_POSTS } from "@/data/blogs";
import { ORG_ID, SITE_URL, absoluteUrl, breadcrumbSchema, pageMeta } from "@/lib/seo";

const title = "ACHARIYA Blog | Guidance for Parents & Students";
const description = "Clear guidance from ACHARIYA on choosing a school, CBSE, ICSE and State Board, the Dasavadani curriculum, the 5 Arts, parenting and admissions.";

export const metadata = pageMeta({ title, description, path: "/blogs" });

export default function BlogsPage() {
  return (
    <main className="flex-1 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_60%,#f9f1e1_100%)]">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          "@id": `${SITE_URL}/blogs#blog`,
          name: "ACHARIYA Blog",
          description,
          url: absoluteUrl("/blogs"),
          publisher: { "@id": ORG_ID },
          blogPost: BLOG_POSTS.map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            url: absoluteUrl(`/blogs/${p.slug}`),
            datePublished: p.date,
          })),
        }}
      />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Blog", path: "/blogs" }])} />
      <BannerAndBreadCrumb title="Blog" />
      <section className="site-container py-10 sm:py-14">
        <BlogList cards={Object.fromEntries(BLOG_POSTS.map((p) => [p.slug, <BlogCard key={p.slug} post={p} />]))} />
      </section>
    </main>
  );
}
