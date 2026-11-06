import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Music, Paintbrush, Trophy, UsersRound, type LucideIcon } from "lucide-react";
import montessoriPoster from "@/assets/images/banners-and-poster/New-International-Montessori-Poster-08-02.webp";
import { CLUBS, HPE_HUB, HPE_OBJECTIVES, HPE_OUTCOMES, ICSE_STATS, MUSIC_DANCE, SPORTS, SPORTS_LEARNING, SPORTS_OBJECTIVES } from "@/data/curriculum";
import SectionHeading from "./SectionHeading";

const JUMP_LINKS = [
  { label: "5 H Curriculum", href: "#five-h" },
  { label: "Every Stage", href: "#stages" },
  { label: "ICSE / ISC", href: "#icse" },
  { label: "Physical Education", href: "#physical-education" },
  { label: "Sports", href: "#sports" },
  { label: "Music, Arts & Clubs", href: "#arts" },
];

function GoldFrame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`group rounded-3xl p-[5px] bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)] shadow-[0_28px_50px_-28px_rgba(120,80,0,0.75)] ${className}`}>{children}</div>;
}

function Bullets({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className={`flex gap-3 text-sm leading-relaxed ${dark ? "text-white/85" : "text-slate-700"}`}>
          <span className={`mt-[7px] w-2 h-2 shrink-0 rotate-45 ${dark ? "bg-[#e8b531]" : "bg-[#c9962c]"}`} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Chips({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item, i) => (
        <span key={item} style={{ "--i": i } as React.CSSProperties} className={`cur-chip rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-semibold ring-1 ${dark ? "bg-white/[0.08] ring-[#e3b64a]/50 text-white" : "bg-[#fbf3e2] ring-[#e6cf9a] text-[#14183a]"}`}>
          {item}
        </span>
      ))}
    </div>
  );
}

