import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { ChevronRight, Music, Paintbrush, Trophy, UsersRound, type LucideIcon } from "lucide-react";
import { CLUBS, HPE_HUB, HPE_OBJECTIVES, HPE_OUTCOMES, ICSE_STATS, MUSIC_DANCE, SPORTS, SPORTS_LEARNING, SPORTS_OBJECTIVES } from "@/data/curriculum";
import SectionHeading from "./SectionHeading";
import { Band, CreamSection, RedMedal } from "@/components/beyond-academics/PremiumKit";
import { StageArt } from "@/components/beyond-academics/StageArt";
import EnrolCTA from "@/components/awards/EnrolCTA";

function GoldFrame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`group rounded-3xl p-[5px] prem-sheen relative bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)] shadow-[0_28px_50px_-28px_rgba(120,80,0,0.75)] ${className}`}>{children}</div>;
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
    <CreamSection flow id="cur-intro">
      <div className="site-container grid lg:grid-cols-12 gap-8 lg:gap-14 items-center">
        <div className="lg:col-span-7">
          <SectionHeading label="Academic Curriculum" align="left">
            Nurturing Excellence <span className="text-[#98141a]">Across All Stages</span>
          </SectionHeading>
          <p className="mt-4 text-sm sm:text-base font-semibold leading-relaxed text-[#14183a]">
            A carefully designed academic pathway from formative years to career readiness.
          </p>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
            ACHARIYA&apos;s academic systems focus on multiple intelligence capabilities, customized learning paths and deep domain
            coaching to mold children into global leaders of tomorrow.
          </p>
        </div>
        <GoldFrame className="lg:col-span-5 w-full max-w-[440px] mx-auto">
          <div className="relative aspect-square overflow-hidden rounded-[calc(1.5rem-5px)]">
            <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796014234/nurturing-excellence-all-stages_xtyiwt.webp" alt="ACHARIYA students of every stage, from pre-primary to college, on campus" fill preload sizes="(min-width: 1024px) 34vw, 90vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
        </GoldFrame>
      </div>
    </CreamSection>
  );
}

