import Image from "@/components/ui/SmartImage";
import { MapPin } from "lucide-react";
import { pageSerif } from "@/components/about/PageHero";
import SectionHeading from "@/components/academics/curriculum/SectionHeading";

// Content from page 25 of the ACHARIYA prospectus
const SCHOOLS = [
  ["ACHARIYA Siksha Mandir", "Puducherry"],
  ["ACHARIYA Bala Siksha Mandir", "Puducherry"],
  ["Aklavya International School", "Puducherry"],
  ["ACHARIYA Sri Sampourna Vidyalayam", "Puducherry"],
  ["ACHARIYA Vijay Vikas", "Perundurai"],
  ["ACHARIYA Western Ghats", "Ettimadai"],
  ["ACHARIYA Indu International", "Erode"],
  ["ACHARIYA Indian Public School", "Dharmapuri"],
];

const VALUES = [
  "The development of the whole person, physically, spiritually, intellectually, morally, socially and emotionally, in a supportive and caring community.",
  "Mutual respect, observed by staff and pupils alike.",
  "The right of each pupil to be happy.",
  "The right of each pupil to be themselves.",
  "The right of each pupil to feel secure.",
  "Equality of opportunities.",
];

const AIMS = [
  "A home away from home, where boarders enjoy growing up, with supportive relationships between boarders, school and parents.",
  "To develop the whole person, and prepare each boarder for their future lives beyond school.",
  "To promote the total development of students' personalities, so they can shoulder any responsibility with Discipline, Courage, Kindness, Sensitivity and Integrity.",
  "To provide the conditions for boarders to develop their intellectual talents through well-structured and well-observed prep, with support from the hostel warden, tutors and caretakers, and an atmosphere conducive to academic work.",
  "To ensure that boarders develop the skills necessary to organise both their academic and extra-curricular lives.",
  "To cultivate qualities of leadership, the ability to work as a team, and responsibility for self, others and the environment.",
];

function Bullets({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className={`flex gap-3 text-sm leading-relaxed ${dark ? "text-white/90" : "text-slate-700"}`}>
          <span className="mt-[7px] w-2 h-2 shrink-0 rotate-45 bg-[#c9962c]" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ResidentialSchools() {
  return (
    <section id="residential-schools" className={`founder-page ${pageSerif.variable} py-8 lg:py-14 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_60%,#f9f1e1_100%)] scroll-mt-36`}>
      <div className="site-container">
        <SectionHeading label="Boarding at ACHARIYA">
          Residential <span className="text-[#98141a]">Schools</span>
        </SectionHeading>

        <div className="mt-8 lg:mt-10 grid lg:grid-cols-2 gap-6 lg:gap-10 items-center">
          <ul className="grid sm:grid-cols-2 gap-3">
            {SCHOOLS.map(([name, place]) => (
              <li key={name} className="flex items-start gap-3 rounded-2xl bg-white ring-1 ring-[#ecdfc6] p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:ring-[#c9962c]">
                <span className="w-9 h-9 shrink-0 rounded-full flex items-center justify-center bg-[radial-gradient(circle_at_35%_28%,#27306f,#14183a_75%)] ring-2 ring-[#e8b531] text-[#f0cf7a]">
                  <MapPin size={15} aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-bold text-sm leading-snug text-[#14183a]">{name}</span>
                  <span className="block mt-0.5 text-xs font-bold uppercase tracking-wider text-[#98141a]">{place}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="group rounded-3xl p-[5px] prem-sheen relative bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)] shadow-[0_28px_50px_-28px_rgba(120,80,0,0.75)]">
            <div className="relative aspect-[618/318] overflow-hidden rounded-[calc(1.5rem-5px)]">
              <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015739/residential-campuses_cnkiit.webp" alt="ACHARIYA residential school campuses and buildings" fill sizes="(min-width: 1024px) 45vw, 92vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
          </div>
        </div>

        <div className="mt-8 grid md:grid-cols-2 gap-5">
          <div className="rounded-3xl bg-[radial-gradient(ellipse_at_20%_0%,#b3262c_0%,#98141a_45%,#7a0f14_100%)] p-5 sm:p-7">
            <h3 className="font-bold text-xl text-white">Our Values</h3>
            <p className="mt-1 mb-4 text-sm text-white/85">As a happy, purposeful community, ACHARIYA residential schools are based on:</p>
            <Bullets items={VALUES} dark />
          </div>
          <div className="rounded-3xl bg-[radial-gradient(ellipse_at_20%_0%,#2a3270_0%,#14183a_60%,#0e1130_100%)] p-5 sm:p-7">
            <h3 className="font-bold text-xl text-white">Boarding Aims and Objectives</h3>
            <span className="mt-2 mb-4 block h-[3px] w-12 rounded-full bg-gradient-to-r from-[#fff0a8] to-[#c9962c]" aria-hidden="true" />
            <Bullets items={AIMS} dark />
          </div>
        </div>
      </div>
    </section>
  );
}
