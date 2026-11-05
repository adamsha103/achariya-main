import React from "react";
import Image from "next/image";
import { Sprout, Puzzle, BookOpen, GraduationCap, Users } from "lucide-react";

// Import Student Images
import wow1 from "@/assets/images/students/Mont-2.webp";
import wow2 from "@/assets/images/students/primarygirl.webp";
import wow3 from "@/assets/images/students/Middle.webp";
import wow4 from "@/assets/images/students/Higher.webp";

// Import Background Image
import bgImage from "@/assets/images/bg/123755-bg.webp";


export interface WondersOfTheWorldItem {
  id: number;
  title: string;
  subtitle: string;
  ageLimit: string;
  image: any;
}

export interface WondersOfTheWorldProps {
  smallTag?: string;
  title?: string;
  subtitle?: string;
  align?: "left" | "center" | "right";

  // Customizable color fields (accept Tailwind CSS classes or custom strings)
  titleColor?: string;
  subtitleColor?: string;
  tagColor?: string;
  ageColor?: string;
  bgCardColor?: string;

  // Custom items list to make the component highly reusable
  items?: WondersOfTheWorldItem[];
}

const DEFAULT_ITEMS: WondersOfTheWorldItem[] = [
  {
    id: 1,
    title: "WOW 1",
    subtitle:"World of Wonders",
    ageLimit: "3 years to 5 years",
    image: wow1,
  },
  {
    id: 2,
    title: "WOW 2",
    subtitle: "Working out Wonders",
    ageLimit: "6 years to 10 years",
    image: wow2,
  },
  {
    id: 3,
    title: "WOW 3",
    subtitle: "Worthy of Wonders",
    ageLimit: "11 years to 13 years",
    image: wow3,
  },
  {
    id: 4,
    title: "WOW 4",
    subtitle: "Wonders of the World",
    ageLimit: "14 years to 17 years",
    image: wow4,
  },
];

// Per-card colour themes (cycle if more than four items are passed in)
const THEMES = [
  { band: "from-[color:var(--home-red-light,#b3262c)] to-[color:var(--home-red-dark,#7a0f14)]", ring: "ring-[color:var(--home-red-light,#b3262c)]", sub: "text-white/90", icon: Sprout, iconTone: "text-[color:var(--home-red,#98141a)]", glow: "#e0444a" },
  { band: "from-[#ffd23a] to-[#f59e0b]", ring: "ring-[#ffc93c]", sub: "text-[#9a3b00]", icon: Puzzle, iconTone: "text-[#f04e23]", glow: "#ffc93c" },
  { band: "from-[#7bd34a] to-[#2f9e2f]", ring: "ring-[#6cc644]", sub: "text-white/90", icon: BookOpen, iconTone: "text-[#2f9e2f]", glow: "#6cc644" },
  { band: "from-[#b04ce0] to-[#6d1fb0]", ring: "ring-[#a64bd8]", sub: "text-white/90", icon: GraduationCap, iconTone: "text-[#7c3ea1]", glow: "#b04ce0" },
];

const toTitleCase = (s: string) => s.replace(/\b\w/g, (c) => c.toUpperCase());

const WondersOfTheWorld = ({ items }: WondersOfTheWorldProps) => {
  const displayItems = items || DEFAULT_ITEMS;

  return (
    <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top,#1f2a6e_0%,#14183a_70%)] pt-14 sm:pt-20 pb-24 sm:pb-32">
      {/* Faint classroom doodles in the background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12] bg-cover bg-center mix-blend-luminosity"
        style={{ backgroundImage: `url(${bgImage.src})` }}
        aria-hidden="true"
      />

      <div className="relative site-container">
        {/* Heading */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 sm:w-14 rounded-full bg-brand-gold" />
            <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-white">Explore Our</span>
            <span className="h-[2px] w-10 sm:w-14 rounded-full bg-brand-gold" />
          </div>
          <h2 className="mt-3 font-heading font-black uppercase text-3xl sm:text-5xl tracking-tight text-white">
            Wonders of <span className="text-brand-gold">the World</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/85 font-medium">
            Nurturing children through key developmental milestones from early years to secondary graduation.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayItems.map((wow, i) => {
            const t = THEMES[i % THEMES.length];
            return (
              // Each card floats in turn; the outer wrapper is left free for the scroll entrance
              <div key={wow.id}>
              <div className="wow-float h-full" style={{ animationDelay: `${i * -1.25}s` }}>
              <div
                style={{ ["--wow-glow" as string]: t.glow }}
                className={`group relative h-full rounded-3xl bg-white p-1.5 ring-4 ${t.ring} shadow-[0_20px_40px_-18px_rgba(0,0,0,0.6)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_50px_8px_var(--wow-glow)]`}
              >
                <div className="relative overflow-hidden rounded-[20px]">
                  <div className="relative aspect-[4/4.2] w-full overflow-hidden">
                    <Image
                      src={wow.image}
                      alt={`${wow.title}: ${wow.subtitle}`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>

                  {/* Coloured band with the stage icon overlapping the photo */}
                  <div className={`relative -mt-6 rounded-t-[28px] bg-gradient-to-b ${t.band} px-4 pt-11 pb-5 text-center`}>
                    <span className={`absolute left-1/2 -top-8 -translate-x-1/2 w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-lg ring-4 ring-white/60 transition-transform duration-300 group-hover:scale-110 ${t.iconTone}`}>
                      <t.icon size={28} strokeWidth={2.2} />
                    </span>
                    <h3 className="font-heading font-black text-2xl text-white tracking-wide drop-shadow-sm">{wow.title}</h3>
                    <p className={`mt-0.5 text-sm font-semibold ${t.sub}`}>{wow.subtitle}</p>
                    <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs sm:text-sm font-bold text-[#14183a] shadow-sm">
                      <Users size={15} /> {toTitleCase(wow.ageLimit)}
                    </span>
                  </div>
                </div>
              </div>
              </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Gold and white curves along the bottom */}
      <svg className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-14 sm:h-20" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 40C300 84 520 90 760 74S1200 20 1440 34V90H0Z" fill="#fad000" />
        <path d="M0 60C320 92 540 94 790 82S1230 46 1440 56V90H0Z" fill="#ffffff" />
      </svg>
    </section>
  );
};

export default WondersOfTheWorld;
