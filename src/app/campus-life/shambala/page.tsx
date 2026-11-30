import { HappyShambalaDetails, HappyShambalaIntro, Shambala, ShambalaHeroDecor } from "@/components/campus-life/ShambalaSections";
import PremiumHero from "@/components/ui/PremiumHero";
import { SinglePageShell } from "@/components/ui/SubPageShell";
import JsonLd from "@/components/seo/JsonLd";
import VideoSchema from "@/components/seo/VideoSchema";
import { eventSchema, faqSchema, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Shambala Oneness Meditation | ACHARIYA",
  description: "On 12.12.12, 12,000 Achariyans came together for the first Oneness Meditation for world peace and harmony. Discover Shambala at ACHARIYA.",
  path: "/campus-life/shambala",
});

// Questions answered on this page, for search engines and AI answer tools
const SHAMBALA_FAQS = [
  { question: "What is Shambala at ACHARIYA?", answer: "Shambala is Oneness Meditation in a unique spiral arrangement, with soul-stirring music specially chosen for the occasion and the elevated awareness of fellow meditators." },
  { question: "When was the first Shambala held?", answer: "On 12.12.12, 12,000 Achariyans came together for the first Oneness Meditation for world peace and harmony." },
  { question: "When is Maha Shambala 2026?", answer: "Maha Shambala 2026 is on 21 December 2026 in Puducherry." },
  { question: "Can children attend the Shambala initiation?", answer: "For deep meditation concentration, infants and children below 12 years are not permitted at the initiation." },
  { question: "What are the Oneness Meditation guidelines?", answer: "No cameras or recording, no movement after the initiation starts, noble silence before, during and after, entry and exit only by the marked pathways, and a clean, litter-free sanctuary." },
];

export default function ShambalaPage() {
  return (
    <SinglePageShell description={String(metadata.description)}
      title="Shambala"
      subtitle="Oneness Meditation"
      trail={[{"name":"Campus Life","path":"/campus-life"},{"name":"Shambala","path":"/campus-life/shambala"}]}
      hero={<PremiumHero title="Shambala" subtitle="Oneness Meditation" decor={<ShambalaHeroDecor />} photoClassName="sh-kenburns" />}
    >
      <JsonLd data={eventSchema({ name: "Maha Shambala 2026", description: "Join Dr. J. Arawindhan and thousands of seekers for the Maha Shambala initiation, collective Oneness Meditation and spiritual awakening.", date: "2026-12-21", place: "Puducherry", path: "/campus-life/shambala", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032867/maha-shambala-2026-poster_el0pqu.webp" })} />
      <JsonLd data={faqSchema(SHAMBALA_FAQS)} />
      <VideoSchema page="/campus-life/shambala" />
      <HappyShambalaIntro />
      <Shambala />
      <HappyShambalaDetails />
    </SinglePageShell>
  );
}
