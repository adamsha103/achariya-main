"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Play, X, ArrowRight } from "lucide-react";
import Image from "next/image";
import voicesBg from "@/assets/images/campus/TT-Building.webp";
import campusThumb from "@/assets/images/campus/ASM-VL1.webp";
import { defaultTestimonials } from "./ParentTestimonials";

interface Story {
  name: string;
  role: string;
  type: "Student" | "Parent" | "Alumni";
  text: string;
  // Optional YouTube embed URL; when set the card shows a play button
  videoUrl?: string;
}

// TODO: add real student and alumni stories (text or video) here.
const STORIES: Story[] = [...defaultTestimonials.map((t) => ({ ...t, type: "Parent" as const }))];

// Shown in the video panel until a story has its own video. TODO: replace with real testimonial videos.
const DEFAULT_VIDEO = "/videos/PhotoSlideshow.mp4";

const TYPE_TONE: Record<Story["type"], string> = {
  Student: "bg-blue-50 text-blue-600",
  Parent: "bg-rose-50 text-brand-red",
  Alumni: "bg-amber-50 text-amber-700",
};

export default function StudentsJourney() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [video, setVideo] = useState<string | null>(null);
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

  // Auto-advance every 7s unless hovered or a video is open
  useEffect(() => {
    if (paused || video || count < 2) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % count), 7000);
    return () => clearInterval(t);
  }, [paused, video, count]);

  const go = (d: number) => setIndex((i) => (i + d + count) % count);

  return (
    <section ref={sectionRef} className="relative overflow-hidden pt-14 sm:pt-20 pb-24 sm:pb-32 bg-[#14183a] text-white">
      {/* Campus building photo under a navy tint so the cards stay readable */}
      <div ref={photoRef} className="pointer-events-none absolute inset-x-0 -inset-y-[15%] will-change-transform bg-cover bg-center grayscale-[30%]" style={{ backgroundImage: `url(${voicesBg.src})` }} aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(20,24,58,0.92)_0%,rgba(28,34,82,0.85)_55%,rgba(14,17,44,0.94)_100%)]" aria-hidden="true" />
      {/* Big decorative quote marks */}
      <span className="pointer-events-none absolute left-[6%] top-24 hidden lg:block font-heading font-black text-[11rem] leading-none text-white/10 select-none" aria-hidden="true">&ldquo;</span>
      <span className="pointer-events-none absolute right-[6%] bottom-32 hidden lg:block font-heading font-black text-[11rem] leading-none text-white/10 select-none" aria-hidden="true">&rdquo;</span>

      <div className="relative site-container">
        {/* Heading */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 sm:w-16 rounded-full bg-white/60" />
            <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-brand-gold">Students&apos; Journey</span>
            <span className="h-[2px] w-10 sm:w-16 rounded-full bg-white/60" />
          </div>
          <h2 className="mt-3 font-heading font-black uppercase text-3xl sm:text-5xl tracking-tight">Voices of Achariya</h2>
          <p className="mt-3 text-sm sm:text-lg text-white/90 font-medium">Stories from our students, parents and alumni.</p>
        </div>

        <div
          className="mt-8 sm:mt-10 max-w-5xl mx-auto"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative overflow-hidden rounded-3xl bg-white text-[#14183a] shadow-2xl shadow-red-950/40">
            <div className="flex transition-transform duration-700 ease-out" style={{ transform: `translateX(-${index * 100}%)` }}>
              {STORIES.map((s, i) => {
                const videoSrc = s.videoUrl ?? DEFAULT_VIDEO;
                return (
                  <figure key={s.name} className="w-full shrink-0 grid md:grid-cols-[1fr_1.15fr] gap-6 md:gap-8 p-5 sm:p-8" aria-hidden={i !== index}>
                    {/* Quote */}
                    <div className="flex flex-col md:pr-8 md:border-r border-slate-200">
                      <span className={`self-start rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${TYPE_TONE[s.type]}`}>
                        {s.type}
                      </span>
                      <span className="mt-3 font-heading font-black text-5xl leading-none text-brand-red/30" aria-hidden="true">&rdquo;</span>
                      <blockquote className={`mt-1 text-base sm:text-lg leading-relaxed font-semibold ${inView && i === index ? "voice-text" : ""}`}>{s.text}</blockquote>
                      <figcaption className="mt-auto pt-5 border-t border-slate-200 flex items-center gap-3">
                        <span className="w-11 h-11 rounded-full bg-brand-red text-white font-heading font-black flex items-center justify-center">
                          {s.name.charAt(0)}
                        </span>
                        <span>
                          <span className="block font-bold">{s.name}</span>
                          <span className="block text-xs text-slate-500">{s.role}</span>
                        </span>
                      </figcaption>
                    </div>

                    {/* Video panel */}
                    <button
                      type="button"
                      onClick={() => setVideo(videoSrc)}
                      tabIndex={i === index ? 0 : -1}
                      aria-label={`Play video: ${s.name}`}
                      className="group relative aspect-video rounded-2xl overflow-hidden bg-black cursor-pointer shadow-lg"
                    >
                      <Image src={campusThumb} alt="" fill sizes="(min-width: 768px) 520px, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                      <span className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/40" />
                      <span className="absolute top-3 left-3 right-3 flex items-center gap-2 text-left text-white text-xs sm:text-sm font-semibold">
                        <span className="w-7 h-7 shrink-0 rounded-full bg-brand-gold text-brand-red flex items-center justify-center text-[10px] font-black">A</span>
                        <span className="truncate">Achariya World Class Education – {s.type} Testimonial</span>
                      </span>
                      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-11 rounded-xl bg-[#ff0000] flex items-center justify-center shadow-xl transition-transform duration-300 group-hover:scale-110">
                        <Play size={22} className="fill-white text-white" />
                      </span>
                      <span className="absolute left-3 bottom-3 rounded-md bg-black/75 text-white text-xs font-semibold px-3 py-1.5">
                        Watch the story
                      </span>
                    </button>
                  </figure>
                );
              })}
            </div>
          </div>

          {count > 1 && (
            <div className="mt-7 flex items-center justify-center gap-4">
              <button type="button" onClick={() => go(-1)} aria-label="Previous story" className="w-10 h-10 rounded-full bg-white/15 hover:bg-white hover:text-brand-red flex items-center justify-center transition-colors cursor-pointer">
                <ChevronLeft size={20} />
              </button>
              <div className="flex gap-2">
                {STORIES.map((s, i) => (
                  <button
                    key={s.name}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Show story ${i + 1}`}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${i === index ? "w-7 bg-brand-gold" : "w-2.5 bg-white/45"}`}
                  />
                ))}
              </div>
              <button type="button" onClick={() => go(1)} aria-label="Next story" className="w-10 h-10 rounded-full bg-white/15 hover:bg-white hover:text-brand-red flex items-center justify-center transition-colors cursor-pointer">
                <ChevronRight size={20} />
              </button>
            </div>
          )}

          <div className="mt-6 text-center">
            <Link href="/why-achariya" className="inline-flex items-center gap-2 text-brand-gold font-bold text-base hover:gap-3 transition-all">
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

      {video && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/85">
          <div className="absolute inset-0" onClick={() => setVideo(null)} />
          <div className="relative w-full max-w-3xl aspect-video bg-black rounded-2xl overflow-hidden">
            {video.endsWith(".mp4") ? (
              <video src={video} autoPlay controls playsInline className="w-full h-full" />
            ) : (
              <iframe src={video} title="Testimonial video" className="w-full h-full" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
            )}
            <button type="button" onClick={() => setVideo(null)} aria-label="Close video" className="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/70 text-white flex items-center justify-center cursor-pointer">
              <X size={20} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
