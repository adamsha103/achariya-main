import React from "react";
import Image from "@/components/ui/SmartImage";
import { Sprout, Puzzle, BookOpen, GraduationCap, Users } from "lucide-react";
import { pageSerif } from "@/components/about/PageHero";

// Import Student Images

// Import Background Image
import { bgImage } from "@/lib/bgImage";
import { assetImg } from "@/data/assetImages";

const wow1 = assetImg("students/Mont-2.webp");
const wow2 = assetImg("students/primarygirl.webp");
const wow3 = assetImg("students/wow3-girl.webp");
const wow4 = assetImg("students/wow4-pair.webp");

const wondersBg = assetImg("bg/123755-bg.webp");
// Scroll-in entrance for a card in a row of `cols`: the first swings in from the left, the last from the right,
// the ones between rise from below (see .he-enter in globals.css; ScrollEnter on the page starts each one in view)
const enter = (i: number, cols: number) => `he-enter ${i % cols === 0 ? "he-enter-0" : i % cols === cols - 1 ? "he-enter-2" : "he-enter-1"}`;
const enterDelay = (i: number, cols: number) => ({ animationDelay: `${(i % cols) * 0.12}s` });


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
    ageLimit: "2.5 to 6 Years",
    image: wow1,
  },
  {
    id: 2,
    title: "WOW 2",
    subtitle: "Working Out Wonders",
    ageLimit: "6 to 10 Years",
    image: wow2,
  },
  {
    id: 3,
    title: "WOW 3",
    subtitle: "Worthy of Wonders",
    ageLimit: "11 to 13 Years",
    image: wow3,
  },
  {
    id: 4,
    title: "WOW 4",
    subtitle: "Wonders of the World",
    ageLimit: "14 to 17 Years",
    image: wow4,
  },
];

// Per-card colour themes (cycle if more than four items are passed in)
const THEMES = [
  { band: "from-[color:var(--home-red-light,#b3262c)] to-[color:var(--home-red-dark,#7a0f14)]", title: "text-white", sub: "text-white/90", icon: Sprout, iconTone: "text-[color:var(--home-red,#98141a)]", glow: "#e0444a" },
  { band: "from-[#ffd23a] to-[#f59e0b]", title: "text-[#14183a]", sub: "text-[#4a1d00]", icon: Puzzle, iconTone: "text-[#f04e23]", glow: "#ffc93c" },
  { band: "from-[#7bd34a] to-[#2f9e2f]", title: "text-white", sub: "text-white/90", icon: BookOpen, iconTone: "text-[#2f9e2f]", glow: "#6cc644" },
  { band: "from-[#b04ce0] to-[#6d1fb0]", title: "text-white", sub: "text-white/90", icon: GraduationCap, iconTone: "text-[#7c3ea1]", glow: "#b04ce0" },
];


