import { allSchoolsData } from "@/data/allSchoolsData";
import { ORG_ID, absoluteUrl } from "@/lib/seo";

// Every campus with its address, phone and map location, for search engines, maps and AI answer tools
export const campusesSchema = (path = "/") => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "ACHARIYA schools and colleges",
  url: absoluteUrl(path),
  numberOfItems: allSchoolsData.length,
  itemListElement: allSchoolsData.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": c.type === "college" ? "CollegeOrUniversity" : "School",
      name: c.schoolName,
      parentOrganization: { "@id": ORG_ID },
      address: {
        "@type": "PostalAddress",
        streetAddress: c.fullAddress,
        addressLocality: c.city,
        addressRegion: c.state,
        addressCountry: "IN",
      },
      ...(c.lat && c.lng ? { geo: { "@type": "GeoCoordinates", latitude: c.lat, longitude: c.lng } } : {}),
      telephone: c.phones[0],
      email: c.emails[0],
    },
  })),
});
