import AboutHero from "@/components/about/AboutHero";
import { pageSerif } from "@/components/about/PageHero";
import EnrolCTA from "@/components/awards/EnrolCTA";
import { CreamSection, KitHeading, SERIF } from "@/components/beyond-academics/PremiumKit";
import { StageArt } from "@/components/beyond-academics/StageArt";
import Reveal from "@/components/ui/Reveal";
import BlogCard from "@/components/blogs/BlogCard";
import BlogList from "@/components/blogs/BlogList";
import JsonLd from "@/components/seo/JsonLd";
import { BLOG_POSTS } from "@/data/blogs";
import { ORG_ID, SITE_URL, absoluteUrl, breadcrumbSchema, pageMeta, webPageSchema } from "@/lib/seo";

const title = "ACHARIYA Blog | Guidance for Parents & Students";
const description = "Clear guidance from ACHARIYA on choosing a school, ICSE, CBSE and State Board, the Dasavadani curriculum, the 5 Arts, parenting and admissions.";

export const metadata = pageMeta({ title, description, path: "/blogs" });

export default function BlogsPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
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
      <JsonLd data={webPageSchema({ title: String(metadata.title), description: String(metadata.description), path: String(metadata.alternates?.canonical), type: "CollectionPage" })} />
      <AboutHero label="Achariya" title="Blog" subtitle="Guidance for Parents & Students" current="Blog" photo="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033420/banner-blog_kbwqnc.webp" photoPosition="object-[62%_50%]" />
      <CreamSection id="blog" className="pt-10 pb-10 lg:pt-16 lg:pb-20" bottom={false}>
        <StageArt kind="book" className="sg-bob left-[2%] top-[12%] w-16 h-16" delay="0s" />
        <StageArt kind="pencil" className="sg-swing left-[3%] top-[44%] w-12 h-12" delay="-1.2s" />
        <StageArt kind="cap" className="aw-float left-[2%] top-[76%] w-14 h-14" delay="-2s" />
        <StageArt kind="bulb" className="au-glow right-[2%] top-[12%] w-14 h-14" delay="-0.6s" />
        <StageArt kind="thought" className="au-note right-[3%] top-[44%] w-14 h-14" delay="-1.6s" />
        <StageArt kind="star" className="aw-float right-[2%] top-[76%] w-12 h-12" delay="-2.4s" />
        <div className="site-container">
          <KitHeading eyebrow="ACHARIYA Blog">
            Guidance for <em className="text-[#98141a]" style={SERIF}>Parents &amp; Students</em>
          </KitHeading>
          <Reveal className="mt-8 lg:mt-10">
            <BlogList cards={Object.fromEntries(BLOG_POSTS.map((p) => [p.slug, <BlogCard key={p.slug} post={p} />]))} />
          </Reveal>
        </div>
      </CreamSection>
      <EnrolCTA />
    </main>
  );
}
