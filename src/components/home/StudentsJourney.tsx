"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Play, Quote, X, ArrowRight } from "lucide-react";
import voicesBg from "@/assets/images/campus/TT-Building.webp";
import { bgImage } from "@/lib/bgImage";
import { defaultTestimonials } from "./ParentTestimonials";
import { pageSerif } from "@/components/about/PageHero";
import { SideSparks } from "@/components/about/SideAnimation";

interface Story {
  name: string;
  role: string;
  type: "Student" | "Parent" | "Alumni";
  text: string;
}

// TODO: add real student and alumni stories here.
const STORIES: Story[] = [...defaultTestimonials.map((t) => ({ ...t, type: "Parent" as const }))];

// Testimonial videos from the ACHARIYA YouTube channel (the 11-character video IDs).
// They play inside the card's video box, which has its own arrows, separate from the quotes.
const VIDEOS = ["YFGaeWspdrs", "EPF1CaOlVw0", "SYNlI_Qjst4", "7WWH92f4RF4", "s61huln2YqY"];

const youtubeEmbed = (id: string) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
const youtubeThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

const TYPE_TONE: Record<Story["type"], string> = {
  Student: "bg-[#14183a] text-[#f0cf7a]",
  Parent: "bg-[#98141a] text-[#f0cf7a]",
  Alumni: "bg-[#f0cf7a] text-[#14183a]",
};

