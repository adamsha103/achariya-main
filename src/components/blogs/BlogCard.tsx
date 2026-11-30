import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import { pageSerif } from "@/components/about/PageHero";
import { GOLD_BORDER, IVORY } from "@/components/home/PremiumParts";
import { formatDate, readTime, type BlogPost } from "@/data/blogs";

// The whole card opens the post
export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blogs/${post.slug}`}
      className={`ll-card group flex rounded-3xl p-[1.5px] shadow-[0_22px_40px_-24px_rgba(120,80,0,0.7)] ${GOLD_BORDER}`}
    >
      <article className="flex w-full flex-col overflow-hidden rounded-[calc(1.5rem-1.5px)]">
        <div className="ll-photo relative aspect-[16/10] overflow-hidden bg-[#14183a]">
          <Image src={post.image} alt={post.imageAlt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
          <span className="ll-shine absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/55 to-transparent" aria-hidden="true" />
          <span className="absolute left-3 top-3 rounded-full bg-[#14183a] ring-1 ring-[#e3b64a] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#f0cf7a]">
            {post.category}
          </span>
        </div>
        <div className={`flex flex-1 flex-col border-t-2 border-[#e8b531] px-5 pb-6 pt-4 ${IVORY}`}>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-slate-600">
            <span className="flex items-center gap-1.5"><CalendarDays size={14} className="text-[#98141a]" /> {formatDate(post.date)}</span>
            <span className="flex items-center gap-1.5"><Clock size={14} className="text-[#98141a]" /> {readTime(post)}</span>
          </div>
          <h3 className={`${pageSerif.className} mt-3 font-bold text-xl leading-snug text-[#14183a] transition-colors group-hover:text-[#98141a]`}>{post.title}</h3>
          <p className="mt-2 mb-5 text-sm text-slate-700 leading-relaxed">{post.description}</p>
          <span className="ll-cta mt-auto inline-flex self-start items-center gap-2 rounded-full bg-[linear-gradient(180deg,#b3262c_0%,#98141a_55%,#7a0f14_100%)] ring-1 ring-[#e3b64a] text-white font-bold text-sm px-5 py-2.5 shadow-[0_10px_18px_-10px_rgba(120,0,8,0.8)]">
            Read Article <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </article>
    </Link>
  );
}