export function IcseCampus() {
  return (
    <Band id="icse" tone="maroon">
      <StageArt tone="medal" kind="book" className="sg-bob left-[3%] top-[16%] w-16 h-16" delay="0s" />
      <StageArt tone="medal" kind="cap" className="aw-float left-[4%] top-[66%] w-16 h-16" delay="-1.4s" />
      <StageArt tone="medal" kind="pencil" className="sg-swing right-[4%] top-[16%] w-14 h-14" delay="-0.6s" />
      <StageArt tone="medal" kind="abacus" className="sg-bob right-[3%] top-[66%] w-14 h-14" delay="-2s" />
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
              <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015736/icse-students_c4iwdc.webp" alt="Aklavya ICSE students standing with their books on campus" fill sizes="(min-width: 1024px) 45vw, 92vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
          </GoldFrame>
          <div className="mt-4 grid sm:grid-cols-3 gap-3">
            {ICSE_STATS.map((stat) => (
              <div key={stat} className="flex items-center justify-center rounded-2xl border-[1.5px] border-[#f0c35a] bg-white/[0.08] px-3 py-4 text-center font-bold text-sm leading-snug text-white shadow-[0_0_20px_rgba(240,191,60,0.3),inset_0_0_14px_rgba(240,191,60,0.12)] transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.14]">
                {stat}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Band>
  );
}

// Seven points evenly spaced around the Health & Physical Education hub
const hubPoint = (i: number) => {
  const angle = ((-90 + (i * 360) / HPE_HUB.length) * Math.PI) / 180;
  return { x: Number((50 + 39 * Math.cos(angle)).toFixed(2)), y: Number((50 + 39 * Math.sin(angle)).toFixed(2)) };
};

export function PhysicalEducation() {
  return (
    <CreamSection flow id="physical-education">
      <StageArt tone="medal" kind="shield" className="aw-float left-[3%] top-[30%] w-14 h-14" delay="0s" />
      <StageArt tone="medal" kind="football" className="sg-roll left-[4%] top-[70%] w-14 h-14" delay="-1s" />
      <StageArt tone="medal" kind="aid" className="sg-bob right-[3%] top-[30%] w-14 h-14" delay="-0.5s" />
      <StageArt tone="medal" kind="trophy" className="aw-float right-[4%] top-[70%] w-14 h-14" delay="-1.8s" />
      <div className="site-container">
        <SectionHeading label="Enriching Curriculum">
          Health &amp; <span className="text-[#98141a]">Physical Education</span>
        </SectionHeading>

        <div className="mt-8 lg:mt-10 grid lg:grid-cols-12 gap-8 items-center">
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
            <div className="rounded-3xl bg-[linear-gradient(180deg,#fffdf8_0%,#fbf0da_100%)] ring-[1.5px] ring-[#e8b531] p-5 sm:p-7 shadow-[0_0_20px_rgba(240,191,60,0.25),0_20px_40px_-30px_rgba(120,80,0,0.8)] transition-all duration-300 hover:-translate-y-1">
              <h3 className="font-bold text-xl sm:text-2xl text-[#14183a]" style={{ fontFamily: "var(--font-founder), serif" }}>The Objectives</h3>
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
    </CreamSection>
  );
}

export function MultiSport() {
  return (
    <Band id="sports">
      <StageArt tone="medal" kind="football" className="sg-roll left-[3%] top-[14%] w-16 h-16" delay="0s" />
      <StageArt tone="medal" kind="trophy" className="aw-float left-[4%] top-[62%] w-16 h-16" delay="-1.5s" />
      <StageArt tone="medal" kind="basketball" className="sg-bounce right-[4%] top-[14%] w-16 h-16" delay="-0.6s" />
      <StageArt tone="medal" kind="hockey" className="sg-swing right-[4%] top-[60%] w-20 h-20" delay="-1s" />
      <div className="site-container">
        <SectionHeading label="Enriching Curriculum" dark>
          Multi Sport <span className="text-[#f0cf7a]">Activities</span>
        </SectionHeading>

        <GoldFrame className="mt-8 sm:mt-10">
          <div className="relative aspect-[2/1] sm:aspect-[1712/392] overflow-hidden rounded-[calc(1.5rem-5px)]">
            <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015740/sports-strip-new_w3ttnq.webp" alt="ACHARIYA students taking part in a range of sports" fill sizes="(min-width: 1320px) 1280px, 94vw" className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]" />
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
          <div className="rounded-3xl border-[1.5px] border-[#f0c35a] bg-[linear-gradient(170deg,rgba(255,255,255,0.10)_0%,rgba(40,30,90,0.35)_100%)] p-5 sm:p-7 shadow-[0_0_26px_rgba(240,191,60,0.3),inset_0_0_18px_rgba(240,191,60,0.12)] transition-all duration-300 hover:-translate-y-1">
            <h3 className="font-bold text-xl text-[#f0cf7a]">The Objectives</h3>
            <div className="mt-4"><Bullets items={SPORTS_OBJECTIVES} dark /></div>
          </div>
          <div className="rounded-3xl border-[1.5px] border-[#f0c35a] bg-[linear-gradient(170deg,rgba(255,255,255,0.10)_0%,rgba(40,30,90,0.35)_100%)] p-5 sm:p-7 shadow-[0_0_26px_rgba(240,191,60,0.3),inset_0_0_18px_rgba(240,191,60,0.12)] transition-all duration-300 hover:-translate-y-1">
            <h3 className="font-bold text-xl text-[#f0cf7a]">What Students Learn</h3>
            <div className="mt-4"><Bullets items={SPORTS_LEARNING} dark /></div>
          </div>
        </div>
      </div>
    </Band>
  );
}

function ArtCard({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl bg-[linear-gradient(180deg,#fffdf8_0%,#fbf0da_100%)] ring-[1.5px] ring-[#e8b531] p-5 sm:p-6 shadow-[0_0_20px_rgba(240,191,60,0.25),0_20px_40px_-30px_rgba(120,80,0,0.8)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_28px_rgba(240,191,60,0.45)]">
      <div className="flex items-center gap-3">
        <RedMedal icon={Icon} size="w-12 h-12" iconSize={21} />
        <h3 className="font-bold text-xl sm:text-2xl text-[#14183a]" style={{ fontFamily: "var(--font-founder), serif" }}>{title}</h3>
      </div>
      <div className="mt-3 text-sm leading-relaxed text-slate-700">{children}</div>
    </div>
  );
}

export function ArtsAndClubs() {
  return (
    <CreamSection flow id="arts">
      <StageArt tone="medal" kind="notes" className="au-note left-[3%] top-[26%] w-16 h-16" delay="0s" />
      <StageArt tone="medal" kind="masks" className="sg-bob left-[4%] top-[66%] w-16 h-16" delay="-1.4s" />
      <StageArt tone="medal" kind="pencil" className="sg-swing right-[4%] top-[26%] w-14 h-14" delay="-0.6s" />
      <StageArt tone="medal" kind="notes" className="au-note right-[3%] top-[66%] w-14 h-14" delay="-2.2s" />
      <div className="site-container">
        <SectionHeading label="Enriching Curriculum">
          Music, Arts <span className="text-[#98141a]">&amp; Clubs</span>
        </SectionHeading>

        <div className="mt-8 lg:mt-10 grid lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <GoldFrame className="lg:col-span-5">
            <div className="relative aspect-[734/690] overflow-hidden rounded-[calc(1.5rem-5px)]">
              <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015738/music-veena_alwx2l.webp" alt="An ACHARIYA student playing the veena, with students on the keyboard and guitar" fill sizes="(min-width: 1024px) 40vw, 92vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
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
              <Link href="/campus-life/five-arts" className="mt-3 inline-flex items-center gap-1 font-bold text-[#98141a] hover:text-[#14183a] transition-colors">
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
    </CreamSection>
  );
}

export function CurriculumCTA() {
  return <EnrolCTA />;
}
