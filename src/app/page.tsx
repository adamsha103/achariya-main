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
import OurCampuses from "@/components/home/OurCampuses";
import StudentsJourney from "@/components/home/StudentsJourney";
import EventGallery from "@/components/home/EventGallery";
// Existing sections, kept after the brief sections
import WondersOfTheWorld from "@/components/home/WondersOfTheWorld";
import StandpointsWheel from "@/components/home/Standpoints";
import CoreValuesSection from "@/components/home/CoreValues";
import OurPartners from "@/components/home/OurPartners";
import Faq from "@/components/home/Faq";
import ConnectSection from "@/components/home/ConnectSection";
import BrandLogos from "@/components/home/BrandLogos";
import FiveArts from "@/components/home/FiveArtsShowcase";
import ScrollReveal from "@/components/home/ScrollReveal";

// Homepage order follows the "Website Flow" brief: trust is built first,
// and the admission enquiry form comes last.
export default function Home() {
  return (
    <main className="flex-1 flex flex-col">
      <Hero
        title="ACHARIYA World Class Education"
        subtitle="Admissions open for the academic year 2026-27. Empowering Minds... Enriching Lives."
        btnText="Find Campuses"
        btnLink="#find-campuses"
      />

      {/* Latest news ticker */}
      <NewsTicker />

      {/* Achariya in numbers (counts up on scroll) */}
      <AchariyaInNumbers />

      {/* Find your campus: Schools / Colleges tabs, filters and results popup */}
      <CampusFinder />

      {/* Why Achariya, journey, academics, holistic + beyond */}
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
      <EventGallery />
      <AchievementsHighlights />
      <StudentsJourney />

      {/* Existing sections */}
      <OurCampuses />
      <WondersOfTheWorld />
      <StandpointsWheel />
      <CoreValuesSection />
      <OurPartners />
      <Faq />
      <BrandLogos />

      {/* Headings, cards and gold dividers animate in as they scroll into view */}
      <ScrollReveal />
    </main>
  );
}