const WondersOfTheWorld = ({ items }: WondersOfTheWorldProps) => {
  const displayItems = items || DEFAULT_ITEMS;

  return (
    <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top,#1f2a6e_0%,#14183a_70%)] pt-8 lg:pt-14 pb-10 lg:pb-24">
      {/* Faint classroom doodles in the background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12] bg-cover bg-center mix-blend-luminosity"
        style={{ backgroundImage: bgImage(wondersBg, 1600) }}
        aria-hidden="true"
      />

      <div className="relative site-container">
        {/* Heading */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 sm:w-14 bg-gradient-to-r from-transparent to-[#f0cf7a]" />
            <span className="text-[13px] sm:text-[15px] xl:text-base font-extrabold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#f0cf7a]">Explore Our</span>
            <span className="h-[2px] w-10 sm:w-14 bg-gradient-to-l from-transparent to-[#f0cf7a]" />
          </div>
          <h2 className={`text-[1.75rem] sm:text-4xl lg:text-[2.75rem] ${pageSerif.className} mt-2.5 sm:mt-3 font-bold min-[400px]:text-3xl leading-tight tracking-tight text-white`}>
            Wonders of <span className={`${pageSerif.className} bg-[linear-gradient(180deg,#ffe28a_0%,#f0bf3c_60%,#d99a1c_100%)] bg-clip-text text-transparent`}>the World</span>
          </h2>
          <p className="mt-2.5 sm:mt-4 text-[13.5px] sm:text-base text-white/85 font-medium max-w-2xl mx-auto">
            Four stages, one WOW journey &ndash; nurturing every child through each developmental milestone, from the early years to higher secondary.
          </p>
        </div>

        {/* Journey line from WOW 1 to WOW 4: a dot above the centre of each card, arrows between them */}
        <div className="hidden lg:block mt-8" aria-hidden="true">
          <svg data-wave className="w-full h-6 overflow-visible" fill="none">
            <line className="wow-journey" x1="12.5%" x2="87.5%" y1="12" y2="12" stroke="#f0cf7a" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="1 9" />
            {["25%", "50%", "75%"].map((x) => (
              <svg key={x} x={x} y="12" overflow="visible">
                <path d="M-6 -7L3 0L-6 7" stroke="#f0cf7a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ))}
            {["12.5%", "37.5%", "62.5%", "87.5%"].map((x) => (
              <circle key={x} cx={x} cy="12" r="7" fill="#e8b531" stroke="#14183a" strokeWidth="3" />
            ))}
          </svg>
        </div>

        {/* Cards */}
        <div className="mt-6 sm:mt-10 lg:mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {displayItems.map((wow, i) => {
            const t = THEMES[i % THEMES.length];
            return (
              // Each card floats in turn; the outer wrapper is left free for the scroll entrance
              <div style={enterDelay(i, 4)} key={wow.id} className={enter(i, 4)}>
              <div className="wow-float h-full" style={{ animationDelay: `${i * -1.25}s` }}>
              <div
                style={{ ["--wow-glow" as string]: t.glow }}
                className={`group relative h-full rounded-3xl p-[3px] bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)] shadow-[0_20px_40px_-18px_rgba(0,0,0,0.6)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_50px_8px_var(--wow-glow)]`}
              >
                <div className="relative h-full overflow-hidden rounded-[calc(1.5rem-3px)] flex flex-col">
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
                  <div className={`relative flex-1 -mt-5 sm:-mt-6 rounded-t-[22px] sm:rounded-t-[28px] bg-gradient-to-b ${t.band} px-2 sm:px-4 pt-8 sm:pt-11 pb-3.5 sm:pb-5 text-center`}>
                    <span className={`absolute left-1/2 -top-6 sm:-top-8 -translate-x-1/2 w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white flex items-center justify-center shadow-lg ring-4 ring-white/60 transition-transform duration-300 group-hover:scale-110 ${t.iconTone}`}>
                      <t.icon className="w-[22px] h-[22px] sm:w-7 sm:h-7" strokeWidth={2.2} />
                    </span>
                    <h3 className={`font-heading font-black text-lg sm:text-2xl tracking-wide ${t.title}`}>{wow.title}</h3>
                    <p className={`mt-0.5 text-[11.5px] sm:text-sm font-semibold leading-tight ${t.sub}`}>{wow.subtitle}</p>
                    <span className="mt-2.5 sm:mt-4 inline-flex items-center gap-1 sm:gap-2 whitespace-nowrap rounded-full bg-white px-2.5 sm:px-4 lg:px-3 xl:px-4 py-1.5 sm:py-2 text-[10.5px] sm:text-sm lg:text-xs xl:text-sm font-bold text-[#14183a] shadow-sm">
                      <Users className="w-3 h-3 sm:w-[15px] sm:h-[15px]" /> {wow.ageLimit}
                    </span>
                  </div>
                  {/* Band of light crossing the cards in turn */}
                  <span className="why-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent" style={{ animationDelay: `${i * 2.25}s`, animationFillMode: "backwards" }} aria-hidden="true" />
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
