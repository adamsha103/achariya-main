"use client";

import Image from "@/components/ui/SmartImage";
import { useEffect, useRef, useState, useCallback } from "react";
import {
  Mail,
  PhoneCall,
  ChevronDown,
  ChevronRight,
  ArrowRight,
  Smartphone,
  BookOpen,
  Globe,
  PenTool,
  Pencil,
  GraduationCap,
  Lightbulb,
  Atom,
  Calculator,
} from "lucide-react";
import { navConfig, NavItem } from "@/data/navConfig";
import Link from "@/components/ui/HoverLink";
import { assetImg } from "@/data/assetImages";

const logo = assetImg("achariya-logos/achariya-logo-square.webp");

// ─────────────────────────────────────────────────────────────────────────────
// Desktop: Recursive flyout submenu
// ─────────────────────────────────────────────────────────────────────────────

interface FlyoutMenuProps {
  items: NavItem[];
  depth?: number;
}

function FlyoutMenu({ items, depth = 0 }: FlyoutMenuProps) {
  const hasAnySubmenus = items.some(
    (item) => item.children && item.children.length > 0
  );
  // Which item's sub-menu is open. Moving onto another item switches only after a short pause,
  // so the pointer can cross other rows on its way into an open sub-menu without closing it.
  const [active, setActive] = useState<number | null>(null);
  const timer = useRef<number | null>(null);
  const clear = () => {
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = null;
  };
  const enterItem = (idx: number) => {
    clear();
    if (active === null) setActive(idx);
    else if (active !== idx) timer.current = window.setTimeout(() => setActive(idx), 350);
  };
  const enterSubmenu = () => clear();
  const leaveMenu = () => {
    clear();
    timer.current = window.setTimeout(() => setActive(null), 350);
  };
  useEffect(() => clear, []);

  return (
    <ul
      role="menu"
      onMouseLeave={leaveMenu}
      className={`
        w-[260px] bg-white
        border border-slate-200/90
        shadow-2xl rounded-2xl py-2 scrollbar-thin
        transition-all duration-200 ease-out
        ${hasAnySubmenus ? "overflow-visible" : "max-h-[600px] overflow-y-auto"}
      `}
    >
      {items.map((item, idx) => (
        <FlyoutItem key={`${item.label}-${idx}`} item={item} depth={depth} open={active === idx} onEnter={() => enterItem(idx)} onEnterSubmenu={enterSubmenu} />
      ))}
    </ul>
  );
}

