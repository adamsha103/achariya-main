import Image from "next/image";
import Link from "next/link";
import { BusFront, Cctv, ChevronRight, HeartPulse, ShieldCheck, Sparkles, Utensils } from "lucide-react";
import SectionHeading from "@/components/academics/curriculum/SectionHeading";
import {
  AUDITORIUM, CAFETERIA_PHOTOS, CENTRE_OF_EXCELLENCE, ENRICHING_LAB, HEALTH_EQUIPMENT, HEALTH_PHOTO, HEALTH_TEXT, HOSTEL_PHOTOS, ICT_LAB, JUMP_LINKS, OTHER_CAMPUSES, PILLARS,
  PUDUCHERRY_CAMPUSES, RESIDENTIAL_FACILITIES, RESIDENTIAL_MORE, SECURITY, SPORTS_FACILITIES, THINK_PHOTOS, THINK_SKILLS, TRANSPORT_PHOTOS, TRANSPORT_POINTS, TRANSPORT_TEXT, type Photo,
} from "@/data/infrastructure";
import introPhoto from "@/assets/images/campus/TT-Building.webp";

const CREAM = "bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_60%,#f9f1e1_100%)]";
const NAVY = "bg-[radial-gradient(ellipse_at_20%_0%,#2a3270_0%,#14183a_60%,#0e1130_100%)] text-white";
const MAROON = "bg-[radial-gradient(ellipse_at_12%_0%,#b3262c_0%,#98141a_42%,#7a0f14_100%)] text-white";

// A photo that fills its box, so every photo in a row has the same height
function PhotoBox({ photo, className = "", sizes = "(min-width: 1024px) 25vw, 50vw" }: { photo: Photo; className?: string; sizes?: string }) {
  return (
    <figure className={`group relative overflow-hidden rounded-2xl bg-[#14183a] ring-1 ring-[#c9962c]/50 shadow-[0_18px_32px_-22px_rgba(60,30,0,0.8)] ${className}`}>
      <Image src={photo.src} alt={photo.alt} fill sizes={sizes} className={`object-cover ${photo.position ?? "object-center"} transition-transform duration-700 group-hover:scale-105`} />
      {photo.label && (
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0e1130]/95 via-[#0e1130]/70 to-transparent px-3 pt-8 pb-2.5 text-white">
          <span className="block font-bold text-sm leading-snug">{photo.label}</span>
          {photo.note && <span className="block mt-0.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#f0cf7a]">{photo.note}</span>}
        </figcaption>
      )}
    </figure>
  );
}

// One large photo with the rest beside it, all fitting the same fixed height on wide screens
function Mosaic({ photos }: { photos: Photo[] }) {
  const small = photos.length === 3 ? "lg:col-span-2" : "";
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 gap-3 lg:h-[460px]">
      {photos.map((photo, i) => (
        <PhotoBox
          key={photo.src}
          photo={photo}
          sizes={i === 0 ? "(min-width: 1024px) 50vw, 94vw" : "(min-width: 1024px) 25vw, 47vw"}
          className={i === 0 ? "col-span-2 lg:row-span-2 aspect-[3/2] lg:aspect-auto" : `aspect-[4/3] lg:aspect-auto ${small}`}
        />
      ))}
    </div>
  );
}

function Bullets({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className={`flex gap-3 text-sm sm:text-[15px] leading-relaxed ${dark ? "text-white/90" : "text-slate-700"}`}>
          <span className={`mt-[7px] w-2 h-2 shrink-0 rotate-45 ${dark ? "bg-[#e8b531]" : "bg-[#c9962c]"}`} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item, i) => (
        <span key={item} style={{ "--i": i } as React.CSSProperties} className="cur-chip rounded-full bg-[#fbf3e2] ring-1 ring-[#e6cf9a] px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-[#14183a]">
          {item}
        </span>
      ))}
    </div>
  );
}

