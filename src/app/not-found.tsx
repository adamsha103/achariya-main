import Link from "next/link";
import { ArrowRight, BookOpen, GraduationCap, Home, Phone, School } from "lucide-react";
import { pageSerif } from "@/components/about/PageHero";

export const metadata = {
  title: "Page Not Found | ACHARIYA",
  robots: { index: false, follow: true },
};

const LINKS = [
  { href: "/schools", label: "Our Schools", icon: School },
  { href: "/academics", label: "Academics", icon: GraduationCap },
  { href: "/blogs", label: "Blog", icon: BookOpen },
  { href: "/contact", label: "Contact Us", icon: Phone },
];

// Shown for any address that has no page, with the site header and a way back
export default function NotFound() {
  return (
    <main className={`flex-1 ${pageSerif.variable} bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#fdf8ef_60%,#f9f1e1_100%)]`}>
      <section className="site-container py-16 sm:py-24 text-center">
        <p className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.3em] text-[#98141a]">Page not found</p>
        <p className="serif-heading mt-3 font-bold text-7xl sm:text-9xl leading-none bg-[linear-gradient(180deg,#ffe28a_0%,#f0bf3c_55%,#b57f12_100%)] bg-clip-text text-transparent">404</p>
        <h1 className="serif-heading mt-4 font-bold text-[1.75rem] sm:text-4xl text-[#14183a]">
          This page has moved or <span className="text-[#98141a]">no longer exists</span>
        </h1>
        <p className="mt-4 mx-auto max-w-xl text-sm sm:text-base text-slate-600">
          The link may be old or mistyped. Use the menu above, or pick one of the pages below.
        </p>
        <Link href="/" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[linear-gradient(100deg,#7a0f14_0%,#98141a_55%,#b3262c_100%)] px-7 py-3.5 text-sm font-bold text-white ring-2 ring-[#e8b531] shadow-[0_0_20px_rgba(240,191,60,0.4)] transition-transform hover:-translate-y-0.5">
          <Home size={16} className="text-[#f6c945]" aria-hidden="true" /> Back to Home
        </Link>
        <ul className="mt-10 mx-auto grid max-w-3xl grid-cols-2 sm:grid-cols-4 gap-3">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="group flex h-full flex-col items-center gap-2 rounded-2xl bg-white px-3 py-5 ring-1 ring-[#ecdfc6] shadow-[0_18px_30px_-24px_rgba(120,80,0,0.8)] transition-all hover:-translate-y-1 hover:ring-[#e8b531]">
                <span className="flex w-11 h-11 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff0a8,#e8b531_50%,#b57f12_100%)] text-[#14183a]"><l.icon size={20} aria-hidden="true" /></span>
                <span className="inline-flex items-center gap-1 text-sm font-bold text-[#14183a]">{l.label} <ArrowRight size={14} className="text-[#98141a] transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