function FlyoutItem({ item, depth, open, onEnter, onEnterSubmenu }: { item: NavItem; depth: number; open: boolean; onEnter: () => void; onEnterSubmenu: () => void }) {
  const itemRef = useRef<HTMLLIElement>(null);
  const hasChildren = !!(item.children && item.children.length > 0);
  const [flipLeft, setFlipLeft] = useState(false);

  const handleMouseEnter = useCallback(() => {
    onEnter();
    if (!hasChildren) return;
    if (itemRef.current) {
      const rect = itemRef.current.getBoundingClientRect();
      const submenuWidth = 260;
      const wouldOverflow = rect.right + submenuWidth > window.innerWidth - 16;
      setFlipLeft(wouldOverflow);
    }
  }, [hasChildren, onEnter]);

  const baseLink =
    "flex items-center justify-between gap-2 w-full px-4 py-2 text-[13px] font-medium font-sans text-slate-700 hover:text-brand-red hover:bg-rose-50/60 transition-all duration-150 leading-tight";

  if (item.isHeader) {
    return (
      <li
        role="none"
        className="pt-2 pb-1.5 px-4 select-none border-b border-slate-100 bg-slate-50/50"
      >
        <span className="block font-heading font-black text-brand-red text-[10px] uppercase tracking-wider">
          {item.label}
        </span>
      </li>
    );
  }

  if (!hasChildren) {
    return (
      <li role="none" onMouseEnter={handleMouseEnter}>
        <Link href={item.href ?? "#"} role="menuitem" className={baseLink}>
          <span className="flex-1 truncate">{item.label}</span>
        </Link>
      </li>
    );
  }

  return (
    <li
      ref={itemRef}
      role="none"
      className="relative"
      onMouseEnter={handleMouseEnter}
    >
      {item.href ? (
        <Link href={item.href} role="menuitem" className={baseLink}>
          <span className="flex-1 truncate text-slate-800">{item.label}</span>
          <ChevronRight size={13} className="flex-shrink-0 text-slate-400" />
        </Link>
      ) : (
        <button
          role="menuitem"
          className={`${baseLink} cursor-default`}
          tabIndex={-1}
        >
          <span className="flex-1 text-left truncate">{item.label}</span>
          <ChevronRight size={13} className="flex-shrink-0 text-slate-400" />
        </button>
      )}

      {/* Nested submenu */}
      <div
        className={`
          absolute top-0 z-[60]
          ${flipLeft ? "right-full pr-1.5" : "left-full pl-1.5"}
          transition-all duration-200 ease-out
          ${open ? "opacity-100 visible translate-x-0" : "opacity-0 invisible"}
        `}
        style={{ pointerEvents: open ? "auto" : "none" }}
        onMouseEnter={onEnterSubmenu}
      >
        <FlyoutMenu items={item.children!} depth={depth + 1} />
      </div>
    </li>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Desktop: Top-level nav item
// ─────────────────────────────────────────────────────────────────────────────

function DesktopNavItem({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLDivElement>(null);
  const hasChildren = !!(item.children && item.children.length > 0);

  const labelCls = `
    relative flex items-center gap-1.5 py-2 font-sans text-[13px] xl:text-[14px] font-semibold tracking-normal
    transition-colors duration-200 cursor-pointer whitespace-nowrap
    text-slate-700 hover:text-brand-red
  `;

  const underline = (
    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-red transition-all duration-300 group-hover:w-full" />
  );

  if (!hasChildren) {
    return (
      <Link href={item.href ?? "/"} className={`${labelCls} group`}>
        <span>{item.label}</span>
        {underline}
      </Link>
    );
  }

  return (
    <div
      ref={triggerRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {/* The main link opens its own page; hovering shows its sub pages */}
      <Link href={item.href ?? "/"} className={`${labelCls} group`} aria-haspopup="true" aria-expanded={open}>
        <span>{item.label}</span>
        <ChevronDown
          size={14}
          className={`transition-transform duration-200 text-slate-400 group-hover:text-brand-red ${
            open ? "rotate-180 text-brand-red" : ""
          }`}
        />
        {underline}
      </Link>

      {/* L1 Dropdown */}
      <div
        className={`
          absolute top-full left-0 pt-2 z-50
          transition-all duration-200 origin-top
          ${
            open
              ? "opacity-100 visible scale-100 translate-y-0"
              : "opacity-0 invisible scale-95 -translate-y-1"
          }
        `}
        style={{ pointerEvents: open ? "auto" : "none" }}
      >
        <FlyoutMenu items={item.children!} />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Mobile: Accordion Item
// ─────────────────────────────────────────────────────────────────────────────

function MobileAccordionItem({
  item,
  depth = 0,
  onClose,
}: {
  item: NavItem;
  depth?: number;
  onClose: () => void;
}) {
  const [open, setOpen] = useState(false);
  const hasChildren = !!(item.children && item.children.length > 0);
  const indent = depth * 12;

  if (!hasChildren) {
    return (
      <Link
        href={item.href ?? "#"}
        onClick={onClose}
        style={{ paddingLeft: `${indent + 4}px` }}
        className="block py-2 text-sm font-medium text-white/80 hover:text-brand-gold hover:translate-x-1 transition-all duration-200"
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div>
      {/* Tapping the name opens the page; the arrow opens the sub pages */}
      <div className={`flex items-center justify-between ${
        depth === 0 ? "font-sans font-semibold text-[15px] text-white" : "text-sm font-medium text-white/80"
      }`}>
        {item.href ? (
          <Link
            href={item.href}
            onClick={onClose}
            style={{ paddingLeft: `${indent + 4}px` }}
            className={`flex-1 ${depth === 0 ? "py-3.5" : "py-2"} hover:text-brand-gold transition-colors duration-200`}
          >
            {item.label}
          </Link>
        ) : (
          <button
            onClick={() => setOpen((p) => !p)}
            style={{ paddingLeft: `${indent + 4}px` }}
            className={`flex-1 text-left ${depth === 0 ? "py-3.5" : "py-2"} hover:text-brand-gold transition-colors duration-200 cursor-pointer`}
          >
            {item.label}
          </button>
        )}
        <button
          onClick={() => setOpen((p) => !p)}
          aria-label={`${open ? "Close" : "Open"} ${item.label} sub pages`}
          aria-expanded={open}
          className="w-11 h-11 shrink-0 flex items-center justify-center cursor-pointer"
        >
          <ChevronRight
            size={depth === 0 ? 18 : 16}
            className={`transition-transform duration-250 ${
              open ? "rotate-90 text-brand-gold" : "text-white/70"
            }`}
          />
        </button>
      </div>

      <div
        className={`overflow-hidden transition-all duration-300 ${
          open ? "max-h-[1500px] opacity-100" : "max-h-0 opacity-0"
        }`}
        style={{
          borderLeft:
            depth === 0 ? "2px solid #fad000" : undefined,
          marginLeft: `${indent + 14}px`,
        }}
      >
        <div className="pb-2 space-y-0">
          {item.children!.map((child) => (
            <MobileAccordionItem
              key={child.label}
              item={child}
              depth={depth + 1}
              onClose={onClose}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main Navbar
// ─────────────────────────────────────────────────────────────────────────────

// Fixed spots along the left and right edges only, each shown at widths where
// the edge is wide enough, so none overlap the card or the contact text.
const BAND_ICONS = [
  // Left edge
  { Icon: BookOpen, left: "2%", top: "10%", delay: 0, show: "" },
  { Icon: Pencil, left: "4%", top: "60%", delay: 1.2, show: "hidden min-[1500px]:block" },
  { Icon: Globe, left: "9%", top: "14%", delay: 2.4, show: "hidden min-[1700px]:block" },
  { Icon: Lightbulb, left: "12%", top: "58%", delay: 0.6, show: "hidden min-[1800px]:block" },
  // Right edge
  { Icon: Atom, left: "89%", top: "12%", delay: 3, show: "hidden min-[1700px]:block" },
  { Icon: Calculator, left: "86.5%", top: "62%", delay: 1.8, show: "hidden min-[1800px]:block" },
  { Icon: GraduationCap, left: "95%", top: "38%", delay: 0.9, show: "hidden lg:block" },
  { Icon: PenTool, left: "96%", top: "72%", delay: 2.1, show: "hidden lg:block" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuItems = navConfig;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const closeDrawer = useCallback(() => setIsOpen(false), []);

  return (
    <>
      <header className="sticky top-0 z-40 w-full">
        {/* Red band behind the top bar and the whole menu card, ending in a straight line at its bottom edge */}
        <div
          aria-hidden="true"
          className={`absolute inset-x-0 top-0 bottom-0 overflow-hidden bg-[linear-gradient(90deg,#7a0f14_0%,#98141a_65%,#b3262c_100%)] transition-shadow duration-300 ${
            scrolled ? "shadow-lg shadow-red-950/25" : ""
          }`}
        >
          {/* Faint floating school icons in the open red areas */}
          {BAND_ICONS.map(({ Icon, left, top, delay, show }, i) => (
            <Icon
              key={i}
              className={`nav-float absolute w-[clamp(16px,1.4vw,24px)] h-[clamp(16px,1.4vw,24px)] text-white ${show}`}
              strokeWidth={1.7}
              style={{ left, top, animationDelay: `${delay}s` }}
            />
          ))}
        </div>
        {/* ── Top contact bar ─────────────────────────────────────────────── */}
        <div className="relative w-full text-white py-2">
          <div className="site-container flex justify-center md:justify-end items-center text-[11px] sm:text-xs md:text-sm font-medium">
            <div className="flex items-center gap-2.5 sm:gap-4 flex-wrap justify-center">
              <a
                href="tel:18008901969"
                className="flex items-center gap-1.5 hover:text-brand-yellow transition duration-200"
              >
                <PhoneCall size={14} className="text-white/90" />
                1800 890 1969 <span className="hidden sm:inline">(Toll Free)</span>
              </a>
              <span className="text-white/40">|</span>
              <a
                href="tel:+916232396232"
                className="flex items-center gap-1.5 hover:text-brand-yellow transition duration-200"
              >
                <Smartphone size={14} className="text-white/90" />
                +91 62323 96232
              </a>
              <span className="hidden sm:inline text-white/40">|</span>
              <a
                href="mailto:hello@achariya.org"
                className="hidden sm:flex items-center gap-1.5 hover:text-brand-yellow transition duration-200"
              >
                <Mail size={14} className="text-white/90" />
                hello@achariya.org
              </a>
            </div>
          </div>
        </div>

        {/* ── Main navbar: white card sits half on the red band (cut-out look) ── */}
        <div
          className="relative w-full pt-1"
        >
          <div className="site-container">
          {/* Below 1200px the card gets a gold frame, a cream fill, a lotus and a centred logo */}
          <div className="max-xl:rounded-[1.5rem] max-xl:p-[2.5px] max-xl:bg-[linear-gradient(120deg,#fff0a8_0%,#c9962c_22%,#fbe36a_48%,#a86a05_72%,#f6d77a_100%)] max-xl:shadow-[0_12px_30px_-10px_rgba(80,0,6,0.45)]">
          <nav
            aria-label="Main Navigation"
            className="relative bg-white rounded-2xl shadow-[0_10px_30px_-8px_rgba(80,0,6,0.25)] py-1 px-4 sm:px-6 flex items-center justify-between gap-4 max-xl:justify-center max-xl:overflow-hidden max-xl:rounded-[calc(1.5rem-2.5px)] max-xl:bg-[linear-gradient(180deg,#fffdf9_0%,#f8f0e2_100%)] max-xl:py-2 max-xl:shadow-none"
          >
            {/* Below 1200px: gold swirl lines, a glow behind the logo, and a maroon and gold wave along the bottom */}
            <div className="xl:hidden pointer-events-none absolute inset-0" aria-hidden="true">
              <svg viewBox="0 0 1000 200" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
                <defs>
                  <linearGradient id="nav-gold" x1="0" x2="1">
                    <stop offset="0" stopColor="#b8861c" />
                    <stop offset="0.25" stopColor="#fff0a8" />
                    <stop offset="0.5" stopColor="#e8b531" />
                    <stop offset="0.75" stopColor="#fff0a8" />
                    <stop offset="1" stopColor="#c9962c" />
                  </linearGradient>
                  <linearGradient id="nav-maroon" x1="0" x2="1">
                    <stop offset="0" stopColor="#8a1218" />
                    <stop offset="0.5" stopColor="#b3262c" />
                    <stop offset="1" stopColor="#7a0f14" />
                  </linearGradient>
                  <linearGradient id="nav-swirl" x1="0" x2="1">
                    <stop offset="0" stopColor="#e8b531" stopOpacity="0" />
                    <stop offset="0.5" stopColor="#e8b531" stopOpacity="0.7" />
                    <stop offset="1" stopColor="#e8b531" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {/* Thin gold swirls in the top corners */}
                <path d="M0 150C60 70 170 20 330 6" fill="none" stroke="url(#nav-swirl)" strokeWidth="2" />
                <path d="M0 170C80 95 190 45 360 26" fill="none" stroke="url(#nav-swirl)" strokeWidth="1.2" />
                <path d="M1000 30C930 20 860 60 800 120C770 150 740 168 700 176" fill="none" stroke="url(#nav-swirl)" strokeWidth="2" />
                <path d="M1000 55C935 48 880 85 830 135C800 162 770 176 730 182" fill="none" stroke="url(#nav-swirl)" strokeWidth="1.2" />
                {/* Straight maroon band with a single gold line on top */}
                <rect x="0" y="189" width="1000" height="11" fill="url(#nav-maroon)" />
                <rect x="0" y="184" width="1000" height="5.5" fill="url(#nav-gold)" />              </svg>
              {/* Premium gold medallion on the left: graduation cap on an open book between laurel branches */}
              <div className="absolute left-3 sm:left-6 top-1/2 -translate-y-[56%] flex items-center justify-center">
                <span className="absolute w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[radial-gradient(circle,rgba(255,214,102,0.55),transparent_65%)]" />
                <span className="relative flex w-14 h-14 sm:w-[72px] sm:h-[72px] items-center justify-center rounded-full p-[2px] bg-[conic-gradient(from_210deg,#fff0a8,#c9962c,#fbe36a,#a86a05,#fff0a8)] shadow-[0_8px_18px_-8px_rgba(120,60,0,0.75)]">
                  <span className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-[radial-gradient(circle_at_35%_28%,#fffdf6_0%,#fbefd2_60%,#f1dcaa_100%)] ring-1 ring-inset ring-[#e8b531]/60">
                    <svg viewBox="0 0 140 100" className="w-[82%] h-auto drop-shadow-[0_1px_1px_rgba(120,60,0,0.35)]">
                      <defs>
                        <linearGradient id="nav-emblem" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0" stopColor="#f6d77a" />
                          <stop offset="0.45" stopColor="#c9962c" />
                          <stop offset="0.7" stopColor="#8a5a0e" />
                          <stop offset="1" stopColor="#d9a520" />
                        </linearGradient>
                      </defs>
                      <g fill="url(#nav-emblem)">
                        {[0, 1, 2, 3, 4].map((k) => (
                          <g key={k}>
                            <ellipse cx={18 + k * 1.4} cy={80 - k * 12} rx="3.4" ry="7" transform={`rotate(${-38 + k * 7} ${18 + k * 1.4} ${80 - k * 12})`} />
                            <ellipse cx={122 - k * 1.4} cy={80 - k * 12} rx="3.4" ry="7" transform={`rotate(${38 - k * 7} ${122 - k * 1.4} ${80 - k * 12})`} />
                          </g>
                        ))}
                        <path d="M26 92C14 78 12 50 23 26" fill="none" stroke="url(#nav-emblem)" strokeWidth="2" />
                        <path d="M114 92C126 78 128 50 117 26" fill="none" stroke="url(#nav-emblem)" strokeWidth="2" />
                        <path d="M70 90C59 83 45 81 33 82V57C45 56 59 58 70 65C81 58 95 56 107 57V82C95 81 81 83 70 90Z" />
                        <path d="M70 65V90" stroke="#fffaf0" strokeWidth="1.6" fill="none" />
                        <path d="M40 65C48 64 56 66 64 69M40 73C48 72 56 74 64 77M100 65C92 64 84 66 76 69M100 73C92 72 84 74 76 77" stroke="#fffaf0" strokeWidth="1.3" fill="none" />
                        <path d="M70 16L98 28L70 40L42 28Z" />
                        <path d="M55 34V44C55 44 61 50 70 50C79 50 85 44 85 44V34L70 40Z" />
                        <path d="M98 28V42" stroke="url(#nav-emblem)" strokeWidth="2" fill="none" />
                        <circle cx="98" cy="45" r="3" />
                      </g>
                    </svg>
                    {/* Light passing over the medallion */}
                    <span className="ll-shine absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent" />
                  </span>
                </span>
                {/* Twinkling sparkles */}
                <svg viewBox="0 0 10 10" className="absolute -top-1 -right-2 w-3 h-3 text-[#e8b531] animate-pulse"><path d="M5 0L6 4L10 5L6 6L5 10L4 6L0 5L4 4Z" fill="currentColor" /></svg>
                <svg viewBox="0 0 10 10" className="absolute bottom-0 -left-2 w-2 h-2 text-[#c9962c] animate-pulse [animation-delay:0.8s]"><path d="M5 0L6 4L10 5L6 6L5 10L4 6L0 5L4 4Z" fill="currentColor" /></svg>
              </div>
              {/* Golden glow behind the logo */}
              <span className="absolute left-1/2 top-1/2 w-44 h-44 sm:w-56 sm:h-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,214,102,0.45),transparent_62%)]" />
            </div>

            {/* Logo */}
            <Link
              href="/"
              className="relative hover:scale-105 transition-transform duration-200 flex items-center shrink-0"
              aria-label="ACHARIYA Home"
            >
              <Image
                src={logo}
                width={120}
                height={120}
                alt="ACHARIYA Logo"
                className="h-20 w-20 sm:h-24 sm:w-24 xl:h-20 xl:w-20 my-1 object-contain shadow-[0_8px_18px_-8px_rgba(120,60,0,0.6)]"
                priority
              />
            </Link>

            {/* Desktop nav items */}
            <div className="hidden xl:flex items-center gap-3 2xl:gap-7">
              {menuItems.map((item) => (
                <DesktopNavItem key={item.label} item={item} />
              ))}
            </div>

            {/* Admission button: bright gold pill with a passing light; maroon wipes across it on hover */}
            <div className="hidden xl:flex items-center">
              <Link
                href="/admissions"
                className="adm-btn group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[linear-gradient(180deg,#ffe45c_0%,#fad000_100%)] ring-1 ring-[#e8b800] text-[#14183a] font-bold text-sm px-6 py-3 shadow-[0_10px_20px_-8px_rgba(224,168,0,0.9)]"
              >
                <span className="ll-shine absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent" aria-hidden="true" />
                <span className="relative">Admissions 2027–28</span>
                <ArrowRight size={15} className="relative stroke-[2.5] transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Hamburger button (visible on mobile/tablet) */}
            <button
              onClick={() => setIsOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isOpen}
              aria-controls="mobile-drawer"
              className="xl:hidden absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl p-[2.5px] bg-[linear-gradient(140deg,#fff0a8_0%,#e8b531_45%,#a86a05_100%)] shadow-[0_10px_20px_-8px_rgba(122,15,20,0.75)] transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <span className="flex h-full w-full flex-col items-center justify-center gap-[5px] rounded-[calc(1rem-2.5px)] bg-[linear-gradient(140deg,#c4313a_0%,#98141a_50%,#7a0f14_100%)] px-[11px] sm:px-[13px]">
                <span className="block h-[3px] w-full rounded-full bg-white" />
                <span className="block h-[3px] w-full rounded-full bg-white" />
                <span className="block h-[3px] w-full rounded-full bg-white" />
              </span>
            </button>
          </nav>
          </div>
          </div>
        </div>
      </header>

      {/* ── Mobile/Tablet drawer ────────────────────────────────────────── */}
      <div
        id="mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={`fixed inset-0 z-[70] flex justify-end transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-[#0c1236]/70 backdrop-blur-sm"
          onClick={closeDrawer}
          aria-hidden="true"
        />

        <div
          className={`relative w-full max-w-[340px] bg-[linear-gradient(180deg,#1b2556_0%,#14183a_55%,#0c1236_100%)] border-l-[3px] border-brand-gold text-white h-full flex flex-col shadow-2xl transition-transform duration-300 z-10 ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex justify-between items-center px-5 py-4 border-b border-white/10 flex-shrink-0">
            <div className="flex items-center gap-3.5">
              <Image
                src={logo}
                width={48}
                height={48}
                alt="ACHARIYA Logo"
                className="h-11 w-auto object-contain rounded-lg bg-white p-0.5 ring-2 ring-brand-gold"
              />
              <div>
                <h4 className="font-heading font-black text-brand-gold text-lg uppercase tracking-wide leading-none">
                  ACHARIYA
                </h4>
                <p className="text-[9px] font-semibold text-white/75 tracking-[0.18em] uppercase mt-1">
                  World Class Education
                </p>
              </div>
            </div>
            <button
              onClick={closeDrawer}
              aria-label="Close menu"
              className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20 hover:bg-brand-red hover:ring-brand-red text-white transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold cursor-pointer"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-2">
                        <nav aria-label="Mobile navigation">
              <div className="divide-y divide-white/10">
                {menuItems.map((item) => (
                  <MobileAccordionItem
                    key={item.label}
                    item={item}
                    depth={0}
                    onClose={closeDrawer}
                  />
                ))}
              </div>
            </nav>
          </div>

          <div className="flex-shrink-0 border-t border-white/10 px-5 py-4 space-y-3 text-xs">
            <Link
              href="/admissions"
              onClick={closeDrawer}
              className="flex items-center justify-center gap-2 w-full bg-brand-gold hover:bg-[#ffe135] text-slate-900 font-bold text-sm py-3 rounded-full shadow-[0_10px_20px_-8px_rgba(250,208,0,0.6)] transition-colors"
            >
              Admissions 2027–28 <ArrowRight size={16} className="stroke-[2.5]" />
            </Link>
            <a href="tel:18008901969" className="flex items-center justify-center gap-2 text-white/85 hover:text-brand-gold text-xs font-medium transition-colors">
              <PhoneCall size={14} className="text-brand-gold" />
              1800 890 1969 (Toll Free)
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
