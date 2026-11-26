import JsonLd from "@/components/seo/JsonLd";
import { videoContentUrl, videoEmbedUrl, videoThumb, videosFor } from "@/data/videos";
import { ORG_ID, absoluteUrl } from "@/lib/seo";

// 70 seconds -> PT1M10S
const isoDuration = (s: number) => `PT${Math.floor(s / 60) ? `${Math.floor(s / 60)}M` : ""}${s % 60}S`;

// VideoObject schema for every video on one page (see src/data/videos.ts), for search engines and AI answer tools.
// Renders nothing when the page has no videos, so it is safe to add to any page.
export default function VideoSchema({ page }: { page: string }) {
  const videos = videosFor(page);
  if (videos.length === 0) return null;
  const pageUrl = absoluteUrl(page);
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": videos.map((v) => {
          const embedUrl = videoEmbedUrl(v);
          return {
            "@type": "VideoObject",
            "@id": `${pageUrl}#video-${v.id}`,
            name: v.title,
            description: v.description,
            thumbnailUrl: [videoThumb(v)],
            uploadDate: v.uploadDate,
            duration: isoDuration(v.seconds),
            contentUrl: videoContentUrl(v),
            ...(embedUrl ? { embedUrl } : {}),
            inLanguage: "en-IN",
            isFamilyFriendly: true,
            publisher: { "@id": ORG_ID },
            creator: { "@id": ORG_ID },
            isPartOf: { "@id": `${pageUrl}#webpage` },
          };
        }),
      }}
    />
  );
}
