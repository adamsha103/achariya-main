"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Play, ArrowRight, X } from "lucide-react";
import { bgImage } from "@/lib/bgImage";
import { pageSerif } from "@/components/about/PageHero";
import { SideSparks } from "@/components/about/SideAnimation";
import { assetImg } from "@/data/assetImages";

const voicesBg = assetImg("campus/TT-Building.webp");

// Testimonial videos from the ACHARIYA YouTube channel (the 11-character video IDs).
// Each one plays inside its own tall card in the carousel.
// Five parents and five students, shown one after the other; the filter above the row narrows it to one group.
// wide: an ordinary wide video (not a tall YouTube Short), whose cover photo has to be zoomed to fill the card
type Voice = { id: string; group: "Parents" | "Students"; wide?: boolean };
const PARENTS: Voice[] = ["aNlFRXo1_Wg", "7SqzbGy6rCI", "6NZmc2fd6gY", "FoO1vBvuJHk", "57Kflx_2-SE"].map((id) => ({ id, group: "Parents" }));
const STUDENTS: Voice[] = [...["bUQdPygwaog", "ABJSFemFySs", "86zBmWicLwQ", "9NlHwcA_cds"].map((id): Voice => ({ id, group: "Students" })), { id: "YFGaeWspdrs", group: "Students", wide: true }];
const VIDEOS: Voice[] = PARENTS.flatMap((v, i) => [v, STUDENTS[i]]);
const FILTERS = ["All", "Parents", "Students"] as const;

const youtubeEmbed = (id: string) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1&enablejsapi=1`;
const YOUTUBE_ORIGIN = "https://www.youtube-nocookie.com";
// Shorts have their own tall cover photo
const youtubeThumb = (v: Voice) => `https://i.ytimg.com/vi/${v.id}/${v.wide ? "hqdefault" : "oar2"}.jpg`;