export function CurriculumIntro() {
  return (
    <section className="py-10 sm:py-16 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_60%,#f9f1e1_100%)]">
      <div className="site-container grid lg:grid-cols-12 gap-8 lg:gap-14 items-center">
        <div className="lg:col-span-7">
          <SectionHeading label="Academic Curriculum" align="left">
            Nurturing Excellence <span className="text-[#98141a]">Across All Stages</span>
          </SectionHeading>
          <p className="mt-4 text-sm sm:text-base font-semibold leading-relaxed text-[#14183a]">
            A carefully designed academic pathway from formative years to career readiness.
          </p>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
            Achariya&apos;s academic systems focus on multiple intelligence capabilities, customized learning paths and deep domain
            coaching to mold children into global leaders of tomorrow.
          </p>
          <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-2">
            {JUMP_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="rounded-full bg-white ring-1 ring-[#e6cf9a] px-4 py-2 text-xs sm:text-sm font-bold text-[#14183a] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#14183a] hover:text-[#f0cf7a]">
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        <GoldFrame className="lg:col-span-5 w-full max-w-[440px] mx-auto">
          <div className="relative aspect-square overflow-hidden rounded-[calc(1.5rem-5px)]">
            <Image src={montessoriPoster} alt="Enroll a child in the truly intelligent school poster" fill preload sizes="(min-width: 1024px) 34vw, 90vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
        </GoldFrame>
      </div>
    </section>
  );
}

export function IcseCampus() {
  return (
    <section id="icse" className="py-12 sm:py-20 bg-[radial-gradient(ellipse_at_12%_0%,#b3262c_0%,#98141a_42%,#7a0f14_100%)] text-white scroll-mt-36">
      <div className="site-container grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
        <div>
          <SectionHeading label="Empowering Curriculum" dark align="left">
            ICSE / ISC <span className="text-[#f2cf63]">Campus</span>
          </SectionHeading>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/90">
            Aklavya is an institution for holistic development and excellence. It imparts education at two levels, Primary and
            Secondary, with an innovatively structured curriculum for the overall development of the students.
          </p>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-white/90">
            The school curriculum is based on the ICSE System. Special emphasis is laid on the physical and mental development of
            the child and on character building. Physical education is an inseparable part of the curriculum. Students are familiarized
            with global advancements in the fields of Science, Economics, Politics and Human Relations, and with institutions such
            as the UNO, WHO and IMF. The structured curriculum is of international standards and really global in character.
          </p>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-white/90">
            The experts identify the inherent abilities of the students to the best possible extent. Appropriate logical practices
            are administered to overcome any shortcomings.
          </p>
        </div>
        <div>
          <GoldFrame>
            <div className="relative aspect-[695/237] overflow-hidden rounded-[calc(1.5rem-5px)]">
              <Image src="/images/curriculum/icse-students.webp" alt="Aklavya ICSE students standing with their books on campus" fill sizes="(min-width: 1024px) 45vw, 92vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
          </GoldFrame>
          <div className="mt-4 grid sm:grid-cols-3 gap-3">
            {ICSE_STATS.map((stat) => (
              <div key={stat} className="flex items-center justify-center rounded-2xl bg-white/10 ring-1 ring-[#f2cf63]/50 px-3 py-4 text-center font-bold text-sm leading-snug text-white transition-colors duration-300 hover:bg-white/20">
                {stat}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Seven points evenly spaced around the Health & Physical Education hub
const hubPoint = (i: number) => {
  const angle = ((-90 + (i * 360) / HPE_HUB.length) * Math.PI) / 180;
  return { x: Number((50 + 39 * Math.cos(angle)).toFixed(2)), y: Number((50 + 39 * Math.sin(angle)).toFixed(2)) };
};

export function PhysicalEducation() {
  return (
    <section id="physical-education" className="py-12 sm:py-20 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_60%,#f9f1e1_100%)] scroll-mt-36">
      <div className="site-container">
        <SectionHeading label="Enriching Curriculum">
          Health &amp; <span className="text-[#98141a]">Physical Education</span>
        </SectionHeading>

        <div className="mt-10 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 relative mx-auto w-full max-w-[380px] aspect-square">
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" aria-hidden="true">
              {HPE_HUB.map((item, i) => {
                const p = hubPoint(i);
                return <line key={item} x1="50" y1="50" x2={p.x} y2={p.y} stroke="#c9962c" strokeWidth="0.5" />;
              })}
            </svg>
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[32%] aspect-square rounded-full flex items-center justify-center text-center px-1 text-[10px] sm:text-xs font-bold leading-tight text-[#f0cf7a] bg-[radial-gradient(circle_at_35%_28%,#27306f,#14183a_75%)] ring-[3px] ring-[#e8b531] shadow-[0_0_30px_rgba(232,181,49,0.4)]">
              Health &amp; Physical Education
            </span>
            {HPE_HUB.map((item, i) => {
              const p = hubPoint(i);
              return (
                <span key={item} style={{ left: `${p.x}%`, top: `${p.y}%` }} className="absolute -translate-x-1/2 -translate-y-1/2 w-[27%]">
                  <span style={{ "--i": i } as React.CSSProperties} className="cur-chip flex items-center justify-center min-h-9 rounded-xl border-2 border-white bg-[linear-gradient(140deg,#b3262c_0%,#98141a_60%,#7a0f14_100%)] px-1 py-1.5 text-center text-[10px] sm:text-[11px] font-bold leading-tight text-white shadow-[0_10px_18px_-10px_rgba(120,0,8,0.9)]">
                    {item}
                  </span>
                </span>
              );
            })}
          </div>
          <div className="lg:col-span-8 grid md:grid-cols-2 gap-4">
            <div className="rounded-3xl bg-white ring-1 ring-[#ecdfc6] p-5 sm:p-7 shadow-[0_20px_40px_-34px_rgba(120,80,0,0.8)]">
              <h3 className="font-bold text-xl text-[#14183a]">The Objectives</h3>
              <span className="mt-2 mb-4 block h-[3px] w-12 rounded-full bg-gradient-to-r from-[#fff0a8] to-[#c9962c]" aria-hidden="true" />
              <Bullets items={HPE_OBJECTIVES} />
            </div>
            <div className="rounded-3xl bg-[radial-gradient(ellipse_at_20%_0%,#2a3270_0%,#14183a_60%,#0e1130_100%)] p-5 sm:p-7 shadow-[0_20px_40px_-30px_rgba(20,24,58,0.9)]">
              <h3 className="font-bold text-xl text-white">Contents &amp; Learning Outcomes</h3>
              <span className="mt-2 mb-4 block h-[3px] w-12 rounded-full bg-gradient-to-r from-[#fff0a8] to-[#c9962c]" aria-hidden="true" />
              <Bullets items={HPE_OUTCOMES} dark />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function MultiSport() {
  return (
    <section id="sports" className="py-12 sm:py-20 bg-[radial-gradient(ellipse_at_20%_0%,#2a3270_0%,#14183a_60%,#0e1130_100%)] text-white scroll-mt-36">
      <div className="site-container">
        <SectionHeading label="Enriching Curriculum" dark>
          Multi Sport <span className="text-[#f0cf7a]">Activities</span>
        </SectionHeading>

        <GoldFrame className="mt-8 sm:mt-10">
          <div className="relative aspect-[2/1] sm:aspect-[1391/272] overflow-hidden rounded-[calc(1.5rem-5px)]">
            <Image src="/images/curriculum/sports-strip.webp" alt="Achariya students climbing, hurdling, sprinting and marching at a stadium sports meet" fill sizes="(min-width: 1320px) 1280px, 94vw" className="object-cover object-[70%_50%] transition-transform duration-700 group-hover:scale-[1.03]" />
          </div>
        </GoldFrame>

        <div className="mt-8">
          <h3 className="flex items-center gap-2 font-bold text-xl">
            <Trophy size={20} className="text-[#f0cf7a]" aria-hidden="true" /> {SPORTS.length} Sports to Choose From
          </h3>
          <div className="mt-4">
            <Chips items={SPORTS} dark />
          </div>
        </div>

        <div className="mt-8 grid md:grid-cols-2 gap-4">
          <div className="rounded-3xl bg-white/[0.06] ring-1 ring-white/15 p-5 sm:p-7">
            <h3 className="font-bold text-xl text-[#f0cf7a]">The Objectives</h3>
            <div className="mt-4"><Bullets items={SPORTS_OBJECTIVES} dark /></div>
          </div>
          <div className="rounded-3xl bg-white/[0.06] ring-1 ring-white/15 p-5 sm:p-7">
            <h3 className="font-bold text-xl text-[#f0cf7a]">What Students Learn</h3>
            <div className="mt-4"><Bullets items={SPORTS_LEARNING} dark /></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ArtCard({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl bg-white ring-1 ring-[#ecdfc6] p-5 sm:p-6 shadow-[0_20px_40px_-34px_rgba(120,80,0,0.8)] transition-all duration-300 hover:-translate-y-1 hover:ring-[#c9962c]">
      <div className="flex items-center gap-3">
        <span className="w-11 h-11 shrink-0 rounded-full flex items-center justify-center bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_50%,#b57f12_100%)] text-[#14183a]">
          <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
        </span>
        <h3 className="font-bold text-xl text-[#14183a]">{title}</h3>
      </div>
      <div className="mt-3 text-sm leading-relaxed text-slate-700">{children}</div>
    </div>
  );
}

export function ArtsAndClubs() {
  return (
    <section id="arts" className="py-12 sm:py-20 bg-[#fbf7f0] scroll-mt-36">
      <div className="site-container">
        <SectionHeading label="Enriching Curriculum">
          Music, Arts <span className="text-[#98141a]">&amp; Clubs</span>
        </SectionHeading>

        <div className="mt-10 grid lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <GoldFrame className="lg:col-span-5">
            <div className="relative aspect-[734/690] overflow-hidden rounded-[calc(1.5rem-5px)]">
              <Image src="/images/curriculum/music-veena.webp" alt="An Achariya student playing the veena, with students on the keyboard and guitar" fill sizes="(min-width: 1024px) 40vw, 92vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
          </GoldFrame>
          <div className="lg:col-span-7 space-y-4">
            <ArtCard icon={Music} title="Music & Dance">
              <p>
                Students are given maximum exposure to develop their musical intelligence. Every day, an hour&apos;s special training is
                given based on their choice of musical instrument, with ten instruments to choose from. Expert artists train the
                children in both dance and music, Classical and Western. The school also has its own school band, orchestrated by students.
              </p>
              <div className="mt-3"><Chips items={MUSIC_DANCE} /></div>
            </ArtCard>
            <ArtCard icon={Paintbrush} title="Arts & Craft">
              <p>
                The artistic skills of the children are groomed from a very early stage in the Montessori education system. Students
                get more exposure and opportunities to develop their special and visual intelligence. Art and craft are a part of the
                curriculum at all levels, and students also get special training in mind mapping to understand concepts clearly in all subjects.
              </p>
              <Link href="/beyond-academics/five-arts" className="mt-3 inline-flex items-center gap-1 font-bold text-[#98141a] hover:text-[#14183a] transition-colors">
                Explore the Top 5 Arts <ChevronRight size={16} aria-hidden="true" />
              </Link>
            </ArtCard>
            <ArtCard icon={UsersRound} title="Club Activities">
              <p>Club activities are conducted during school hours to cater to the varied interests of the students. Clubs include:</p>
              <div className="mt-3"><Chips items={CLUBS} /></div>
            </ArtCard>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CurriculumCTA() {
  return (
    <section className="bg-[radial-gradient(ellipse_at_12%_0%,#b3262c_0%,#98141a_42%,#7a0f14_100%)] text-white py-12 sm:py-16">
      <div className="site-container text-center">
        <span className="inline-block rounded-full bg-white/10 ring-1 ring-white/25 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#f2cf63]">Admissions Open 2026 - 2027</span>
        <h2 className="mt-4 font-bold uppercase text-2xl sm:text-4xl tracking-wide">
          Enroll Your Child <span className="text-[#f2cf63]">at Achariya</span>
        </h2>
        <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base text-white/90 leading-relaxed">
          Experience the power of multiple intelligence based learning and give your child a foundation for lifelong success.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <Link href="/#find-campuses" className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-b from-[#f6dc8f] to-[#c9962c] ring-1 ring-[#fff0b8]/60 text-[#14183a] font-bold text-sm px-7 py-3.5 shadow-[0_10px_22px_-8px_rgba(60,0,0,0.7)]">
            Book a Campus Tour <ChevronRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg ring-1 ring-white/85 hover:bg-white/10 text-white font-bold text-sm px-7 py-3.5 transition-colors">
            Enquire Now <ChevronRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
