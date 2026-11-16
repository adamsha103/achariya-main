import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight, Dumbbell, Footprints, Quote, Target, Users, type LucideIcon } from "lucide-react";
import { Medal } from "@/components/home/PremiumParts";
import Reveal from "@/components/ui/Reveal";
import athleticsPhoto from "@/assets/images/sports/sports-1.webp";
import footballPhoto from "@/assets/images/sports/sports-2.webp";
import javelinPhoto from "@/assets/images/sports/sports-3.webp";
import highJumpPhoto from "@/assets/images/sports/sports-4.webp";
import khoKhoPhoto from "@/assets/images/sports/sports-5.webp";
import skatingPhoto from "@/assets/images/sports/sports-7.webp";
import hockeyPhoto from "@/assets/images/sports/sports-9.webp";
import karatePhoto from "@/assets/images/sports/sports-10.webp";
import boxingPhoto from "@/assets/images/sports/sports-11.webp";
import archeryPhoto from "@/assets/images/sports/sports-12.webp";
import tableTennisPhoto from "@/assets/images/sports/sports-13.webp";
import mallakhambPhoto from "@/assets/images/sports/art-2.webp";

// Sports Infrastructure (ACHARIYA core content, "8. Sports Infrastructure")
// The core content also asks for campus-wise facilities (ground size, number of courts, indoor arena, coaches);
// add them here as a fifth card once those details are available.

const SERIF = { fontFamily: "var(--font-founder), serif" };

type Photo = { src: StaticImageData; alt: string; label: string };
type Group = { icon: LucideIcon; title: string; sports: string[]; photos: Photo[]; note?: { text: string; href: string; label: string } };

const GROUPS: Group[] = [
  {
    icon: Footprints,
    title: "Track and Field",
    sports: ["Athletics", "Javelin", "High Jump"],
    photos: [
      { src: athleticsPhoto, label: "Athletics", alt: "ACHARIYA students racing on a running track" },
      { src: javelinPhoto, label: "Javelin", alt: "A student throwing the javelin" },
      { src: highJumpPhoto, label: "High Jump", alt: "A student clearing the high jump bar" },
    ],
  },
  {
    icon: Users,
    title: "Team Games",
    sports: ["Football", "Hockey", "Basketball", "Kho-Kho"],
    photos: [
      { src: footballPhoto, label: "Football", alt: "A student kicking a football on the school ground" },
      { src: hockeyPhoto, label: "Hockey", alt: "A student playing hockey on the field" },
      { src: khoKhoPhoto, label: "Kho-Kho", alt: "Students playing kho-kho" },
    ],
  },
  {
    icon: Target,
    title: "Skill Sports",
    sports: ["Archery", "Roller Skating", "Table Tennis"],
    photos: [
      { src: archeryPhoto, label: "Archery", alt: "Students practising archery with bows" },
      { src: skatingPhoto, label: "Roller Skating", alt: "A student roller skating with a ball" },
      { src: tableTennisPhoto, label: "Table Tennis", alt: "Students playing table tennis" },
    ],
  },
  {
    icon: Dumbbell,
    title: "Martial Arts",
    sports: ["Karate", "Boxing"],
    photos: [
      { src: karatePhoto, label: "Karate", alt: "Two students in karate uniforms practising together" },
      { src: boxingPhoto, label: "Boxing", alt: "Two students sparring with boxing gloves" },
      { src: mallakhambPhoto, label: "Mallakhamb", alt: "A student performing Mallakhamb on the pole" },
    ],
    note: { text: "Alongside Silambam and Mallakhamb from the 5 Arts.", href: "/campus-life/five-arts", label: "Explore the 5 Arts" },
  },
];

