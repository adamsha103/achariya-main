"use client";

import { BLOG_POSTS, formatDate } from "@/data/blogs";
import { PAST_NEWS, UPCOMING_NEWS, isRecent } from "@/data/news";
import Link from "next/link";
import { Megaphone } from "lucide-react";

// One-line scrolling strip of the latest news. Each item links to its page,
// and the strip pauses while hovered or focused.
// Upcoming and past news first (src/data/news.ts), then the latest articles. Past news and articles older than
// 60 days are left out, as the core content asks.

export default function NewsTicker() {
  const news = [...UPCOMING_NEWS, ...PAST_NEWS.filter((n) => isRecent(n.date))].map((n) => ({
    key: n.slug,
    href: n.href,
    category: n.date ? n.dateLabel : "Now",
    title: `${n.headline} – ${n.text}`,
    date: "",
  }));
  const items = [
    ...news,
    ...BLOG_POSTS.filter((p) => isRecent(p.date)).slice(0, 8).map((p) => ({ key: p.slug, href: `/blogs/${p.slug}`, category: p.category, title: p.title, date: formatDate(p.date) })),
  ];

  // Two copies back to back so the loop is seamless
  const loop = [...items, ...items];

  return (
    <section aria-label="Latest news" className="bg-[#14183a] text-white">
      <div className="site-container flex items-stretch h-12 sm:h-14">
        {/* Label */}
        <div className="relative z-10 flex items-center gap-2 shrink-0 bg-brand-gold text-[#14183a] font-bold uppercase text-[11px] sm:text-xs tracking-wider my-2 px-3 sm:px-4 rounded-full shadow-[6px_0_14px_-4px_rgba(0,0,0,0.5)]">
          <Megaphone size={16} className="shrink-0" />
          <span className="hidden sm:inline">Latest News</span>
        </div>

        {/* Scrolling track */}
        <div className="news-ticker relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_4%,#000_96%,transparent)]">
          {items.length > 0 && (
            <ul className="news-ticker-track flex items-center h-full w-max">
              {loop.map((item, i) => (
                <li key={`${item.key}-${i}`} className="flex items-center" aria-hidden={i >= items.length}>
                  <Link
                    href={item.href}
                    tabIndex={i >= items.length ? -1 : undefined}
                    className="group flex items-center gap-2.5 px-5 sm:px-7 text-xs sm:text-sm whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded"
                  >
                    <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wide text-brand-gold">
                      {item.category}
                    </span>
                    <span className="font-medium text-white/90 group-hover:text-brand-gold group-hover:underline underline-offset-4 transition-colors">
                      {item.title}
                    </span>
                    <span className="hidden md:inline text-[11px] text-white/45">{item.date}</span>
                  </Link>
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-red shrink-0" aria-hidden="true" />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
