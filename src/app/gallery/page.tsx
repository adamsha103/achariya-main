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
import PageFaqs from "@/components/seo/PageFaqs";

const PATH = "/gallery";

export const metadata = pageMeta({
  title: "Gallery | Life at ACHARIYA in Pictures",
  description: "Photos of life at ACHARIYA: celebrations, sports, labs, classrooms, campuses, the library, the auditorium and residential life.",
  path: PATH,
});

const p = (src: string, label: string, group: string, alt?: string): GalleryPhoto => ({ src, label, group, alt: alt ?? `${label} at ACHARIYA` });

// Photos already used across the site, grouped by theme
const PHOTOS: GalleryPhoto[] = [
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032859/maha-shambala_y6wfty.webp", "Maha Shambala", "Celebrations", "Thousands of lamps lit by the ACHARIYA family at Maha Shambala"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015456/annual-day_bed2qg.webp", "Annual Day", "Celebrations"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015465/fest-music_yge2pk.webp", "Music on Stage", "Celebrations", "An ACHARIYA student playing the keyboard on stage"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015471/national-days_hqt7bx.webp", "Festival Art", "Celebrations", "An ACHARIYA student painting Lord Vinayaka"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015468/heritage_tbfryq.webp", "Heritage Festivals", "Celebrations"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015464/fest-craft_nldwrf.webp", "Craft Festival", "Celebrations"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015466/fest-visit_bnkvem.webp", "Family Day", "Celebrations", "Families and guests with ACHARIYA students at a school event"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015472/science-expo_uphxhf.webp", "Science Expo", "Celebrations"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015475/tech-expo_nqwpf2.webp", "Tech Expo", "Celebrations"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016156/wa-2026-11-02-at-2-03-24-pm-2_kgnajw.webp", "Krishna Jayanthi", "Celebrations", "Young ACHARIYA children dressed as Krishna and Radha"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016149/img-20260202-093721_szfef3.webp", "Little Stars", "Celebrations", "Pre-primary children and teachers holding star wands"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016156/wa-2026-11-02-at-2-08-46-pm_qmrbca.webp", "Fruits Day", "Celebrations", "Young children in front of a Fruits Day display"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016145/child-fancy-dress_ee9epk.webp", "Fancy Dress", "Celebrations", "A young child in costume at a fancy dress competition"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016152/photo-080a0746_jixyys.webp", "Citation Day", "Celebrations", "Three ACHARIYA students greeting the audience on stage at Citation Day 2026"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016152/photo-080a0749_vmcbxr.webp", "Bharatanatyam", "Celebrations", "A young ACHARIYA student performing Bharatanatyam at Citation Day 2026"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016154/photo-080a2194_maipwp.webp", "Stage Dance", "Celebrations", "ACHARIYA students in a group dance on stage"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016155/photo-080a3258_ymkwfc.webp", "Folk Dance", "Celebrations", "Young ACHARIYA students performing a folk dance on stage"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016153/photo-080a2670_trerh4.webp", "Citation Day Awards", "Celebrations", "ACHARIYA students with their trophies and teachers at Citation Day"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016153/photo-080a2447_wadndz.webp", "Teachers' Day", "Celebrations", "ACHARIYA teachers together on stage on Teachers' Day 2026"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016152/photo-080a1171_sibhqq.webp", "Result Awards", "Celebrations", "ACHARIYA teachers honoured on stage at the Result Awards"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016154/photo-4564_fdxvem.webp", "Onam Pookalam", "Celebrations", "Children and teachers around a flower pookalam at ACHARIYA"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016150/photo-2-5_eymclr.webp", "Little Kings and Queens", "Celebrations", "Young ACHARIYA children wearing paper crowns"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016150/photo-1_r3ifu9.webp", "Graduation Day", "Celebrations", "A graduate receiving her certificate on Graduation Day"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015473/sports-day_yur7rw.webp", "Annual Sports Meet", "Sports", "ACHARIYA students racing at the Annual Sports Meet"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016145/c10b1335_avftrh.webp", "Karate Demonstration", "Sports", "A karate demonstration on the ACHARIYA sports court"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016148/img-8014_l5mtuc.webp", "Roller Skating", "Sports", "An ACHARIYA student skating while bouncing a ball"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016150/photo-2_tydrzs.webp", "Weightlifting Team", "Sports", "ACHARIYA weightlifters with their trophies"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016150/photo-2-1_dbclep.webp", "Medal Winners", "Sports", "ACHARIYA students showing their medals with their teacher"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016151/photo-8_njcsas.webp", "Sports Certificates", "Sports", "ACHARIYA students holding certificates on the sports field"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016151/photo-4_oxloai.webp", "Parade Trophy", "Sports", "ACHARIYA cadets receiving a trophy at a national day parade"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016147/img-6994_cc0wv5.webp", "Blindfolded Silambam", "5 Arts", "A blindfolded student performing with fire torches"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016153/photo-8-2_blbyah.webp", "Group Meditation", "5 Arts", "ACHARIYA students meditating together in a campus corridor"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796020833/lean-canvas-session_ez2ewk.webp", "Start-up Session", "Learning", "Working through a Lean Canvas on an interactive board"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796030937/think-room-1_gfe9ds.webp", "Think Room", "Learning"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032153/library-students-reading_axmqgm.webp", "Library", "Learning", "Students reading at long tables in an ACHARIYA library"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016146/img-6936_enrslk.webp", "Kalam's World Record Attempt", "Learning", "ACHARIYA students taking part in the Kalam's World Record attempt"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016147/img-7024_m8axgq.webp", "Blindfolded Cup Stacking", "Learning", "A blindfolded student behind a tall pyramid of cups"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016147/img-7107_tytyra.webp", "Seed Art", "Learning", "A young child beside a large Santa Claus artwork"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016148/img-9388_fkmbuh.webp", "Patience and Focus", "Learning", "An ACHARIYA student sorting tiny pieces on a tray"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016155/wa-2026-11-02-at-2-02-26-pm_ef9f5w.webp", "Montessori Activities", "Learning", "Teachers guiding young children through sorting activities"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016155/wa-2026-11-02-at-1-59-02-pm_tezcza.webp", "Play Area", "Learning", "The indoor play area at Aklavya International Play School"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016154/photo-080a8513_rrqtak.webp", "Student Exhibition", "Learning", "An ACHARIYA student explaining her models at a school exhibition"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016149/photo-0w7a9785_jw9kcg.webp", "Thinking Caps", "Learning", "ACHARIYA students presenting the six coloured thinking caps"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016150/photo-0w7a9789_zmwpnr.webp", "Project Display", "Learning", "ACHARIYA students standing behind their project display"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016151/photo-10-6_xaovmv.webp", "Vegetable Day", "Learning", "Young ACHARIYA children around a table of vegetable cut-outs"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796030612/aklavya-international-school_vuazbf.webp", "Aklavya International School", "Campuses"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016146/erode_bp8pje.webp", "ACHARIYA Siksha Mandir, Erode", "Campuses", "The ACHARIYA campus building at Erode"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016146/ettimadai_cgl7v1.webp", "ASM Western Ghats International, Ettimadai", "Campuses", "An aerial view of the ACHARIYA campus at Ettimadai"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016145/dsc01194_vx6i8h.webp", "Morning Assembly", "Campuses", "Students gathered for the morning assembly in a campus courtyard"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016155/wa-2026-11-02-at-1-59-01-pm_z0qkhi.webp", "Aklavya International Play School", "Campuses", "The entrance of Aklavya International Play School"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016151/aasc_c7jl5z.webp", "ACHARIYA Arts and Science College", "Campuses", "The ACHARIYA Arts and Science College building"),
  p("https://res.cloudinary.com/y2q2jsq0/image/upload/v1796016144/acet_ss6xtu.webp", "ACHARIYA College of Engineering and Technology", "Campuses", "The ACHARIYA College of Engineering and Technology building"),
];
const GROUPS = ["Celebrations", "Sports", "5 Arts", "Learning", "Campuses"];

export default function GalleryPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Gallery", path: PATH }])} />
      <JsonLd data={webPageSchema({ title: String(metadata.title), description: String(metadata.description), path: String(metadata.alternates?.canonical), type: "CollectionPage" })} />
      <JsonLd data={imageGallerySchema({ name: "Life at ACHARIYA in Pictures", description: String(metadata.description), path: PATH, images: PHOTOS.map((p) => ({ src: p.src, caption: p.alt })) })} />
      <AboutHero label="Media" title="Gallery" subtitle="Life at ACHARIYA in Pictures" current="Gallery" photo="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033426/banner-gallery_bo8swq.webp" photoPosition="object-[62%_50%]" />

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

      <PageFaqs path={PATH} />
      <EnrolCTA />
    </main>
  );
}