export default function StudentsJourney() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  // Which video the video box shows, and whether it is playing inside the box
  const [videoIndex, setVideoIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const videoCount = VIDEOS.length;
  const videoId = VIDEOS[videoIndex];
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const count = STORIES.length;

  // The first quote animates when the section is reached. On wider screens the photo drifts
  // with the scroll, and only while the section is on screen.
  useEffect(() => {
    const section = sectionRef.current;
    const photo = photoRef.current;
    if (!section || !photo) return;
    const drift = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)").matches;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = section.getBoundingClientRect();
      const fromCentre = box.top + box.height / 2 - window.innerHeight / 2;
      photo.style.transform = `translate3d(0, ${Math.round(fromCentre * -0.12)}px, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setInView(true);
      if (!drift) return;
      if (entry.isIntersecting) {
        update();
        window.addEventListener("scroll", onScroll, { passive: true });
      } else {
        window.removeEventListener("scroll", onScroll);
      }
    }, { threshold: 0.05 });
    observer.observe(section);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Auto-advance every 7s unless hovered or a video is playing
  useEffect(() => {
    if (paused || playing || count < 2) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % count), 7000);
    return () => clearInterval(t);
  }, [paused, playing, count]);

  const show = (i: number) => setIndex(i);
  const go = (d: number) => show((index + d + count) % count);
  // Step through the videos; a video that is playing keeps playing as the next one
  const stepVideo = (d: number) => setVideoIndex((v) => (v + d + videoCount) % videoCount);

  return (
    <section ref={sectionRef} className="relative overflow-hidden pt-8 sm:pt-14 pb-14 sm:pb-24 bg-[#14183a] text-white">
      {/* Campus building photo under a navy tint so the cards stay readable */}
      <div ref={photoRef} className="pointer-events-none absolute inset-x-0 -inset-y-[15%] will-change-transform bg-cover bg-center grayscale-[30%]" style={{ backgroundImage: bgImage(voicesBg, 1600) }} aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(20,24,58,0.92)_0%,rgba(28,34,82,0.85)_55%,rgba(14,17,44,0.94)_100%)]" aria-hidden="true" />
      <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#e3b64a] to-transparent" aria-hidden="true" />
      {/* Stars and sparks in the space on both sides */}
      {[false, true].map((flip) => (
        <div key={String(flip)} className={`hidden min-[1400px]:block pointer-events-none absolute inset-y-0 w-[calc((100%-var(--site-width))/2)] overflow-hidden ${flip ? "right-0 -scale-x-100" : "left-0"}`} aria-hidden="true">
          <SideSparks rise={620} pace={1.5} />
        </div>
      ))}

      <div className="relative site-container">
        {/* Heading */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 sm:w-14 bg-gradient-to-r from-transparent to-[#f0cf7a]" />
            <span className="text-[13px] sm:text-[15px] xl:text-base font-extrabold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#f0cf7a]">The ACHARIYA Family Speaks</span>
            <span className="h-[2px] w-10 sm:w-14 bg-gradient-to-l from-transparent to-[#f0cf7a]" />
          </div>
          <h2 className={`text-[1.75rem] sm:text-4xl lg:text-[2.75rem] ${pageSerif.className} mt-2.5 sm:mt-3 font-bold uppercase min-[400px]:text-3xl leading-tight tracking-wide`}>
            Voices of <span className={`${pageSerif.className} bg-[linear-gradient(180deg,#ffe28a_0%,#f0bf3c_60%,#d99a1c_100%)] bg-clip-text text-transparent`}>ACHARIYA</span>
          </h2>
          <p className="mt-2.5 sm:mt-3 text-[13.5px] sm:text-lg text-white/90 font-medium">Stories from our students, parents and alumni.</p>
        </div>

        <div
          className="mt-8 sm:mt-10 max-w-6xl mx-auto"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Gold-framed card: quotes fade from one to the next on the left; the video box on the right plays the testimonial videos */}
          <div className="rounded-3xl p-[2px] bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)] shadow-[0_34px_60px_-24px_rgba(0,0,0,0.8)]">
            <div className="grid md:grid-cols-[1fr_1.1fr] overflow-hidden rounded-[calc(1.5rem-2px)] bg-[linear-gradient(160deg,#ffffff_0%,#fdf8ef_100%)] text-[#14183a]">
              {/* Quotes */}
              <div className="grid">
                {STORIES.map((s, i) => {
                  const isCurrent = i === index;
                  return (
                    <figure
                      key={s.name}
                      aria-hidden={!isCurrent}
                      className={`[grid-area:1/1] relative flex flex-col p-4 min-[400px]:p-5 sm:p-9 transition-opacity duration-700 ${isCurrent ? "opacity-100" : "opacity-0 pointer-events-none"}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_50%,#b57f12_100%)] text-[#14183a] flex items-center justify-center shadow-[0_10px_18px_-8px_rgba(120,75,0,0.8)]">
                          <Quote size={22} className="fill-current rotate-180" strokeWidth={0} />
                        </span>
                        <span className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${TYPE_TONE[s.type]}`}>
                          {s.type}
                        </span>
                      </div>
                      <blockquote className={`${pageSerif.className} mt-4 mb-5 sm:mt-5 sm:mb-6 text-[15px] min-[400px]:text-base sm:text-2xl leading-relaxed sm:leading-relaxed font-medium italic ${inView && isCurrent ? "voice-text" : ""}`}>{s.text}</blockquote>
                      <figcaption className="mt-auto pt-5 border-t border-[#e6cf9a] flex items-center gap-3">
                        <span className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-full bg-[radial-gradient(circle_at_35%_28%,#27306f,#14183a_75%)] ring-2 ring-[#e8b531] text-[#f0cf7a] font-bold text-lg flex items-center justify-center">
                          {s.name.charAt(0)}
                        </span>
                        <span>
                          <span className="block font-bold">{s.name}</span>
                          <span className="block text-xs sm:text-sm text-slate-600">{s.role}</span>
                        </span>
                      </figcaption>
                    </figure>
                  );
                })}
              </div>

              {/* Video box: the thumbnail first, then the video plays right here in the same box */}
              <div className="group relative min-h-[240px] sm:min-h-[320px] overflow-hidden bg-[#14183a] md:border-l-2 md:border-[#e8b531] max-md:border-t-2 max-md:border-[#e8b531]">
                {playing ? (
                  <>
                    <iframe
                      key={videoId}
                      src={youtubeEmbed(videoId)}
                      title={`ACHARIYA testimonial video ${videoIndex + 1} of ${videoCount}`}
                      className="absolute inset-0 w-full h-full"
                      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                      allowFullScreen
                    />
                    <button type="button" onClick={() => setPlaying(false)} aria-label="Close video" className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/70 text-white flex items-center justify-center cursor-pointer hover:bg-black">
                      <X size={18} />
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setPlaying(true)}
                    aria-label={`Play testimonial video ${videoIndex + 1} of ${videoCount}`}
                    className="absolute inset-0 cursor-pointer"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img key={videoId} src={youtubeThumb(videoId)} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,17,48,0.72)_0%,rgba(14,17,48,0.05)_38%,rgba(14,17,48,0.05)_62%,rgba(14,17,48,0.8)_100%)]" />
                    <span className="absolute top-4 left-4 right-4 text-left text-white text-xs sm:text-sm font-semibold truncate">
                      ACHARIYA World Class Education – Testimonials
                    </span>
                    <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[72px] h-[72px] sm:w-20 sm:h-20">
                      <span className="legacy-pulse absolute inset-0 rounded-full" aria-hidden="true" />
                      <span className="relative w-full h-full rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_50%,#b57f12_100%)] ring-4 ring-white text-[#14183a] flex items-center justify-center shadow-2xl transition-transform duration-300 group-hover:scale-110">
                        <Play size={28} className="fill-current translate-x-0.5" />
                      </span>
                    </span>
                    <span className="absolute left-4 bottom-4 inline-flex items-center gap-1.5 rounded-full border border-[#f0cf7a] bg-[#14183a]/80 text-[#f0cf7a] text-xs sm:text-sm font-bold px-4 py-2">
                      Watch the story <ArrowRight size={15} />
                    </span>
                  </button>
                )}

                {/* Switch between the videos (bottom right, clear of YouTube's own controls when playing: top right) */}
                {videoCount > 1 && (
                  <div className={`absolute z-10 right-3 flex items-center gap-1.5 rounded-full bg-[#14183a]/85 border border-[#f0cf7a]/70 px-1.5 py-1 ${playing ? "top-3 mr-11" : "bottom-4"}`}>
                    <button type="button" onClick={() => stepVideo(-1)} aria-label="Previous video" className="w-7 h-7 rounded-full text-[#f0cf7a] hover:bg-[#f0cf7a] hover:text-[#14183a] flex items-center justify-center transition-colors cursor-pointer">
                      <ChevronLeft size={16} />
                    </button>
                    <span className="min-w-[2.5rem] text-center text-xs font-bold text-[#f0cf7a] tabular-nums" aria-live="polite">
                      {videoIndex + 1} / {videoCount}
                    </span>
                    <button type="button" onClick={() => stepVideo(1)} aria-label="Next video" className="w-7 h-7 rounded-full text-[#f0cf7a] hover:bg-[#f0cf7a] hover:text-[#14183a] flex items-center justify-center transition-colors cursor-pointer">
                      <ChevronRight size={16} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Story tabs in place of dots; a gold bar fills until the next story */}
          {count > 1 && (
            <div className="mt-6 flex items-center gap-2 sm:gap-4">
              <button type="button" onClick={() => go(-1)} aria-label="Previous story" className="w-10 h-10 shrink-0 rounded-full border border-[#f0cf7a]/70 text-[#f0cf7a] hover:bg-[#f0cf7a] hover:text-[#14183a] flex items-center justify-center transition-colors cursor-pointer">
                <ChevronLeft size={20} />
              </button>
              <div className="flex-1 min-w-0 grid gap-2 sm:gap-4" style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}>
                {STORIES.map((s, i) => {
                  const isCurrent = i === index;
                  return (
                    <button
                      key={s.name}
                      type="button"
                      onClick={() => show(i)}
                      aria-label={`Show story ${i + 1}: ${s.name}`}
                      aria-current={isCurrent}
                      className={`relative overflow-hidden flex items-center justify-center md:justify-start gap-2.5 rounded-2xl border px-2 md:px-3 py-2.5 text-left transition-colors cursor-pointer ${isCurrent ? "border-[#e8b531] bg-white/15" : "border-white/20 bg-white/5 hover:bg-white/10"}`}
                    >
                      <span className={`w-9 h-9 shrink-0 rounded-full font-bold flex items-center justify-center ${isCurrent ? "bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_50%,#b57f12_100%)] text-[#14183a]" : "bg-white/15 text-white"}`}>
                        {s.name.charAt(0)}
                      </span>
                      <span className="hidden md:block min-w-0">
                        <span className={`block truncate text-sm font-bold ${isCurrent ? "text-[#f0cf7a]" : "text-white"}`}>{s.name}</span>
                        <span className="block truncate text-xs text-white/70">{s.role}</span>
                      </span>
                      {isCurrent && (
                        <span
                          key={index}
                          className="voice-progress absolute left-0 bottom-0 h-[3px] w-full origin-left bg-[#f0cf7a]"
                          style={{ animationPlayState: paused || playing ? "paused" : "running" }}
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
              <button type="button" onClick={() => go(1)} aria-label="Next story" className="w-10 h-10 shrink-0 rounded-full border border-[#f0cf7a]/70 text-[#f0cf7a] hover:bg-[#f0cf7a] hover:text-[#14183a] flex items-center justify-center transition-colors cursor-pointer">
                <ChevronRight size={20} />
              </button>
            </div>
          )}

          <div className="mt-6 text-center">
            <Link href="/why-achariya" className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(180deg,#ffe28a_0%,#e8b531_100%)] text-[#14183a] font-bold text-sm sm:text-base px-7 py-3 shadow-[0_14px_26px_-12px_rgba(232,181,49,0.8)] transition-all hover:-translate-y-0.5">
              View All Testimonials <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>

      {/* Gold curves along the bottom */}
      <svg className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-14 sm:h-20" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 40C300 84 520 90 760 74S1200 20 1440 34V90H0Z" fill="#fad000" />
        <path d="M0 62C320 94 540 96 790 84S1230 46 1440 58V90H0Z" fill="#ffffff" />
      </svg>

    </section>
  );
}
