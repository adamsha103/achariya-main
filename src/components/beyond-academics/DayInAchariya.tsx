import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { CtaDecor } from "@/components/ui/Premium";
import { BedDouble, BookOpen, Bus, ChevronRight, Dumbbell, GraduationCap, Sparkles, Sunrise, type LucideIcon } from "lucide-react";
import journeyPhoto from "@/assets/images/transports/Transport-2.webp";
import meditationPhoto from "@/assets/images/art-elements/medi.webp";
import classroomPhoto from "@/assets/images/labs/Lab-4.webp";
import libraryPhoto from "@/assets/images/library/library-1.webp";
import artsPhoto from "@/assets/images/sports/art-4.webp";
import homewardPhoto from "@/assets/images/transports/Transport-1.webp";
import hostelPhoto from "@/assets/images/hostel/Hostel-1.webp";

type Step = {
  time: string;
  title: string;
  text: string;
  icon: LucideIcon;
  photo: StaticImageData;
  alt: string;
  link?: { label: string; href: string };
};

// Parts of the day rather than clock times, because timetables differ between campuses and grades.
// Every activity here is taken from the site's own Transport, Methodology, Curriculum, 5 Arts and Hostel content.
const STEPS: Step[] = [
  {
    time: "Morning",
    title: "The Journey to Campus",
    text: "The day begins on a GPS-enabled school bus, with a trained driver and a caring attendant on board. Each route has fixed timings and real-time tracking, so the ride to school is calm, secure and parent-friendly.",
    icon: Bus,
    photo: journeyPhoto,
    alt: "Yellow ACHARIYA school buses lined up on a tree-lined campus road",
    link: { label: "About our transport", href: "/campus-life/infrastructure/school-transport" },
  },
  {
    time: "Start of the Day",
    title: "A Calm Beginning",
    text: "Daily rituals like Golden Smile Meditation and WOW Practices set a reflective tone that builds focus and emotional well-being. Rhythmic chants and gratitude practices help children feel settled and ready to learn.",
    icon: Sunrise,
    photo: meditationPhoto,
    alt: "Golden Smile Meditation at ACHARIYA",
    link: { label: "Our methodology", href: "/academics/methods-and-learning-styles" },
  },
  {
    time: "Class Hours",
    title: "Learning in the Classroom",
    text: "Lessons follow the Dasavadani curriculum, which is based on multiple intelligences. Teaching mixes visual, auditory, kinesthetic and experiential learning, so every child has a way in. Circle time gives students room to share and be heard.",
    icon: GraduationCap,
    photo: classroomPhoto,
    alt: "A teacher writing on a smart board in an ACHARIYA classroom",
    link: { label: "Our curriculum", href: "/academics/curriculum" },
  },
  {
    time: "Through the Day",
    title: "Labs and Library",
    text: "Science and robotics labs let students test ideas with their own hands, while the library gives them quiet time to read, research and follow their curiosity.",
    icon: BookOpen,
    photo: libraryPhoto,
    alt: "Students reading and studying together at tables in the school library",
    link: { label: "Visit the library", href: "/academics/library" },
  },
  {
    time: "Active Hours",
    title: "Sports and the 5 Arts",
    text: "Meditation, Mallakhamb, Yoga, Silambam and Chess are part of daily schooling, practised from pre-primary to Grade 12. Together with sports coaching, they build a strong body, a sharp mind and a steady spirit.",
    icon: Dumbbell,
    photo: artsPhoto,
    alt: "Two students practising Silambam with long sticks on the school lawn",
    link: { label: "Explore the 5 Arts", href: "/campus-life/five-arts" },
  },
  {
    time: "End of School",
    title: "Homeward or Hostel",
    text: "Day scholars travel home on the same safe, fixed routes, with an attendant still on board. Hostel students head back to their second home, and their evening begins.",
    icon: Bus,
    photo: homewardPhoto,
    alt: "An ACHARIYA school bus waiting on campus with its door open",
  },
];

const EVENING = [
  { title: "Home-Style Meals", text: "Wholesome, hygienic food curated by nutritionists." },
  { title: "Fitness and Group Games", text: "Physical activity and time with friends." },
  { title: "Meditation and Skill Workshops", text: "A planned routine beyond academics." },
  { title: "Evening Reflections", text: "A quiet close to the day, with caring wardens close by." },
];

function GoldRule() {
  return (
    <div className="flex items-center justify-center gap-3" aria-hidden="true">
      <span className="h-[2px] w-10 sm:w-14 bg-gradient-to-r from-transparent to-[#c9962c]" />
      <span className="w-2 h-2 rotate-45 bg-[#c9962c]" />
      <span className="h-[2px] w-10 sm:w-14 bg-gradient-to-l from-transparent to-[#c9962c]" />
    </div>
  );
}

function PhotoFrame({ photo, alt }: { photo: StaticImageData; alt: string }) {
  return (
    <div className="rounded-3xl p-[5px] prem-sheen relative bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)] shadow-[0_28px_50px_-28px_rgba(120,80,0,0.75)]">
      <div className="relative aspect-[3/2] overflow-hidden rounded-[calc(1.5rem-5px)] bg-[#14183a]">
        <Image src={photo} alt={alt} fill sizes="(min-width: 1024px) 40vw, 92vw" className="object-cover" />
      </div>
    </div>
  );
}

