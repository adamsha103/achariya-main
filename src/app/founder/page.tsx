import React from "react";
import ChiefMentorMessage from "@/components/home/ChiefMentorMessage";
import { pageSerif } from "@/components/about/PageHero";
import FounderProfile, { FounderCTA, FounderHero } from "@/components/about/FounderProfile";
import MentorMessageExtras from "@/components/about/MentorMessageExtras";

export const metadata = {
  title: "Founder & Chief Mentor | Dr. J. Arawindhan | ACHARIYA",
  description:
    "Profile of Dr. J. Arawindhan, Founder, Chief Mentor and Managing Director of Achariya World Class Education: his journey, the Dasavadani curriculum, awards and message.",
};

export default function FounderPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <FounderHero />

      {/* Full profile: journey, growth, impact, curriculum, awards, philosophy, legacy */}
      <FounderProfile />

      {/* Chief Mentor Message component */}
      <ChiefMentorMessage showReadMore={false} showCurves={false} premium>
        <MentorMessageExtras />
      </ChiefMentorMessage>

      {/* Final call to action */}
      <FounderCTA />
    </main>
  );
}
