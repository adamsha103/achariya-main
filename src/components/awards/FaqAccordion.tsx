"use client";

import Image from "@/components/ui/SmartImage";
import { useState } from "react";
import { Award, BarChart3, ChevronDown, MessageCircle, Plus, Search, Trophy } from "lucide-react";
import type { Faq } from "@/lib/seo";

// Questions with an icon each that open smoothly. Answers stay in the page when closed so crawlers can read them.
// The Orange Hat, ACHARIYA's seventh thinking hat
function OrangeHat() {
  return (
    <svg viewBox="0 0 64 40" className="w-7 h-5" aria-hidden="true">
      <ellipse cx="32" cy="31" rx="30" ry="8" fill="#f08a24" stroke="#7a0f14" strokeOpacity="0.4" />
      <path d="M16 30C15 12 22 3 27 5C30 6 34 6 37 5C42 3 49 12 48 30C38 34 26 34 16 30Z" fill="#f08a24" stroke="#7a0f14" strokeOpacity="0.4" />
      <path d="M16 25C26 29 38 29 48 25V30C38 34 26 34 16 30Z" fill="#7a0f14" fillOpacity="0.45" />
    </svg>
  );
}

// A bold Q, for a question
function QMark() {
  return <span className="font-extrabold text-lg leading-none" style={{ fontFamily: "var(--font-founder), serif" }}>Q</span>;
}

// Icons by name, so a server page can choose them
const ICON_SET = { message: MessageCircle, award: Award, chart: BarChart3, search: Search, orangeHat: OrangeHat, q: QMark };
export type FaqIcon = keyof typeof ICON_SET;
const DEFAULT_ICONS: FaqIcon[] = ["message", "award", "chart"];
const MEDAL = "bg-[radial-gradient(circle_at_50%_30%,#fff3a6_0%,#ffd84a_35%,#f2b51c_70%,#d18f0a_100%)]";

function LaurelTrophy() {
  return (
    <span className="relative shrink-0 flex items-center justify-center w-14 h-11" aria-hidden="true">
      <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032743/laurel-left-v2_spdos6.webp" alt="" width={246} height={342} className="absolute left-0 bottom-0 h-full w-auto" />
      <Image src="https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032743/laurel-left-v2_spdos6.webp" alt="" width={246} height={342} className="absolute right-0 bottom-0 h-full w-auto -scale-x-100" />
      <Trophy size={20} strokeWidth={2.2} className="relative text-[#c9962c] fill-[#f6c945]" />
    </span>
  );
}

// icons: an optional icon name for each question, in place of the default ones
// enter: the questions come in from alternate sides as they scroll into view; the page must include <ScrollEnter />
// chevron: an arrow that turns, in place of the plus that turns into a cross
export default function FaqAccordion({ faqs, icons = DEFAULT_ICONS, chevron = false, enter = false }: { faqs: Faq[]; icons?: FaqIcon[]; chevron?: boolean; enter?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ol className="space-y-4">
      {faqs.map((f, i) => {
        const on = open === i;
        const id = `award-faq-${i}`;
        const Icon = ICON_SET[icons[i % icons.length]];
        return (
          <li key={f.question} className={enter ? `he-enter ${i % 2 ? "he-enter-2" : "he-enter-0"} rounded-2xl` : undefined} style={enter ? { animationDelay: `${i * 0.12}s` } : undefined}>
          <div
            className={`group relative rounded-2xl p-[1.5px] transition-all duration-500 ${
              on
                ? "bg-[linear-gradient(145deg,#fff0a8_0%,#e8b531_40%,#c9962c_70%,#f0cf7a_100%)] shadow-[0_24px_40px_-22px_rgba(122,15,20,0.75)]"
                : "bg-[linear-gradient(145deg,#f0dcae_0%,#e6cf9a_50%,#d9b45a_100%)] shadow-[0_14px_26px_-20px_rgba(120,80,0,0.6)] hover:-translate-y-0.5"
            }`}
          >
            <div className="overflow-hidden rounded-[calc(1rem-1.5px)] bg-white">
              <h3>
                <button
                  type="button"
                  aria-expanded={on}
                  aria-controls={id}
                  onClick={() => setOpen(on ? null : i)}
                  className={`relative w-full flex items-center gap-4 text-left px-4 sm:px-6 py-4 transition-colors duration-500 ${
                    on ? "bg-[linear-gradient(100deg,#7a0f14_0%,#98141a_55%,#b3262c_100%)] text-white" : "bg-[linear-gradient(180deg,#ffffff_0%,#fffaf1_100%)] text-[#14183a] hover:bg-[#fffaf0]"
                  }`}
                >
                  {on && <span className="ll-shine pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/15 to-transparent" aria-hidden="true" />}
                  <span
                    className={`relative shrink-0 flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full transition-all duration-500 ${MEDAL} text-[#7a0f14] ${
                      on ? "shadow-[0_0_0_4px_rgba(255,240,168,0.25)]" : "shadow-[0_6px_12px_-6px_rgba(150,95,0,0.8)]"
                    }`}
                    aria-hidden="true"
                  >
                    <Icon size={20} strokeWidth={2.2} />
                  </span>
                  <span className="relative flex-1 font-bold text-base sm:text-lg leading-snug" style={{ fontFamily: "var(--font-founder), serif" }}>{f.question}</span>
                  <span
                    className={`relative shrink-0 flex items-center justify-center w-9 h-9 rounded-full transition-all duration-500 ${on ? `${chevron ? "rotate-180" : "rotate-45"} bg-[#f6c945] text-[#14183a]` : "bg-[#fbeed3] text-[#98141a] group-hover:bg-[#f6dfa7]"}`}
                    aria-hidden="true"
                  >
                    {chevron ? <ChevronDown size={20} strokeWidth={2.6} /> : <Plus size={18} strokeWidth={2.6} />}
                  </span>
                </button>
              </h3>
              <div id={id} role="region" className={`grid transition-[grid-template-rows] duration-500 ease-out ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <div className="overflow-hidden">
                  <div className="flex items-center gap-4 px-4 sm:px-6 py-5">
                    <LaurelTrophy />
                    <p className="flex-1 text-sm sm:text-[15px] leading-relaxed text-slate-700">{f.answer}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </li>
        );
      })}
    </ol>
  );
}