export default function StudentsJourney() {
  // The video that is playing inside its card, if any
  const [playing, setPlaying] = useState<string | null>(null);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const shown = filter === "All" ? VIDEOS : VIDEOS.filter((v) => v.group === filter);
  // The row always holds 20 cards (the list repeated), so the loop is seamless and the zigzag never breaks
  const row = Array.from({ length: 20 }, (_, n) => shown[n % shown.length]);
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);

  // YouTube tells the page what the player is doing. When the video ends (state 0), or is paused and left paused
  // (state 2), the card goes back to its cover and the row starts moving again.
  useEffect(() => {
    if (!playing) return;
    let heard = false;
    let pauseTimer = 0;
    // Ask the player to report its state; repeated until it answers, as it may not be ready at first
    const ask = window.setInterval(() => {
      if (heard) return window.clearInterval(ask);
      frameRef.current?.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: 1, channel: "widget" }), YOUTUBE_ORIGIN);
    }, 500);
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== YOUTUBE_ORIGIN || typeof e.data !== "string") return;
      try {
        const msg = JSON.parse(e.data);
        heard = true;
        const state = msg.event === "onStateChange" ? msg.info : msg.event === "infoDelivery" ? msg.info?.playerState : undefined;
        if (state === undefined) return;
        window.clearTimeout(pauseTimer);
        if (state === 0) setPlaying(null);
        // A short wait, so dragging the progress bar (which pauses for a moment) does not close the video
        else if (state === 2) pauseTimer = window.setTimeout(() => setPlaying(null), 1500);
      } catch {
        // not a player message
      }
    };
    window.addEventListener("message", onMessage);
    return () => {
      window.removeEventListener("message", onMessage);
      window.clearInterval(ask);
      window.clearTimeout(pauseTimer);
    };
  }, [playing]);
  const photoRef = useRef<HTMLDivElement>(null);

  // On wider screens the photo drifts with the scroll, and only while the section is on screen.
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

  return (
    <section ref={sectionRef} className="relative overflow-hidden pt-8 lg:pt-14 pb-10 lg:pb-24 bg-[#14183a] text-white">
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
          <h2 className={`text-[1.75rem] sm:text-4xl lg:text-[2.75rem] ${pageSerif.className} mt-2.5 sm:mt-3 font-bold min-[400px]:text-3xl leading-tight tracking-tight`}>
            Voices of <span className={`${pageSerif.className} bg-[linear-gradient(180deg,#ffe28a_0%,#f0bf3c_60%,#d99a1c_100%)] bg-clip-text text-transparent`}>ACHARIYA</span>
          </h2>
          <p className="mt-2.5 sm:mt-3 text-[13.5px] sm:text-lg text-white/90 font-medium">Hear it from our parents and students.</p>
        </div>

        <div className="mt-8 sm:mt-10 max-w-6xl mx-auto">
          {/* Carousel of testimonial videos in the tall YouTube Shorts shape (9:16). The row keeps gliding to the left in an
              endless loop, with the cards in a zigzag (one up, one down) that sway in turn. It stops while hovered or while a video
              plays, and starts moving again by itself when the video ends */}
          {/* Filter: all ten videos, only parents, or only students */}
          <div className="mb-4 flex flex-wrap items-center justify-center gap-2.5" role="group" aria-label="Filter testimonial videos">
            {FILTERS.map((f) => (
              <button key={f} type="button" aria-pressed={f === filter} onClick={() => { setFilter(f); setPlaying(null); }} className={`rounded-full px-5 py-2 text-sm font-bold transition-all duration-300 cursor-pointer ${f === filter ? "bg-[linear-gradient(180deg,#ffe28a_0%,#e8b531_100%)] text-[#14183a] shadow-[0_10px_22px_-10px_rgba(232,181,49,0.9)]" : "border border-[#f0cf7a]/70 text-[#f0cf7a] hover:bg-white/10"}`}>
                {f}
              </button>
            ))}
          </div>
          <div className="vj-rail relative overflow-hidden py-3 [mask-image:linear-gradient(90deg,transparent_0%,#000_6%,#000_94%,transparent_100%)]">
            <ul key={filter} className="vj-track flex w-max" style={{ animationPlayState: playing ? "paused" : undefined }}>
              {row.map((v, n) => { const id = v.id; const i = n % shown.length; const key = filter + "-" + id + "-" + n; return (
                <li key={key} className={`${n % 2 ? "vj-card-down mt-10" : "vj-card mb-10"} shrink-0 w-40 sm:w-48 lg:w-[212px] mr-3 sm:mr-5`} aria-hidden={n >= shown.length || undefined}>
                  <div className="group rounded-[1.4rem] p-[2px] bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)] shadow-[0_26px_44px_-22px_rgba(0,0,0,0.85)] transition-transform duration-300 hover:-translate-y-1.5">
                    <div className="relative aspect-[9/16] overflow-hidden rounded-[calc(1.4rem-2px)] bg-[#14183a]">
                      {playing === key ? (
                        <>
                        <iframe
                          ref={frameRef}
                          src={youtubeEmbed(id)}
                          title={`ACHARIYA testimonial video ${i + 1} of ${shown.length}`}
                          className="absolute inset-0 w-full h-full"
                          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                          allowFullScreen
                        />
                        <button type="button" onClick={() => setPlaying(null)} aria-label="Close video" className="absolute top-2 right-2 z-10 w-8 h-8 rounded-full bg-black/75 text-white flex items-center justify-center cursor-pointer hover:bg-[#98141a]">
                          <X size={16} />
                        </button>
                        </>
                      ) : (
                        <button type="button" tabIndex={n >= shown.length ? -1 : undefined} onClick={() => setPlaying(key)} aria-label={`Play testimonial video ${i + 1} of ${shown.length}`} className="absolute inset-0 cursor-pointer">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={youtubeThumb(v)} alt="" loading="lazy" className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ${v.wide ? "scale-[1.36] group-hover:scale-[1.48]" : "group-hover:scale-110"}`} />
                          <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,17,48,0.35)_0%,rgba(14,17,48,0)_35%,rgba(14,17,48,0.1)_60%,rgba(14,17,48,0.85)_100%)]" />
                          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 sm:w-16 sm:h-16">
                            <span className="legacy-pulse absolute inset-0 rounded-full" aria-hidden="true" />
                            <span className="relative w-full h-full rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_50%,#b57f12_100%)] ring-2 sm:ring-4 ring-white text-[#14183a] flex items-center justify-center shadow-2xl transition-transform duration-300 group-hover:scale-110">
                              <Play className="h-5 w-5 sm:h-7 sm:w-7 fill-current translate-x-0.5" />
                            </span>
                          </span>
                          <span className="absolute inset-x-0 bottom-3 text-center text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#f0cf7a]">Watch the story</span>
                        </button>
                      )}
                    </div>
                  </div>
                </li>
              ); })}
            </ul>
          </div>

          <div className="mt-6 text-center">
            <Link href="/testimonials" className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(180deg,#ffe28a_0%,#e8b531_100%)] text-[#14183a] font-bold text-sm sm:text-base px-7 py-3 shadow-[0_14px_26px_-12px_rgba(232,181,49,0.8)] transition-all hover:-translate-y-0.5">
              View More Testimonials <ArrowRight size={18} />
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