export default function SportsFields() {
  return (
    <>
      {/* Introduction */}
      <section id="sports-infrastructure" className="pt-10 pb-12 sm:pt-12 sm:pb-16 scroll-mt-36 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_60%,#f9f1e1_100%)]">
        <div className="site-container">
          <Reveal className="text-center max-w-4xl mx-auto">
            <h2 className="font-bold text-3xl sm:text-5xl leading-tight text-[#14183a]" style={SERIF}>
              Fields of <span className="text-[#98141a]">Focus</span>
            </h2>
            <span className="mt-5 mx-auto flex items-center justify-center gap-2" aria-hidden="true">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#c9962c]" />
              <span className="w-2 h-2 rotate-45 bg-[#c9962c]" />
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#c9962c]" />
            </span>
          </Reveal>

          <div className="mt-10 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <Reveal className="group rounded-3xl p-[3px] bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)] shadow-[0_28px_50px_-26px_rgba(80,40,0,0.7)]">
              <div className="relative aspect-[3/2] overflow-hidden rounded-[calc(1.5rem-3px)]">
                <Image src={athleticsPhoto} alt="ACHARIYA students racing on a stadium running track" fill sizes="(min-width: 1024px) 560px, 92vw" className="object-cover transition-transform duration-[1500ms] group-hover:scale-105" />
                <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent" aria-hidden="true" />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                ACHARIYA campuses are <strong className="font-bold text-[#98141a]">built for movement</strong>. Wide grounds, dedicated
                courts and trained coaches give every child a sport to love and a discipline to grow in.
              </p>
              <p className="mt-4 text-base sm:text-lg text-slate-700 leading-relaxed">
                Sport here is not a break from learning. It is learning – of{" "}
                <strong className="font-bold text-[#98141a]">energy, teamwork and self-discipline</strong>.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* The four groups of sport */}
      <section className="relative overflow-hidden py-12 sm:py-16 text-white bg-[radial-gradient(ellipse_at_20%_0%,#2a3270_0%,#14183a_60%,#0e1130_100%)]">
        {[8, 24, 42, 60, 78, 92].map((x, i) => (
          <span key={x} className="cta-spark pointer-events-none absolute bottom-0 rounded-full bg-[#f2cf63] shadow-[0_0_8px_2px_rgba(242,207,99,0.5)]" style={{ left: `${x}%`, width: 3, height: 3, animationDelay: `${-i * 1.5}s`, animationDuration: `${8 + (i % 3)}s` }} aria-hidden="true" />
        ))}
        <div className="relative site-container grid md:grid-cols-2 gap-6 lg:gap-8">
          {GROUPS.map((g, gi) => (
            <Reveal key={g.title} delay={(gi % 2) * 0.12} className="group rounded-3xl p-[1.5px] bg-[linear-gradient(150deg,#f0cf7a_0%,#8f6c22_45%,#e3b64a_100%)] shadow-[0_24px_44px_-22px_rgba(0,0,0,0.8)] transition-transform duration-300 hover:-translate-y-1.5">
              <div className="relative h-full overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-[linear-gradient(160deg,#242e6b_0%,#161e50_55%,#111840_100%)] p-4 sm:p-5">
                {/* Photos of the sports in this group */}
                <ul className="grid grid-cols-3 gap-2">
                  {g.photos.map((p) => (
                    <li key={p.label} className="group/p relative aspect-[4/5] overflow-hidden rounded-xl ring-1 ring-[#e8b531]/40">
                      <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 190px, 30vw" className="object-cover transition-transform duration-700 group-hover/p:scale-110" />
                      <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(14,17,48,0.85)_100%)]" aria-hidden="true" />
                      <span className="absolute inset-x-0 bottom-0 px-2 pb-1.5 text-center text-[11px] sm:text-xs font-bold text-white">{p.label}</span>
                    </li>
                  ))}
                </ul>
                <div className="px-1 sm:px-2 pt-5 pb-1">
                  <div className="flex items-center gap-3">
                    <Medal icon={g.icon} className="w-12 h-12 shrink-0" iconSize={22} />
                    <h3 className="font-bold text-2xl sm:text-3xl leading-tight" style={SERIF}>{g.title}</h3>
                  </div>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {g.sports.map((s) => (
                      <li key={s} className="rounded-full border border-[#e3b64a]/50 bg-white/[0.07] px-3.5 py-1 text-sm font-semibold transition-colors hover:bg-white/[0.14] hover:border-[#f0cf7a]">{s}</li>
                    ))}
                  </ul>
                  {g.note && (
                    <p className="mt-4 text-sm text-white/85">
                      {g.note.text}{" "}
                      <Link href={g.note.href} className="inline-flex items-center gap-1 font-bold text-[#f0cf7a] hover:text-white transition-colors">
                        {g.note.label} <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </p>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Closing line */}
      <section className="py-14 sm:py-16 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_60%,#f9f1e1_100%)]">
        <Reveal className="site-container">
          <blockquote className="relative mx-auto max-w-3xl rounded-[2rem] bg-[linear-gradient(100deg,#7a0f14_0%,#98141a_45%,#b3262c_100%)] px-8 sm:px-14 py-8 text-center text-white shadow-[0_24px_50px_-24px_rgba(122,15,20,0.9)] ring-2 ring-[#e8b531]/70">
            <Quote className="absolute -top-5 left-8 w-10 h-10 rotate-180 text-[#e8b531] fill-[#e8b531]" aria-hidden="true" />
            <span className="absolute inset-0 overflow-hidden rounded-[2rem] pointer-events-none" aria-hidden="true"><span className="ll-shine absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/20 to-transparent" style={{ animationDelay: "2s" }} /></span>
            <p className="relative text-lg sm:text-2xl italic" style={SERIF}>
              Every champion was once a child who was given a ground. <span className="font-bold text-[#fad000]">At ACHARIYA, every child is given one.</span>
            </p>
          </blockquote>
        </Reveal>
      </section>
    </>
  );
}
