import type { Metadata } from "next";

// The live address. Vercel supplies its production domain automatically; set NEXT_PUBLIC_SITE_URL to override it.
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || (vercelDomain ? `https://${vercelDomain}` : "https://achariya.in")
).replace(/\/$/, "");

export const SITE_NAME = "ACHARIYA World Class Education";
export const ORG_ID = `${SITE_URL}/#organization`;
const DEFAULT_IMAGE = { url: "/images/og-achariya.webp", type: "image/webp", width: 1200, height: 630, alt: "Students learning together at an ACHARIYA campus" };

export const absoluteUrl = (path: string) => new URL(path, `${SITE_URL}/`).toString();

export const SOCIAL_LINKS = [
  "https://www.facebook.com/AchariyaWorldClassEducation/",
  "https://www.instagram.com/achariya_world_class_education",
  "https://www.youtube.com/c/AchariyaWorldClassEducation",
  "https://www.linkedin.com/company/achariya-world-class-institutions",
  "https://x.com/achariyaschools",
];

// Title, description, canonical address and social sharing card for one page
export function pageMeta({
  title,
  description,
  path,
  image,
  type = "website",
  publishedTime,
}: {
  title: string;
  description: string;
  path: string;
  image?: { url: string; alt: string };
  type?: "website" | "article" | "profile";
  publishedTime?: string;
}): Metadata {
  const images = [image || DEFAULT_IMAGE];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en_IN",
      images,
      ...(type === "article" ? { type, publishedTime, authors: [SITE_NAME] } : { type }),
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export type Faq = { question: string; answer: string };

export const faqSchema = (faqs: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
});

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

// The founder, described once so the founder page and the organisation agree
export const FOUNDER_ID = `${SITE_URL}/founder#person`;
export const founderSchema = {
  "@type": "Person",
  "@id": FOUNDER_ID,
  name: "Dr. J. Arawindhan Ji",
  jobTitle: "Founder, Chief Mentor and Managing Director",
  url: absoluteUrl("/founder"),
  worksFor: { "@id": ORG_ID },
};

// Who ACHARIYA is, on every page
export const organizationSchema = (logo: string) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": ORG_ID,
      name: SITE_NAME,
      alternateName: ["ACHARIYA", "ACHARIYA Schools", "ACHARIYA World Class Institutions"],
      url: absoluteUrl("/"),
      logo: absoluteUrl(logo),
      image: absoluteUrl(DEFAULT_IMAGE.url),
      description:
        "An education group with 43 schools and 3 college streams across Puducherry and Tamil Nadu. Its college education began in 1998 and its schools started in 2000. It runs CBSE, ICSE and State Board schools and Arts & Science, Engineering and Hotel Management colleges across Puducherry and Tamil Nadu.",
      slogan: "Empowering Minds. Enriching Lives.",
      foundingDate: "1998",
      founder: { "@id": FOUNDER_ID },
      telephone: "+91-1800-890-1969",
      email: "hello@achariya.org",
      address: {
        "@type": "PostalAddress",
        streetAddress: "ACHARIYAPURAM, Villianur",
        addressLocality: "Puducherry",
        addressRegion: "Puducherry",
        postalCode: "605110",
        addressCountry: "IN",
      },
      areaServed: ["Puducherry", "Chennai", "Tamil Nadu"],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "admissions",
        telephone: "+91-1800-890-1969",
        email: "hello@achariya.org",
        availableLanguage: ["English", "Tamil"],
      },
      sameAs: SOCIAL_LINKS,
    },
    { ...founderSchema },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: absoluteUrl("/"),
      name: SITE_NAME,
      inLanguage: "en-IN",
      publisher: { "@id": ORG_ID },
    },
  ],
});
