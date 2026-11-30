import type { Metadata } from "next";

// The live address: every canonical link, sitemap entry, schema id and share link is built on it.
// The site answers on www.achariya.in (achariya.in forwards to it). Set NEXT_PUBLIC_SITE_URL only to override it.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.achariya.in"
).replace(/\/$/, "");

export const SITE_NAME = "ACHARIYA World Class Education";
export const ORG_ID = `${SITE_URL}/#organization`;
const DEFAULT_IMAGE = { url: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033437/og-achariya_mxsshj.webp", type: "image/webp", width: 1200, height: 630, alt: "Students learning together at an ACHARIYA campus" };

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

// One page, tied to the organisation and the website, with the page's main points for answer engines and AI tools.
// speakable: CSS selectors for the parts of the page that best answer "what is this?" (the heading and the lead line)
export const webPageSchema = ({
  title,
  description,
  path,
  type = "WebPage",
  about,
  keywords,
  image,
}: {
  title: string;
  description: string;
  path: string;
  type?: "WebPage" | "AboutPage" | "CollectionPage" | "ContactPage";
  about?: string[];
  keywords?: string[];
  image?: string;
}) => ({
  "@context": "https://schema.org",
  "@type": type,
  "@id": `${absoluteUrl(path)}#webpage`,
  url: absoluteUrl(path),
  name: title,
  description,
  inLanguage: "en-IN",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  publisher: { "@id": ORG_ID },
  about: [{ "@id": ORG_ID }, ...(about ?? []).map((name) => ({ "@type": "Thing", name }))],
  ...(keywords ? { keywords: keywords.join(", ") } : {}),
  ...(image ? { primaryImageOfPage: { "@type": "ImageObject", url: absoluteUrl(image) } } : {}),
  speakable: { "@type": "SpeakableSpecification", cssSelector: ["main h2", "main blockquote"] },
});

// An event the ACHARIYA family is invited to, such as Maha Shambala
export const eventSchema = ({ name, description, date, place, path, image }: { name: string; description: string; date: string; place: string; path: string; image?: string }) => ({
  "@context": "https://schema.org",
  "@type": "Event",
  name,
  description,
  startDate: date,
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  location: { "@type": "Place", name: place, address: { "@type": "PostalAddress", addressLocality: place, addressCountry: "IN" } },
  organizer: { "@id": ORG_ID },
  url: absoluteUrl(path),
  ...(image ? { image: absoluteUrl(image) } : {}),
});

// A page of photos
export const imageGallerySchema = ({ name, description, path, images }: { name: string; description: string; path: string; images: { src: string; caption: string }[] }) => ({
  "@context": "https://schema.org",
  "@type": "ImageGallery",
  name,
  description,
  url: absoluteUrl(path),
  publisher: { "@id": ORG_ID },
  image: images.map((img) => ({ "@type": "ImageObject", contentUrl: absoluteUrl(img.src), caption: img.caption })),
});

// The founder, described once so the founder page and the organisation agree
export const FOUNDER_ID = `${SITE_URL}/founder#person`;
export const founderSchema = {
  "@type": "Person",
  "@id": FOUNDER_ID,
  name: "Dr. J. Arawindhan",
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
        "An education group with 43 schools and 3 college streams across Puducherry and Tamil Nadu. Its journey began in 2000. It runs ICSE, CBSE and State Board schools and Arts & Science, Engineering and Hotel Management colleges across Puducherry and Tamil Nadu.",
      slogan: "Empowering Minds. Enriching Lives.",
      foundingDate: "2000",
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
