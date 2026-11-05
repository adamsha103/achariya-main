import React from "react";
import { pageSerif } from "@/components/about/PageHero";
import FounderProfile, { FounderCTA, FounderHero } from "@/components/about/FounderProfile";

export const metadata = {
  title: "Founder & Chief Mentor | Dr. J. Arawindhan | ACHARIYA",
  description:
    "Profile of Dr. J. Arawindhan, Founder, Chief Mentor and Managing Director of Achariya World Class Education: his journey, the Dasavadani curriculum and awards.",
};

export default function FounderPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <FounderHero />

      {/* Full profile: journey, growth, impact, curriculum, awards, philosophy */}
      <FounderProfile />

      {/* Final call to action */}
      <FounderCTA />
    </main>
  );
}
