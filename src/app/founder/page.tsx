import React from "react";
import { pageSerif } from "@/components/about/PageHero";
import FounderProfile, { FounderCTA, FounderHero } from "@/components/about/FounderProfile";
import FounderMessage from "@/components/about/FounderMessage";
import JsonLd from "@/components/seo/JsonLd";
import QuickAnswers from "@/components/seo/QuickAnswers";
import { FOUNDER_FAQS } from "@/data/pageFaqs";
import { FOUNDER_ID, absoluteUrl, breadcrumbSchema, founderSchema, pageMeta } from "@/lib/seo";
import founderPhoto from "@/assets/images/md/MD.webp";

const title = "Dr. J. Arawindhan Ji, Founder & Chief Mentor | ACHARIYA";
const description =
  "Dr. J. Arawindhan Ji is the Founder, Chief Mentor and Managing Director of ACHARIYA World Class Education, and the architect of the Dasavadani curriculum.";

export const metadata = pageMeta({
  title,
  description,
  path: "/founder",
  type: "profile",
  image: { url: founderPhoto.src, alt: "Dr. J. Arawindhan Ji, Founder and Chief Mentor of ACHARIYA" },
});

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  name: title,
  description,
  url: absoluteUrl("/founder"),
  mainEntity: {
    ...founderSchema,
    "@id": FOUNDER_ID,
    image: absoluteUrl(founderPhoto.src),
    description,
    knowsAbout: ["Holistic education", "Multiple intelligences", "Dasavadani curriculum", "Educational leadership"],
    award: [
      "Holistic Education Award, News7 Aatral Migu Asiriyar Virudhugal 2026",
      "Trendsetter Award, Times Interact",
      "Edu Icon Award, The Times of India",
      "Swachh Puraskar Award",
      "Rashtriya Ratna Award, Global Economic Council",
      "Indira Gandhi Sadbhavana Award, Global Economic Council",
      "Best Educator Award, Youth Peace Centre, Puducherry",
      "Outstanding Youth Award in Academics & Leadership, Junior Chamber International (JCI), India",
      "Alumnus of the Decade Award, Infinite Thoughts Journal",
    ],
  },
};

export default function FounderPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={profileSchema} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About Us", path: "/about" }, { name: "Founder & Chief Mentor", path: "/founder" }])} />
      <FounderHero />

      {/* Full profile: journey, growth, impact, curriculum, awards, philosophy */}
      <FounderProfile />

      {/* Our Motto and the Chief Mentor's message */}
      <FounderMessage />

      <QuickAnswers faqs={FOUNDER_FAQS} title="About the Founder: Quick Answers" />

      {/* Final call to action */}
      <FounderCTA />
    </main>
  );
}
