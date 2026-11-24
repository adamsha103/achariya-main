import AboutHero from "@/components/about/AboutHero";
import { pageSerif } from "@/components/about/PageHero";
import EnrolCTA from "@/components/awards/EnrolCTA";
import EventGallery from "@/components/home/EventGallery";
import { CreamSection, KitHeading, SERIF } from "@/components/beyond-academics/PremiumKit";
import { StageArt } from "@/components/beyond-academics/StageArt";
import GalleryGrid, { type GalleryPhoto } from "@/components/gallery/GalleryGrid";
import JsonLd from "@/components/seo/JsonLd";
import Reveal from "@/components/ui/Reveal";
import { breadcrumbSchema, imageGallerySchema, pageMeta, webPageSchema } from "@/lib/seo";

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
  p("/images/drive/wa-2026-11-02-at-2-03-24-pm-2.webp", "Krishna Jayanthi", "Celebrations", "Young ACHARIYA children dressed as Krishna and Radha"),
  p("/images/drive/img-20260202-093721.webp", "Little Stars", "Celebrations", "Pre-primary children and teachers holding star wands"),
  p("/images/drive/wa-2026-11-02-at-2-08-46-pm.webp", "Fruits Day", "Celebrations", "Young children in front of a Fruits Day display"),
  p("/images/drive/child-fancy-dress.webp", "Fancy Dress", "Celebrations", "A young child in costume at a fancy dress competition"),
  p("/images/drive/photo-080a0746.webp", "Citation Day", "Celebrations", "Three ACHARIYA students greeting the audience on stage at Citation Day 2026"),
  p("/images/drive/photo-080a0749.webp", "Bharatanatyam", "Celebrations", "A young ACHARIYA student performing Bharatanatyam at Citation Day 2026"),
  p("/images/drive/photo-080a2194.webp", "Stage Dance", "Celebrations", "ACHARIYA students in a group dance on stage"),
  p("/images/drive/photo-080a3258.webp", "Folk Dance", "Celebrations", "Young ACHARIYA students performing a folk dance on stage"),
  p("/images/drive/photo-080a2670.webp", "Citation Day Awards", "Celebrations", "ACHARIYA students with their trophies and teachers at Citation Day"),
  p("/images/drive/photo-080a2447.webp", "Teachers' Day", "Celebrations", "ACHARIYA teachers together on stage on Teachers' Day 2026"),
  p("/images/drive/photo-080a1171.webp", "Result Awards", "Celebrations", "ACHARIYA teachers honoured on stage at the Result Awards"),
  p("/images/drive/photo-4564.webp", "Onam Pookalam", "Celebrations", "Children and teachers around a flower pookalam at ACHARIYA"),
  p("/images/drive/photo-2-5.webp", "Little Kings and Queens", "Celebrations", "Young ACHARIYA children wearing paper crowns"),
  p("/images/drive/photo-1.webp", "Graduation Day", "Celebrations", "A graduate receiving her certificate on Graduation Day"),
  p("/images/celebrations/sports-day.webp", "Annual Sports Meet", "Sports", "ACHARIYA students racing at the Annual Sports Meet"),
  p("/images/influential/archery.webp", "Archery", "Sports"),
  p("/images/infrastructure/football.webp", "Football Field", "Sports"),
  p("/images/drive/c10b1335.webp", "Karate Demonstration", "Sports", "A karate demonstration on the ACHARIYA sports court"),
  p("/images/drive/img-8014.webp", "Roller Skating", "Sports", "An ACHARIYA student skating while bouncing a ball"),
  p("/images/drive/photo-2.webp", "Weightlifting Team", "Sports", "ACHARIYA weightlifters with their trophies"),
  p("/images/drive/photo-2-1.webp", "Medal Winners", "Sports", "ACHARIYA students showing their medals with their teacher"),
  p("/images/drive/photo-8.webp", "Sports Certificates", "Sports", "ACHARIYA students holding certificates on the sports field"),
  p("/images/drive/photo-4.webp", "Parade Trophy", "Sports", "ACHARIYA cadets receiving a trophy at a national day parade"),
  p("/images/infrastructure/chess-room.webp", "Chess Room", "5 Arts"),
  p("/images/drive/wa-2026-09-25-at-10-48-41-am.webp", "Yoga", "5 Arts", "An ACHARIYA student performing a yoga pose"),
  p("/images/drive/img-6994.webp", "Blindfolded Silambam", "5 Arts", "A blindfolded student performing with fire torches"),
  p("/images/drive/photo-3-3.webp", "Yoga Competition", "5 Arts", "ACHARIYA students performing yoga poses at a competition"),
  p("/images/drive/photo-8-2.webp", "Group Meditation", "5 Arts", "ACHARIYA students meditating together in a campus corridor"),
  p("/images/faculty/lean-canvas-session.webp", "Start-up Session", "Learning", "Working through a Lean Canvas on an interactive board"),
  p("/images/infrastructure/think-room-1.webp", "Think Room", "Learning"),
  p("/images/infrastructure/ict-1.webp", "ICT Lab", "Learning"),
  p("/images/library/library-students-reading.webp", "Library", "Learning", "Students reading at long tables in an ACHARIYA library"),
  p("/images/curriculum/music-veena.webp", "Music Class", "Learning"),
  p("/images/drive/img-6936.webp", "Kalam's World Record Attempt", "Learning", "ACHARIYA students taking part in the Kalam's World Record attempt"),
  p("/images/drive/img-7024.webp", "Blindfolded Cup Stacking", "Learning", "A blindfolded student behind a tall pyramid of cups"),
  p("/images/drive/img-7107.webp", "Seed Art", "Learning", "A young child beside a large Santa Claus artwork"),
  p("/images/drive/img-9388.webp", "Patience and Focus", "Learning", "An ACHARIYA student sorting tiny pieces on a tray"),
  p("/images/drive/wa-2026-11-02-at-2-02-26-pm.webp", "Montessori Activities", "Learning", "Teachers guiding young children through sorting activities"),
  p("/images/drive/wa-2026-11-02-at-1-59-02-pm.webp", "Play Area", "Learning", "The indoor play area at Aklavya International Play School"),
  p("/images/drive/photo-080a8513.webp", "Student Exhibition", "Learning", "An ACHARIYA student explaining her models at a school exhibition"),
  p("/images/drive/photo-0w7a9785.webp", "Thinking Caps", "Learning", "ACHARIYA students presenting the six coloured thinking caps"),
  p("/images/drive/photo-0w7a9789.webp", "Project Display", "Learning", "ACHARIYA students standing behind their project display"),
  p("/images/drive/photo-10-6.webp", "Vegetable Day", "Learning", "Young ACHARIYA children around a table of vegetable cut-outs"),
  p("/images/infrastructure/asm-villianur.webp", "ACHARIYA Siksha Mandir, Villianur", "Campuses"),
  p("/images/infrastructure/aklavya-international-school.webp", "Aklavya International School", "Campuses"),
  p("/images/drive/erode.webp", "ACHARIYA Siksha Mandir, Erode", "Campuses", "The ACHARIYA campus building at Erode"),
  p("/images/drive/ettimadai.webp", "ASM Western Ghats International, Ettimadai", "Campuses", "An aerial view of the ACHARIYA campus at Ettimadai"),
  p("/images/drive/dsc01194.webp", "Morning Assembly", "Campuses", "Students gathered for the morning assembly in a campus courtyard"),
  p("/images/drive/wa-2026-11-02-at-1-59-01-pm.webp", "Aklavya International Play School", "Campuses", "The entrance of Aklavya International Play School"),
  p("/images/drive/aasc.webp", "ACHARIYA Arts and Science College", "Campuses", "The ACHARIYA Arts and Science College building"),
  p("/images/drive/acet.webp", "ACHARIYA College of Engineering and Technology", "Campuses", "The ACHARIYA College of Engineering and Technology building"),
  p("/images/infrastructure/auditorium-1.webp", "Auditorium", "Campuses"),
  p("/images/infrastructure/excellence-1.webp", "Centre of Excellence", "Campuses"),
  p("/images/infrastructure/hostel-1.webp", "Hostel", "Campuses"),
  p("/images/infrastructure/bus-1.webp", "School Transport", "Campuses"),
];
const GROUPS = ["Celebrations", "Sports", "5 Arts", "Learning", "Campuses"];

export default function GalleryPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Gallery", path: PATH }])} />
      <JsonLd data={webPageSchema({ title: String(metadata.title), description: String(metadata.description), path: String(metadata.alternates?.canonical), type: "CollectionPage" })} />
      <JsonLd data={imageGallerySchema({ name: "Life at ACHARIYA in Pictures", description: String(metadata.description), path: PATH, images: PHOTOS.map((p) => ({ src: p.src, caption: p.alt })) })} />
      <AboutHero label="Media" title="Gallery" subtitle="Life at ACHARIYA in Pictures" current="Gallery" photo="/images/banner-gallery.webp" photoPosition="object-[62%_50%]" />

      <CreamSection id="gallery" className="pt-10 pb-10 lg:pt-16 lg:pb-20" bottom={false}>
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

      <EventGallery />

      <EnrolCTA />
    </main>
  );
}
