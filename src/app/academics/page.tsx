import Image from "@/components/ui/SmartImage";
import { Atom, BookOpen, Brain, Coins, Compass, Crown, GraduationCap, Library, Sparkles, Star, UserCheck } from "lucide-react";
import { pageSerif } from "@/components/about/PageHero";
import SectionHeading from "@/components/academics/curriculum/SectionHeading";
import { CurriculumCTA } from "@/components/academics/curriculum/CurriculumSections";
import { CreamSection } from "@/components/beyond-academics/PremiumKit";
import GroupCardsBand from "@/components/beyond-academics/GroupCardsBand";
import JsonLd from "@/components/seo/JsonLd";
import PremiumHero from "@/components/ui/PremiumHero";
import Reveal from "@/components/ui/Reveal";
import type { SubPageGroup } from "@/data/subPages";
import { pageMeta } from "@/lib/seo";
import {
  ACADEMICS_BREADCRUMB_SCHEMA,
  ACADEMICS_FAQ_SCHEMA,
  ACADEMICS_ITEM_LIST_SCHEMA,
  ACADEMICS_PAGE_SCHEMA,
} from "@/data/academicsSchemas";
import PageFaqs from "@/components/seo/PageFaqs";
import { assetImg } from "@/data/assetImages";

const overviewImg = assetImg("academics/overview-building-confident-learners.webp");

const PATH = "/academics";

export const metadata = pageMeta({
  title: "ACHARIYA Academics | Building Confident & Skilled Learners",
  description:
    "Explore ACHARIYA academics: MI-based methodology, the curriculum, WOW Schooling, faculty, library, advanced laboratories, ICON Academy, JAIHO, MI Way and WOW in Me.",
  path: PATH,
});

