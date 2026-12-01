import Script from "next/script";
import Hero from "@/components/home/Hero";
import NewsTicker from "@/components/home/NewsTicker";
import AchariyaInNumbers from "@/components/home/AchariyaInNumbers";
import CampusFinder from "@/components/home/CampusFinder";
import WhyAchariyaReasons from "@/components/home/WhyAchariyaReasons";
import LiveAndLearn from "@/components/home/LiveAndLearn";
import AcademicsOverview, { RocketLane } from "@/components/home/AcademicsOverview";
import HolisticAndBeyond from "@/components/home/HolisticAndBeyond";
import ChiefMentorMessage from "@/components/home/ChiefMentorMessage";
import AchievementsHighlights from "@/components/home/AchievementsHighlights";
import StudentsJourney from "@/components/home/StudentsJourney";
// Existing sections, kept after the brief sections
import WondersOfTheWorld from "@/components/home/WondersOfTheWorld";
import StandpointsWheel from "@/components/home/Standpoints";
import CoreValuesSection from "@/components/home/CoreValues";
import OurPartners from "@/components/home/OurPartners";
import Faq from "@/components/home/Faq";
import ConnectSection from "@/components/home/ConnectSection";
import BrandLogos from "@/components/home/BrandLogos";
import FiveArts from "@/components/home/FiveArtsShowcase";
import JsonLd from "@/components/seo/JsonLd";
import BannerImageSchema from "@/components/seo/BannerImageSchema";
import VideoSchema from "@/components/seo/VideoSchema";
import { campusesSchema } from "@/lib/campusSchema";
import {
  HOME_FAQ_SCHEMA,
  HOME_LOCAL_BUSINESS_SCHEMA,
  HOME_ORGANIZATION_SCHEMA,
  HOME_SITE_NAVIGATION_SCHEMA,
  HOME_WEBSITE_SCHEMA,
} from "@/data/homeSchemas";
import { pageMeta, webPageSchema } from "@/lib/seo";
import ScrollEnter from "@/components/ui/ScrollEnter";

export const metadata = pageMeta({
  title: "ACHARIYA | Schools & Colleges in Puducherry & Tamil Nadu",
  description:
    "ICSE, CBSE and State Board schools and career-focused colleges across Puducherry and Tamil Nadu since 2000. Admissions open for 2027–28.",
  path: "/",
});

// Homepage order follows the "Website Flow" brief: trust is built first,
// and the admission enquiry form comes last.
export default function Home() {
  return (
    <main className="flex-1 flex flex-col">
      {/* Home page structured data: SiteNavigation, Organization, LocalBusiness, WebSite, FAQ */}
      <Script id="microsoft-clarity" strategy="afterInteractive">
        {`(function(c,l,a,r,i,t,y){
  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "zm3l3ne988");`}
      </Script>
      <JsonLd data={HOME_SITE_NAVIGATION_SCHEMA} />
      <JsonLd data={HOME_ORGANIZATION_SCHEMA} />
      <JsonLd data={HOME_LOCAL_BUSINESS_SCHEMA} />
      <JsonLd data={HOME_WEBSITE_SCHEMA} />
      <JsonLd data={HOME_FAQ_SCHEMA} />
      <BannerImageSchema src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033437/og-achariya_mxsshj.webp" width={1200} height={630} title="ACHARIYA World Class Education" subtitle="Students learning together at an ACHARIYA campus" />
      <JsonLd data={campusesSchema()} />
      <VideoSchema page="/" />
      <JsonLd data={webPageSchema({ title: String(metadata.title), description: String(metadata.description), path: "/", about: ["Schools in Puducherry", "Schools in Tamil Nadu", "CBSE, ICSE and State Board schools", "Colleges"] })} />
      <ScrollEnter />
      <Hero
        title="ACHARIYA World Class Education"
        subtitle="Admissions open for the academic year 2027–28. Empowering Minds. Enriching Lives."
        btnText="Find Campuses"
        btnLink="#find-campuses"
      />

      {/* Latest news ticker */}
      <NewsTicker />

      {/* ACHARIYA in numbers (counts up on scroll) */}
      <AchariyaInNumbers />

      {/* Find your campus: Schools / Colleges tabs, filters and results popup */}
      <CampusFinder />

      {/* Why ACHARIYA, journey, academics, holistic + beyond */}
      <WhyAchariyaReasons />
      <ConnectSection />
      <ChiefMentorMessage />
      {/* The rocket flies across both of these sections */}
      <div className="relative">
        <LiveAndLearn />
        <AcademicsOverview />
        <RocketLane />
      </div>
      <HolisticAndBeyond />
      <FiveArts />

      {/* Founder & Chief Mentor (follows the proof above) */}

      {/* Proof: achievements, campuses, testimonials, events */}
      <AchievementsHighlights />
      {/* Wonders of the World sits just above ACHARIYA Values */}
      <WondersOfTheWorld />
      <StandpointsWheel />
      <CoreValuesSection />
      <StudentsJourney />

      {/* Existing sections */}
      <OurPartners />
      <Faq />
      <BrandLogos />

    </main>
  );
}
