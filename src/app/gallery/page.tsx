import AboutHero from "@/components/about/AboutHero";
import { pageSerif } from "@/components/about/PageHero";
import EnrolCTA from "@/components/awards/EnrolCTA";
import { CreamSection, KitHeading, SERIF } from "@/components/beyond-academics/PremiumKit";
import { StageArt } from "@/components/beyond-academics/StageArt";
import GalleryGrid, { type GalleryPhoto } from "@/components/gallery/GalleryGrid";
import JsonLd from "@/components/seo/JsonLd";
import Reveal from "@/components/ui/Reveal";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

const PATH = "/gallery";

export const metadata = pageMeta({
  title: "Gallery | Life at ACHARIYA in Pictures",
  description: "Photos of life at ACHARIYA: celebrations, sports, labs, classrooms, campuses, the library, the auditorium and residential life.",
  path: PATH,
});

const p = (src: string, label: string, group: string, alt?: string): GalleryPhoto => ({ src, label, group, alt: alt ?? `${label} at ACHARIYA` });

// Photos already used across the site, grouped by theme
const PHOTOS: GalleryPhoto[] = [
  p("/images/shambala/maha-shambala.webp", "Maha Shambala", "Celebrations", "Thousands of lamps lit by the ACHARIYA family at Maha Shambala"),
  p("/images/celebrations/annual-day.webp", "Annual Day", "Celebrations"),
  p("/images/celebrations/fest-music.webp", "Music on Stage", "Celebrations", "An ACHARIYA student playing the keyboard on stage"),
  p("/images/celebrations/national-days.webp", "Festival Art", "Celebrations", "An ACHARIYA student painting Lord Vinayaka"),
  p("/images/celebrations/heritage.webp", "Heritage Festivals", "Celebrations"),
  p("/images/celebrations/fest-craft.webp", "Craft Festival", "Celebrations"),
  p("/images/celebrations/fest-visit.webp", "Family Day", "Celebrations", "Families and guests with ACHARIYA students at a school event"),
  p("/images/celebrations/science-expo.webp", "Science Expo", "Celebrations"),
  p("/images/celebrations/tech-expo.webp", "Tech Expo", "Celebrations"),
  p("/images/celebrations/sports-day.webp", "Annual Sports Meet", "Sports", "ACHARIYA students racing at the Annual Sports Meet"),
  p("/images/influential/sports-meet.webp", "Sports Meet March Past", "Sports", "ACHARIYA students marching with flags"),
  p("/images/influential/human-pyramid.webp", "Human Pyramid", "Sports"),
  p("/images/influential/archery.webp", "Archery", "Sports"),
  p("/images/influential/hockey.webp", "Hockey", "Sports"),
  p("/images/infrastructure/football.webp", "Football Field", "Sports"),
  p("/images/infrastructure/basketball.webp", "Basketball Courts", "Sports"),
  p("/images/infrastructure/tennis.webp", "Tennis Court", "Sports"),
  p("/images/infrastructure/kho-kho.webp", "Kho-Kho", "Sports"),
  p("/images/influential/celebrate-malkhamb.webp", "Mallakhamb", "5 Arts"),
  p("/images/influential/celebrate-yoga.webp", "Yoga", "5 Arts"),
  p("/images/influential/blindfold-chess.webp", "Blindfold Chess", "5 Arts"),
  p("/images/infrastructure/chess-room.webp", "Chess Room", "5 Arts"),
  p("/images/faculty/lean-canvas-session.webp", "Start-up Session", "Learning", "Working through a Lean Canvas on an interactive board"),
  p("/images/faculty/computer-lab-mentoring.webp", "Computer Lab", "Learning"),
  p("/images/faculty/science-lab.webp", "Science Lab", "Learning"),
  p("/images/faculty/biology-lab.webp", "Biology Lab", "Learning"),
  p("/images/faculty/physics-lab.webp", "Physics Lab", "Learning"),
  p("/images/infrastructure/think-3.webp", "Think Room", "Learning"),
  p("/images/infrastructure/enrich-2.webp", "Enriching Lab", "Learning"),
  p("/images/infrastructure/ict-1.webp", "ICT Lab", "Learning"),
  p("/images/library/library-students-reading.webp", "Library", "Learning", "Students reading at long tables in an ACHARIYA library"),
  p("/images/curriculum/music-veena.webp", "Music Class", "Learning"),
  p("/images/infrastructure/asm-villianur.webp", "ACHARIYA Siksha Mandir, Villianur", "Campuses"),
  p("/images/infrastructure/aklavya-thengaitittu.webp", "Aklavya International School", "Campuses"),
  p("/images/infrastructure/chennai.webp", "Chennai Campus", "Campuses"),
  p("/images/infrastructure/coimbatore.webp", "Coimbatore Campus", "Campuses"),
  p("/images/infrastructure/auditorium-1.webp", "Auditorium", "Campuses"),
  p("/images/infrastructure/excellence-1.webp", "Centre of Excellence", "Campuses"),
  p("/images/infrastructure/hostel-1.webp", "Hostel", "Campuses"),
  p("/images/infrastructure/bus-1.webp", "School Transport", "Campuses"),
  p("/images/influential/award-stage.webp", "Award Ceremony", "Achievements"),
  p("/images/influential/british-council.webp", "British Council ISA", "Achievements"),
  p("/images/influential/scholarship-cheque.webp", "Scholarship Celebration", "Achievements"),
  p("/images/influential/swachh-award.webp", "Swachh Vidyalaya Puraskar", "Achievements"),
];
const GROUPS = ["Celebrations", "Sports", "5 Arts", "Learning", "Campuses", "Achievements"];

