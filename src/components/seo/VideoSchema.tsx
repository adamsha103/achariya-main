import JsonLd from "@/components/seo/JsonLd";
import { videoEmbedUrl, videoThumb, videoWatchUrl, videosFor } from "@/data/videos";
import { ORG_ID, absoluteUrl } from "@/lib/seo";

// 70 seconds -> PT1M10S
const isoDuration = (s: number) => `PT${Math.floor(s / 60) ? `${Math.floor(s / 60)}M` : ""}${s % 60}S`;

// VideoObject schema for every YouTube video on one page, for search engines and AI answer tools
export default function VideoSchema({ page }: { page: string }) {
  return (
    <>
      {videosFor(page).map((v) => (
        <JsonLd
          key={v.id}
          data={{
            "@context": "https://schema.org",
            "@type": "VideoObject",
            "@id": `${absoluteUrl(page)}#video-${v.id}`,
            name: v.title,
            description: v.description,
            thumbnailUrl: [videoThumb(v.id)],
            uploadDate: v.uploadDate,
            duration: isoDuration(v.seconds),
            contentUrl: videoWatchUrl(v.id),
            embedUrl: videoEmbedUrl(v.id),
            inLanguage: "en-IN",
            publisher: { "@id": ORG_ID },
            isPartOf: { "@id": `${absoluteUrl(page)}#webpage` },
          }}
        />
      ))}
    </>
  );
}