export function InfrastructureIntro() {
  return (
    <section className={`py-8 sm:py-12 ${CREAM}`}>
      <div className="site-container grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
        <div>
          <SectionHeading label="State-of-the-Art Campuses" align="left">
            Infrastructure <span className="text-[#98141a]">&amp; Facilities</span>
          </SectionHeading>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-700">
            Achariya&apos;s infrastructure blends world-class facilities with Indian values, offering serene, green and secure campuses
            designed to inspire learning and holistic growth. We believe that the environment is the third teacher.
          </p>
          <ul className="mt-5 space-y-2.5">
            {PILLARS.map((pillar) => (
              <li key={pillar} className="flex gap-3 items-start font-semibold text-sm sm:text-base leading-snug text-[#14183a]">
                <Sparkles size={17} className="mt-0.5 shrink-0 text-[#c9962c]" aria-hidden="true" />
                <span>{pillar}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="group rounded-3xl p-[5px] bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)] shadow-[0_28px_50px_-28px_rgba(120,80,0,0.75)]">
          <div className="relative aspect-[3/2] overflow-hidden rounded-[calc(1.5rem-5px)]">
            <Image src={introPhoto} alt="Aerial view of an Achariya campus" fill preload sizes="(min-width: 1024px) 45vw, 92vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
        </div>
      </div>
      <nav aria-label="On this page" className="site-container mt-8 flex flex-wrap justify-center gap-2">
        {JUMP_LINKS.map((link) => (
          <a key={link.href} href={link.href} className="rounded-full bg-white ring-1 ring-[#e6cf9a] px-4 py-2 text-xs sm:text-sm font-bold text-[#14183a] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#14183a] hover:text-[#f0cf7a]">
            {link.label}
          </a>
        ))}
      </nav>
    </section>
  );
}

export function Campuses() {
  return (
    <section id="campuses" className="pb-12 sm:pb-20 pt-4 bg-[#f9f1e1] scroll-mt-36">
      <div className="site-container">
        <SectionHeading label="Where We Learn">
          Our <span className="text-[#98141a]">Campuses</span>
        </SectionHeading>
        <h3 className="mt-8 font-bold text-xl sm:text-2xl text-[#14183a]">Our Puducherry Campus</h3>
        <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {PUDUCHERRY_CAMPUSES.map((photo) => (
            <PhotoBox key={photo.src} photo={photo} className="aspect-[4/3]" />
          ))}
        </div>
        <h3 className="mt-8 font-bold text-xl sm:text-2xl text-[#14183a]">Across South India</h3>
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {OTHER_CAMPUSES.map((photo) => (
            <PhotoBox key={photo.src} photo={photo} sizes="(min-width: 1024px) 20vw, 47vw" className="aspect-[4/3] last:col-span-2 sm:last:col-span-1" />
          ))}
        </div>
      </div>
    </section>
  );
}

export function ThinkRooms() {
  const [main, ...rest] = THINK_PHOTOS;
  return (
    <section id="think-rooms" className={`py-12 sm:py-20 scroll-mt-36 ${NAVY}`}>
      <div className="site-container">
        <SectionHeading label="Where Children Learn to Think" dark>
          Think <span className="text-[#f0cf7a]">Rooms</span>
        </SectionHeading>
        <div className="mt-10 grid lg:grid-cols-12 gap-5 lg:gap-8">
          <div className="lg:col-span-5 flex flex-col gap-3">
            <PhotoBox photo={main} sizes="(min-width: 1024px) 40vw, 94vw" className="aspect-[4/3] lg:aspect-auto lg:flex-1" />
            <div className="grid grid-cols-2 gap-3">
              {rest.map((photo) => (
                <PhotoBox key={photo.src} photo={photo} className="aspect-[3/2]" />
              ))}
            </div>
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3">
            {THINK_SKILLS.map((skill) => (
              <div key={skill.title} className="sm:last:col-span-2 rounded-2xl bg-white/[0.06] ring-1 ring-white/15 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:ring-[#e8b531] hover:bg-white/[0.1]">
                <h3 className="font-bold text-base sm:text-lg text-[#f0cf7a]">{skill.title}</h3>
                <p className="mt-1 text-[13px] sm:text-sm leading-relaxed text-white/85">{skill.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Labs() {
  return (
    <section id="labs" className={`py-12 sm:py-20 scroll-mt-36 ${CREAM}`}>
      <div className="site-container space-y-10 sm:space-y-14">
        <div>
          <SectionHeading label="Hands-On Learning">
            Enriching <span className="text-[#98141a]">Lab</span>
          </SectionHeading>
          <div className="mt-8"><Mosaic photos={ENRICHING_LAB} /></div>
        </div>
        <div>
          <SectionHeading label="Digital Learning">
            ICT <span className="text-[#98141a]">Lab</span>
          </SectionHeading>
          <div className="mt-8"><Mosaic photos={ICT_LAB} /></div>
        </div>
      </div>
    </section>
  );
}

export function Auditorium() {
  return (
    <section id="auditorium" className={`py-12 sm:py-20 scroll-mt-36 ${MAROON}`}>
      <div className="site-container">
        <SectionHeading label="Where We Come Together" dark>
          The <span className="text-[#f2cf63]">Auditorium</span>
        </SectionHeading>
        <div className="mt-8"><Mosaic photos={AUDITORIUM} /></div>
      </div>
    </section>
  );
}

export function CentreOfExcellence() {
  return (
    <section id="centre-of-excellence" className={`py-12 sm:py-20 scroll-mt-36 ${CREAM}`}>
      <div className="site-container">
        <SectionHeading label="WOW Academy">
          Centre of <span className="text-[#98141a]">Excellence</span>
        </SectionHeading>
        <div className="mt-8"><Mosaic photos={CENTRE_OF_EXCELLENCE} /></div>
      </div>
    </section>
  );
}

export function SportsInfrastructure() {
  return (
    <section id="sports-infrastructure" className={`py-12 sm:py-20 scroll-mt-36 ${NAVY}`}>
      <div className="site-container">
        <SectionHeading label="Courts & Fields" dark>
          Sports <span className="text-[#f0cf7a]">Infrastructure</span>
        </SectionHeading>
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {SPORTS_FACILITIES.map((photo) => (
            <PhotoBox key={photo.src} photo={photo} className="aspect-[3/2]" />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/campus-life/sports" className="inline-flex items-center gap-1 text-sm font-bold text-[#f0cf7a] hover:text-white transition-colors">
            Explore sports at Achariya <ChevronRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function CardTitle({ icon: Icon, children }: { icon: typeof HeartPulse; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-11 h-11 shrink-0 rounded-full flex items-center justify-center bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_50%,#b57f12_100%)] text-[#14183a]">
        <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
      </span>
      <h3 className="font-bold text-xl sm:text-2xl text-[#14183a]">{children}</h3>
    </div>
  );
}

export function HealthAndSafety() {
  const card = "rounded-3xl bg-white ring-1 ring-[#ecdfc6] p-5 sm:p-7 shadow-[0_20px_40px_-34px_rgba(120,80,0,0.8)]";
  return (
    <section id="health-safety" className={`py-12 sm:py-20 scroll-mt-36 ${CREAM}`}>
      <div className="site-container">
        <SectionHeading label="Care on Campus">
          Health, Food <span className="text-[#98141a]">&amp; Safety</span>
        </SectionHeading>

        <div className={`mt-8 grid lg:grid-cols-2 gap-6 items-center ${card}`}>
          <PhotoBox photo={HEALTH_PHOTO} sizes="(min-width: 1024px) 45vw, 90vw" className="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[340px]" />
          <div>
            <CardTitle icon={HeartPulse}>Health Centre</CardTitle>
            <div className="mt-4 space-y-3 text-sm sm:text-[15px] leading-relaxed text-slate-700">
              {HEALTH_TEXT.map((text) => <p key={text}>{text}</p>)}
            </div>
            <h4 className="mt-4 font-bold text-xs uppercase tracking-[0.16em] text-[#98141a]">Specialized Equipment</h4>
            <div className="mt-2.5"><Chips items={HEALTH_EQUIPMENT} /></div>
          </div>
        </div>

        <div className={`mt-5 grid lg:grid-cols-2 gap-6 items-center ${card}`}>
          <div>
            <CardTitle icon={Utensils}>School Cafeteria</CardTitle>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-slate-700">
              The school cafeteria is designed to make dining a comfortable and enjoyable experience for students, and serves a variety of
              cuisines and meals which are healthy and nourishing.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {CAFETERIA_PHOTOS.map((photo) => <PhotoBox key={photo.src} photo={photo} className="aspect-[3/2]" />)}
          </div>
        </div>

        <div className="mt-5 grid md:grid-cols-2 gap-5">
          {SECURITY.map((item, i) => (
            <div key={item.title} className={`${card} flex flex-col`}>
              <PhotoBox photo={item.photo} sizes="(min-width: 768px) 45vw, 90vw" className="aspect-[16/9]" />
              <div className="mt-5"><CardTitle icon={i === 0 ? ShieldCheck : Cctv}>{item.title}</CardTitle></div>
              <p className="mt-3 mb-3 text-sm sm:text-[15px] leading-relaxed text-slate-700">{item.intro}</p>
              <Bullets items={item.items} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SchoolTransport() {
  const [main, ...rest] = TRANSPORT_PHOTOS;
  return (
    <section id="school-transport" className={`py-12 sm:py-20 scroll-mt-36 ${MAROON}`}>
      <div className="site-container">
        <SectionHeading label="Safe Journeys" dark>
          School <span className="text-[#f2cf63]">Transport</span>
        </SectionHeading>
        <div className="mt-8 grid lg:grid-cols-2 gap-6 lg:gap-10 items-stretch">
          <div className="flex flex-col gap-3">
            <PhotoBox photo={main} sizes="(min-width: 1024px) 45vw, 94vw" className="aspect-[3/2] lg:aspect-auto lg:flex-1" />
            <div className="grid grid-cols-2 gap-3">
              {rest.map((photo) => <PhotoBox key={photo.src} photo={photo} className="aspect-[3/2]" />)}
            </div>
          </div>
          <div>
            <span className="inline-flex items-center gap-2.5 rounded-full bg-white/10 ring-1 ring-[#f2cf63]/50 px-4 py-2 font-bold text-sm">
              <BusFront size={18} className="text-[#f2cf63]" aria-hidden="true" /> Our Own Fleet of 100 Buses
            </span>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-white/90">{TRANSPORT_TEXT}</p>
            <div className="mt-5"><Bullets items={TRANSPORT_POINTS} dark /></div>
            <Link href="/campus-life/transport" className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-[#f2cf63] hover:text-white transition-colors">
              More about transport <ChevronRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Residential() {
  return (
    <section id="residential" className={`py-12 sm:py-20 scroll-mt-36 ${CREAM}`}>
      <div className="site-container">
        <SectionHeading label="A Home Away from Home">
          Residential <span className="text-[#98141a]">Facilities</span>
        </SectionHeading>
        <div className="mt-8"><Mosaic photos={HOSTEL_PHOTOS} /></div>
        <div className="mt-4 grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
          {RESIDENTIAL_FACILITIES.map((photo) => (
            <PhotoBox key={photo.src} photo={photo} sizes="(min-width: 1024px) 20vw, 47vw" className="aspect-[4/3] last:col-span-2 lg:last:col-span-1" />
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          {RESIDENTIAL_MORE.map((item) => (
            <span key={item} className="inline-flex items-center gap-2 rounded-full bg-[#14183a] px-4 py-2 text-xs sm:text-sm font-bold text-white">
              <Sparkles size={15} className="text-[#f0cf7a]" aria-hidden="true" /> {item}
            </span>
          ))}
        </div>
        <div className="mt-6 text-center">
          <Link href="/campus-life/hostel#residential-schools" className="inline-flex items-center gap-1 text-sm font-bold text-[#98141a] hover:text-[#14183a] transition-colors">
            See our residential schools <ChevronRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function InfrastructureCTA() {
  return (
    <section className={`py-12 sm:py-16 ${MAROON}`}>
      <div className="site-container text-center">
        <h2 className="font-bold uppercase text-2xl sm:text-4xl tracking-wide">
          See Our Campus <span className="text-[#f2cf63]">for Yourself</span>
        </h2>
        <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base text-white/90 leading-relaxed">Visit your nearest Achariya campus and walk through the classrooms, labs and grounds.</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <Link href="/#find-campuses" className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-b from-[#f6dc8f] to-[#c9962c] ring-1 ring-[#fff0b8]/60 text-[#14183a] font-bold text-sm px-7 py-3.5 shadow-[0_10px_22px_-8px_rgba(60,0,0,0.7)]">
            Find Your Campus <ChevronRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg ring-1 ring-white/85 hover:bg-white/10 text-white font-bold text-sm px-7 py-3.5 transition-colors">
            Enquire Now <ChevronRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
