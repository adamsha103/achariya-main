"use client";

import { usePathname } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import { ORG_ID, SITE_NAME, absoluteUrl } from "@/lib/seo";

// Image schema for a page's banner photo: tells search engines and AI answer tools which picture represents the page,
// what it shows and who owns it. Rendered by the page banner, so every page with a banner has it.
export default function BannerImageSchema({ src, width, height, title, subtitle }: { src: string; width?: number; height?: number; title: string; subtitle?: string }) {
  const pathname = usePathname() || "/";
  const page = absoluteUrl(pathname);
  const url = absoluteUrl(src);
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "ImageObject",
        "@id": `${page}#primaryimage`,
        url,
        contentUrl: url,
        ...(width && height ? { width, height } : {}),
        name: `${title} | ${SITE_NAME}`,
        caption: subtitle ? `${title}: ${subtitle}` : `${title} at ${SITE_NAME}`,
        description: `Banner photo of the ${title} page of ${SITE_NAME}.`,
        representativeOfPage: true,
        inLanguage: "en-IN",
        isPartOf: { "@id": `${page}#webpage` },
        creator: { "@id": ORG_ID },
        copyrightHolder: { "@id": ORG_ID },
        creditText: SITE_NAME,
        copyrightNotice: `© ${SITE_NAME}`,
      }}
    />
  );
}
