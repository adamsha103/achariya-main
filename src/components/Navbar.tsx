"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useCallback } from "react";
import logo from "@/assets/images/achariya-logos/Achariya-Logo-01.webp";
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
import Link from "next/link";
import { slugify } from "@/utils/slugify";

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

  return (
    <ul
      role="menu"
      className={`
        w-[260px] bg-white
        border border-slate-200/90
        shadow-2xl rounded-2xl py-2 scrollbar-thin
        transition-all duration-200 ease-out
        ${hasAnySubmenus ? "overflow-visible" : "max-h-[600px] overflow-y-auto"}
      `}
    >
      {items.map((item, idx) => (
        <FlyoutItem key={`${item.label}-${idx}`} item={item} depth={depth} />
      ))}
    </ul>
  );
}

function FlyoutItem({ item, depth }: { item: NavItem; depth: number }) {
  const [open, setOpen] = useState(false);
  const itemRef = useRef<HTMLLIElement>(null);
  const hasChildren = !!(item.children && item.children.length > 0);
  const [flipLeft, setFlipLeft] = useState(false);

  const handleMouseEnter = useCallback(() => {
    if (!hasChildren) return;
    setOpen(true);
    if (itemRef.current) {
      const rect = itemRef.current.getBoundingClientRect();
      const submenuWidth = 260;
      const wouldOverflow = rect.right + submenuWidth > window.innerWidth - 16;
      setFlipLeft(wouldOverflow);
    }
  }, [hasChildren]);

  const handleMouseLeave = useCallback(() => {
    setOpen(false);
  }, []);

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
      <li role="none">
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
      onMouseLeave={handleMouseLeave}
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
      <button
        className={`${labelCls} group`}
        aria-haspopup="true"
        aria-expanded={open}
      >
        <span>{item.label}</span>
        <ChevronDown
          size={14}
          className={`transition-transform duration-200 text-slate-400 group-hover:text-brand-red ${
            open ? "rotate-180 text-brand-red" : ""
          }`}
        />
        {underline}
      </button>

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
      <button
        onClick={() => setOpen((p) => !p)}
        style={{ paddingLeft: `${indent + 4}px` }}
        className={`
          w-full flex justify-between items-center ${depth === 0 ? "py-3.5" : "py-2"} text-left transition-colors duration-200 focus:outline-none cursor-pointer
          ${
            depth === 0
              ? "font-sans font-semibold text-[15px] text-white hover:text-brand-gold"
              : "text-sm font-medium text-white/80 hover:text-brand-gold"
          }
        `}
      >
        <span>{item.label}</span>
        <ChevronRight
          size={depth === 0 ? 16 : 14}
          className={`flex-shrink-0 transition-transform duration-250 mr-1 ${
            open ? "rotate-90 text-brand-gold" : "text-white/50"
          }`}
        />
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ${
          open ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0"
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
  const [menuItems, setMenuItems] = useState<NavItem[]>(navConfig);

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

  useEffect(() => {
    async function loadSchools() {
      try {
        const res = await fetch("/api/schools");
        const json = await res.json();
        if (json.success && json.data && json.data.length > 0) {
          const schools = json.data;
          const getSchoolsByBoard = (boardName: string) => {
            return schools
              .filter((school: any) => school.board === boardName)
              .map((school: any) => ({
                label: school.shortName,
                href: `/${slugify(school.state)}/${slugify(
                  school.district
                )}/${slugify(school.shortName)}`,
              }));
          };
          const getSchoolsByType = (type: string) => {
            return schools
              .filter((school: any) => school.type === type)
              .map((school: any) => ({
                label: school.shortName,
                href: `/${slugify(school.state)}/${slugify(
                  school.district
                )}/${slugify(school.shortName)}`,
              }));
          };
          const schoolList = [
            { label: "CBSE Schools", isHeader: true },
            ...getSchoolsByBoard("CBSE"),
            { label: "State Board Schools", isHeader: true },
            ...getSchoolsByBoard("State Board"),
            { label: "Primary Feeder Centers", isHeader: true },
            ...getSchoolsByType("FEEDER_CENTER"),
          ];
          // Fill "Our Institutions > The School" with the live school list
          const newConfig = navConfig.map((item) =>
            item.label === "Our Institutions"
              ? {
                  ...item,
                  children: item.children?.map((child) =>
                    child.label === "The School" ? { ...child, children: schoolList } : child
                  ),
                }
              : item
          );
          setMenuItems(newConfig);
        }
      } catch (err) {
        // Fallback silently
      }
    }
    loadSchools();
  }, []);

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
                href="tel:18008906019"
                className="flex items-center gap-1.5 hover:text-brand-yellow transition duration-200"
              >
                <PhoneCall size={14} className="text-white/90" />
                1800 890 6019 <span className="hidden sm:inline">(Toll Free)</span>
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
                href="mailto:admissions@achariya.org"
                className="hidden sm:flex items-center gap-1.5 hover:text-brand-yellow transition duration-200"
              >
                <Mail size={14} className="text-white/90" />
                admissions@achariya.org
              </a>
            </div>
          </div>
        </div>

        {/* ── Main navbar: white card sits half on the red band (cut-out look) ── */}
        <div
          className="relative w-full pt-1"
        >
          <div className="site-container">
          <nav
            aria-label="Main Navigation"
            className="bg-white rounded-2xl shadow-[0_10px_30px_-8px_rgba(80,0,6,0.25)] py-1 px-4 sm:px-6 flex items-center justify-between gap-4"
          >
            {/* Logo */}
            <Link
              href="/"
              className="hover:scale-105 transition-transform duration-200 flex items-center shrink-0"
              aria-label="Achariya Home"
            >
              <Image
                src={logo}
                width={96}
                height={96}
                alt="Achariya Logo"
                className="h-16 sm:h-[88px] w-auto object-contain"
                priority
              />
            </Link>

            {/* Desktop nav items */}
            <div className="hidden xl:flex items-center gap-3 2xl:gap-7">
              {menuItems.map((item) => (
                <DesktopNavItem key={item.label} item={item} />
              ))}
            </div>

            {/* Admission button (yellow pill) */}
            <div className="hidden xl:flex items-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 whitespace-nowrap bg-brand-gold hover:bg-[#ffe135] text-slate-900 font-bold text-xs xl:text-sm px-4 xl:px-6 py-3 rounded-full shadow-md shadow-amber-500/30 transition-all duration-200 hover:-translate-y-0.5"
              >
                Admission
                <ArrowRight size={15} className="stroke-[2.5]" />
              </Link>
            </div>

            {/* Hamburger button (visible on mobile/tablet) */}
            <button
              onClick={() => setIsOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isOpen}
              aria-controls="mobile-drawer"
              className="group xl:hidden w-11 h-11 rounded-xl bg-[linear-gradient(140deg,#b3262c_0%,#98141a_50%,#7a0f14_100%)] shadow-[0_8px_16px_-6px_rgba(122,15,20,0.7)] flex flex-col items-end justify-center gap-[5px] px-[11px] transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <span className="block h-[2.5px] w-full rounded-full bg-white" />
              <span className="block h-[2.5px] w-3/5 rounded-full bg-brand-gold transition-all duration-300 group-hover:w-full" />
              <span className="block h-[2.5px] w-full rounded-full bg-white" />
            </button>
          </nav>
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
                alt="Achariya Logo"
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
              href="/contact"
              onClick={closeDrawer}
              className="flex items-center justify-center gap-2 w-full bg-brand-gold hover:bg-[#ffe135] text-slate-900 font-bold text-sm py-3 rounded-full shadow-[0_10px_20px_-8px_rgba(250,208,0,0.6)] transition-colors"
            >
              Admission <ArrowRight size={16} className="stroke-[2.5]" />
            </Link>
            <a href="tel:18008906019" className="flex items-center justify-center gap-2 text-white/85 hover:text-brand-gold text-xs font-medium transition-colors">
              <PhoneCall size={14} className="text-brand-gold" />
              1800 890 6019 (Toll Free)
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