export default function GalleryPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Gallery", path: PATH }])} />
      <AboutHero label="Media" title="Gallery" subtitle="Life at ACHARIYA in Pictures" current="Gallery" photo="/images/celebrations/annual-day.webp" photoPosition="object-[50%_40%]" />

      <CreamSection id="gallery" className="pt-14 pb-16 sm:pt-16 sm:pb-20" bottom={false}>
        {/* Animated gold drawings in the space on both sides of the photos */}
        <StageArt kind="star" className="aw-float left-[4%] top-[10%] w-16 h-16" delay="0.0s" />
        <StageArt kind="masks" className="sg-bob left-[11%] top-[22%] w-20 h-20" delay="-0.7s" />
        <StageArt kind="football" className="sg-roll left-[4%] top-[36%] w-14 h-14" delay="-1.4s" />
        <StageArt kind="trophy" className="aw-float left-[11%] top-[50%] w-20 h-20" delay="-2.1s" />
        <StageArt kind="book" className="sg-bob left-[4%] top-[64%] w-16 h-16" delay="-2.8s" />
        <StageArt kind="diya" className="au-glow left-[11%] top-[78%] w-16 h-16" delay="-3.5s" />
        <StageArt kind="lotus" className="sg-bob left-[5%] top-[90%] w-14 h-14" delay="-4.2s" />
        <StageArt kind="diya" className="au-glow right-[4%] top-[10%] w-16 h-16" delay="-0.35s" />
        <StageArt kind="notes" className="au-note right-[11%] top-[22%] w-20 h-20" delay="-1.05s" />
        <StageArt kind="basketball" className="sg-bounce right-[4%] top-[36%] w-14 h-14" delay="-1.75s" />
        <StageArt kind="cap" className="aw-float right-[11%] top-[50%] w-20 h-20" delay="-2.45s" />
        <StageArt kind="star" className="aw-float right-[4%] top-[64%] w-16 h-16" delay="-3.15s" />
        <StageArt kind="masks" className="sg-bob right-[11%] top-[78%] w-16 h-16" delay="-3.85s" />
        <StageArt kind="badge" className="aw-float right-[5%] top-[90%] w-14 h-14" delay="-4.55s" />
        <div className="site-container">
          <KitHeading eyebrow="Gallery">
            Life at ACHARIYA <em className="text-[#98141a]" style={SERIF}>in Pictures</em>
          </KitHeading>
          <Reveal className="mt-8">
            <GalleryGrid photos={PHOTOS} groups={GROUPS} />
          </Reveal>
        </div>
      </CreamSection>

      <EnrolCTA />
    </main>
  );
}