// Every Academics page, shown as photo cards in the same style as the sub-pages
const ACADEMICS_GROUP: SubPageGroup = {
  label: "Academics",
  href: PATH,
  main: { label: "Academics", href: PATH },
  pages: [
    { slug: "methods-and-learning-styles", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014573/card-methodology_zjocc4.webp", label: "Methodology & Learning", text: "The Truly Intelligent Schooling: BMIT brain-map profiling and the ACHARIYA XYZ – 3D Method awaken academic, creative and inner intelligence." },
    { slug: "curriculum", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014569/card-curriculum_e3hakq.webp", label: "Curriculum", text: "Stage-wise programmes from Preschool to High School, preparing students for logical and creative problem-solving." },
    { slug: "wow-schooling", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014574/card-wow-schooling_k5xnsm.webp", label: "WOW Schooling", text: "3C Practices, 3D Education, the ICAN to ICON Life Blueprint, Energy to Expression and the journey from KG to Grade 12." },
    { slug: "influential-factors", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014571/card-influential-factors_gtihnw.webp", label: "Influential Factors", text: "Empowering and enriching strategies, impact creation and results that build proactive support and constant progression." },
    { slug: "faculty", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014570/card-faculty_yu8ogp.webp", label: "Faculty", text: "Lifelong mentors, value carriers and torchbearers of transformation, many with us for over two decades." },
    { slug: "library", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014572/card-library_epffqt.webp", label: "Library", text: "A genre-diverse physical library, a digital library, and a curated Classroom Library in every classroom." },
    { slug: "advanced-laboratories", label: "Advanced Laboratories", text: "Science, computer and innovation labs where learning is hands-on." },
    { slug: "academic-initiatives/icon-academy", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032015/tile-icon-academy_vf6gto.webp", label: "ICON Academy", text: "ACHARIYA's flagship initiative for nurturing the multiple intelligences of every student, and the Dasavadhani Club." },
    { slug: "academic-initiatives/jaiho", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032015/tile-jaiho_wjqmms.webp", label: "JAIHO", text: "Journey to Achieve, Inspire, Harness Opportunities: nurturing entrepreneurship and financial intelligence." },
    { slug: "academic-initiatives/miway", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032015/tile-miway_djbaps.webp", label: "MI Way", text: "The proprietary MiWay curriculum, developed with MIWAY Publishing around MI principles." },
    { slug: "academic-initiatives/wow-in-me", image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032015/tile-wow-in-me_hyzzfh.webp", label: "WOW in Me", text: "Helping every child find and celebrate the WOW within." },
  ],
};

const ICONS = {
  "methods-and-learning-styles": Compass,
  curriculum: BookOpen,
  "wow-schooling": Star,
  "influential-factors": Sparkles,
  faculty: UserCheck,
  library: Library,
  "advanced-laboratories": Atom,
  "academic-initiatives/icon-academy": Crown,
  "academic-initiatives/jaiho": Coins,
  "academic-initiatives/miway": Brain,
  "academic-initiatives/wow-in-me": GraduationCap,
};

export default function AcademicsPage() {
  return (
    <main className={`founder-page flex-1 ${pageSerif.variable}`}>
      <JsonLd data={ACADEMICS_PAGE_SCHEMA} />
      <JsonLd data={ACADEMICS_BREADCRUMB_SCHEMA} />
      <JsonLd data={ACADEMICS_ITEM_LIST_SCHEMA} />
      <JsonLd data={ACADEMICS_FAQ_SCHEMA} />
      <PremiumHero title="Academics" subtitle="Building Confident & Skilled Learners" />

      <CreamSection flow id="academics-intro">
        <div className="site-container grid lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          <Reveal className="lg:col-span-7">
            <SectionHeading label="Academic Core" align="left">
              Building Confident &amp; <span className="text-[#98141a]">Skilled Learners</span>
            </SectionHeading>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-700">
              ACHARIYA World Class Education stands at the forefront of innovative pedagogy, integrating <strong className="text-[#14183a]">Multiple Intelligence (MI) theory</strong> and <strong className="text-[#14183a]">Brain Mapping Intelligence Tests (BMIT)</strong> to tailor education to each student&apos;s unique cognitive profile. This personalized approach ensures that learners are not only academically proficient but also emotionally and socially adept.
            </p>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
              Central to ACHARIYA&apos;s academic framework is the proprietary <strong className="text-[#14183a]">MiWay curriculum</strong>, developed in collaboration with <strong className="text-[#14183a]">MIWAY Publishing</strong>, with a team of dedicated educators trained in MI methodologies, positioning ACHARIYA as a leader in delivering holistic and future-ready education.
            </p>
          </Reveal>
          <Reveal from="right" className="lg:col-span-5 w-full max-w-[440px] mx-auto">
            <div className="group rounded-3xl p-[5px] bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_35%,#a86a05_60%,#f6d77a_100%)] shadow-[0_24px_48px_-26px_rgba(120,60,0,0.7)]">
              <div className="relative aspect-square overflow-hidden rounded-[calc(1.5rem-5px)]">
                <Image src={overviewImg} alt="ACHARIYA students giving a thumbs up on campus" fill preload sizes="(min-width: 1024px) 34vw, 90vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
            </div>
          </Reveal>
        </div>
        {/* Gold drawing of the campus along the bottom of the section */}
        <div className="site-container mt-6 lg:mt-8" aria-hidden="true">
          <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014576/strip-campus-gold_ldov92.webp" alt="" width={1236} height={359} sizes="(min-width: 640px) 440px, 82vw" className="mx-auto w-[82%] max-w-[380px] sm:max-w-[440px] h-auto drop-shadow-[0_10px_16px_rgba(150,100,10,0.22)]" />
        </div>
      </CreamSection>

      <GroupCardsBand
        id="academics-pages"
        group={ACADEMICS_GROUP}
        icons={ICONS}
        art={
          <>
            {/* Gold drawings from the design at both sides (desktop only) */}
            <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014563/art-cap-books_vuubiq.webp" alt="" width={700} height={455} sizes="130px" style={{ animationDelay: "0s" }} className="hidden xl:block pointer-events-none absolute aw-float left-[5%] top-[9%] w-28 h-auto drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]" aria-hidden="true" />
            <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014565/art-open-book_nxsvqq.webp" alt="" width={700} height={463} sizes="130px" style={{ animationDelay: "-1.2s" }} className="hidden xl:block pointer-events-none absolute sg-bob left-[5%] top-[36%] w-28 h-auto drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]" aria-hidden="true" />
            <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014566/art-pencil-cup_cwwhsv.webp" alt="" width={700} height={944} sizes="130px" style={{ animationDelay: "-2s" }} className="hidden xl:block pointer-events-none absolute aw-float left-[6%] top-[60%] w-[4.5rem] h-auto drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]" aria-hidden="true" />
            <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014564/art-globe-books_bfoldm.webp" alt="" width={700} height={661} sizes="130px" style={{ animationDelay: "-0.8s" }} className="hidden xl:block pointer-events-none absolute sg-bob left-[5%] top-[80%] w-24 h-auto drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]" aria-hidden="true" />
            <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014564/art-medal_ukpxsm.webp" alt="" width={700} height={680} sizes="130px" style={{ animationDelay: "0s" }} className="hidden xl:block pointer-events-none absolute aw-float right-[3%] top-[9%] w-24 h-auto drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]" aria-hidden="true" />
            <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014564/art-cap-pencils_fjsura.webp" alt="" width={700} height={578} sizes="130px" style={{ animationDelay: "-1s" }} className="hidden xl:block pointer-events-none absolute sg-bob right-[2.5%] top-[36%] w-28 h-auto drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]" aria-hidden="true" />
            <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014567/art-trophy-books_nh5azl.webp" alt="" width={700} height={685} sizes="130px" style={{ animationDelay: "-1.8s" }} className="hidden xl:block pointer-events-none absolute aw-float right-[3%] top-[62%] w-24 h-auto drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]" aria-hidden="true" />
          </>
        }
        footer={<Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014577/strip-campus-night_xajy6j.webp" alt="" width={1240} height={358} sizes="(min-width: 640px) 440px, 82vw" className="mx-auto mt-6 lg:mt-8 w-[82%] max-w-[380px] sm:max-w-[440px] h-auto drop-shadow-[0_0_20px_rgba(240,191,60,0.32)]" aria-hidden="true" />}
        title={<>Explore Our <span className="bg-[linear-gradient(180deg,#ffe28a_0%,#f0bf3c_60%,#d99a1c_100%)] bg-clip-text text-transparent">Academics</span></>}
      />

      <PageFaqs path={PATH} includeSchema={false} />
      {/* Gold drawing of the domed campus building, leading into the enrolment band */}
      <div className="bg-[linear-gradient(180deg,#fffdf8_0%,#fbf3e2_100%)] pt-6 lg:pt-8" aria-hidden="true">
        <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014575/strip-campus-dome_d1jyqi.webp" alt="" width={1227} height={595} sizes="(min-width: 640px) 380px, 76vw" className="mx-auto block w-[76%] max-w-[320px] sm:max-w-[380px] h-auto drop-shadow-[0_10px_16px_rgba(150,100,10,0.22)]" />
      </div>
      <CurriculumCTA />
    </main>
  );
}