// The school day from the morning bus to the evening at the hostel
export default function DayInAchariya() {
  return (
    <>
      {/* Intro and the timeline of the day */}
      <section className="py-10 sm:py-16 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_60%,#f9f1e1_100%)]">
        <div className="relative site-container">
          <div className="text-center max-w-3xl mx-auto">
            <GoldRule />
            <h2 className="mt-3 font-bold uppercase text-2xl sm:text-4xl tracking-wide text-[#14183a]">
              A Typical <span className="text-[#98141a]">School Day</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-700">
              Here is how a day at ACHARIYA usually unfolds, from the morning bus ride to the evening at the hostel.
              Timings and activities vary by campus and grade.
            </p>
          </div>

          <div className="relative mt-10 sm:mt-14 space-y-10 lg:space-y-16">
            {/* Gold line joining the steps of the day */}
            <span className="hidden lg:block absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[#d4a437] to-transparent" aria-hidden="true" />
            {STEPS.map((step, i) => (
              <article key={step.title} className="relative grid lg:grid-cols-2 gap-5 lg:gap-24 items-center">
                <div className={i % 2 ? "lg:order-last" : ""}>
                  <PhotoFrame photo={step.photo} alt={step.alt} />
                </div>
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#14183a] pl-1.5 pr-4 py-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#f0cf7a]">
                    <span className="w-7 h-7 rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_50%,#b57f12_100%)] text-[#14183a] flex items-center justify-center">
                      <step.icon size={15} strokeWidth={2} aria-hidden="true" />
                    </span>
                    {step.time}
                  </span>
                  <h3 className="mt-4 font-bold text-2xl sm:text-3xl leading-tight text-[#14183a]">{step.title}</h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">{step.text}</p>
                  {step.link && (
                    <Link href={step.link.href} className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#98141a] hover:text-[#14183a] transition-colors">
                      {step.link.label} <ChevronRight size={16} aria-hidden="true" />
                    </Link>
                  )}
                </div>
                {/* Step number on the gold line */}
                <span className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full items-center justify-center bg-[radial-gradient(circle_at_35%_28%,#27306f,#14183a_75%)] ring-[3px] ring-[#e8b531] font-bold text-lg lining-nums text-[#f0cf7a]" aria-hidden="true">
                  {i + 1}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Evening at the hostel */}
      <section className="py-12 sm:py-16 bg-[radial-gradient(ellipse_at_20%_0%,#2a3270_0%,#14183a_60%,#0e1130_100%)] text-white">
        <div className="site-container grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#f0cf7a]">
              <BedDouble size={16} aria-hidden="true" /> For Hostel Students
            </span>
            <h2 className="mt-3 font-bold uppercase text-2xl sm:text-4xl tracking-wide">
              Evening at the <span className="text-[#f0cf7a]">Hostel</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/90">
              After school, hostel life balances learning with personal growth. Peer bonding, emotional care and weekend
              recreation make it joyful and full of memories.
            </p>
            <ul className="mt-6 grid sm:grid-cols-2 gap-x-6 gap-y-4">
              {EVENING.map((item) => (
                <li key={item.title} className="flex gap-3">
                  <Sparkles size={17} className="mt-0.5 shrink-0 text-[#e8b531]" aria-hidden="true" />
                  <span>
                    <span className="block font-bold text-sm sm:text-base">{item.title}</span>
                    <span className="block mt-0.5 text-xs sm:text-sm leading-relaxed text-white/75">{item.text}</span>
                  </span>
                </li>
              ))}
            </ul>
            <Link href="/campus-life/hostel" className="mt-6 inline-flex items-center gap-1 text-sm font-bold text-[#f0cf7a] hover:text-white transition-colors">
              About hostel life <ChevronRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <PhotoFrame photo={hostelPhoto} alt="ACHARIYA hostel building around a central courtyard" />
        </div>
      </section>
    </>
  );
}

export function DayCTA() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_12%_0%,#b3262c_0%,#98141a_42%,#7a0f14_100%)] text-white py-12 sm:py-16">
      <CtaDecor />
      <div className="relative site-container text-center">
        <h2 className="font-bold uppercase text-2xl sm:text-4xl tracking-wide">
          See a Day at ACHARIYA <span className="text-[#f2cf63]">for Yourself</span>
        </h2>
        <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base text-white/90 leading-relaxed">
          Visit your nearest campus, meet the team and ask us anything about school life.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <Link href="/#find-campuses" className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-b from-[#f6dc8f] to-[#c9962c] ring-1 ring-[#fff0b8]/60 text-[#14183a] font-bold text-sm px-7 py-3.5 shadow-[0_10px_22px_-8px_rgba(60,0,0,0.7)]">
            Find Your Campus <ChevronRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg ring-1 ring-white/85 hover:bg-white/10 text-white font-bold text-sm px-7 py-3.5 transition-colors">
            Admission Enquiry <ChevronRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
