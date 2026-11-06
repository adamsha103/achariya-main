"use client";

import { useState, type ReactNode } from "react";
import { Search, X } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogs";

const CATEGORIES = ["All", ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))];

// Category buttons and search. The cards themselves are built on the server, so they are in the page for search engines.
export default function BlogList({ cards }: { cards: Record<string, ReactNode> }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const posts = BLOG_POSTS.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      (!q || [p.title, p.description, p.category, ...p.tags].some((text) => text.toLowerCase().includes(q))),
  );

  return (
    <>
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold cursor-pointer ring-1 transition-colors ${category === c ? "bg-[#14183a] text-[#f0cf7a] ring-[#e3b64a]" : "bg-white text-[#14183a] ring-[#e6cf9a] hover:bg-[#fbeed3]"}`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="relative lg:w-80">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#98141a]" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles..."
            aria-label="Search articles"
            className="w-full rounded-full bg-white ring-1 ring-[#e6cf9a] focus:ring-2 focus:ring-[#c9962c] outline-none pl-10 pr-10 py-2.5 text-sm text-[#14183a] [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 text-[#14183a]/60 hover:text-[#98141a] cursor-pointer">
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {posts.length === 0 ? (
        <p className="py-16 text-center text-slate-700">No articles found. Please try another word or category.</p>
      ) : (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((p) => <div key={p.slug} className="flex">{cards[p.slug]}</div>)}
        </div>
      )}
    </>
  );
}
