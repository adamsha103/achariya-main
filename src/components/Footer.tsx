"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, Smartphone, Mail, MapPin, MessageCircle, ChevronRight, Building2 } from "lucide-react";
import logo from "@/assets/images/achariya-logos/Achariya-Logo-01.webp";
import { allSchoolsData } from "@/data/allSchoolsData";

// Shown in the campuses row until the school database returns data
const FEATURED_CAMPUSES = [
  "Achariya Siksha Mandir (ASM)",
  "SSV School",
  "Achariya Arts & Science College",
  "Achariya College of Engineering & Technology",
];

const LINK_COLUMNS = [
  {
    title: "Quick Links",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Founder & Chief Mentor", href: "/founder" },
      { label: "Awards & Honours", href: "/awards" },
      { label: "Find Your Campus", href: "/#find-campuses" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Campus Life",
    links: [
      { label: "Curriculum", href: "/academics/curriculam" },
      { label: "Higher Education", href: "/academics/higher-education" },
      { label: "Sports", href: "/beyond-academics/sports" },
      { label: "5 Arts", href: "/beyond-academics/five-arts" },
      { label: "Blog", href: "/blogs" },
    ],
  },
];

export default function Footer() {
  const [schools, setSchools] = useState<any[]>(allSchoolsData);

  useEffect(() => {
    async function loadSchools() {
      try {
        const res = await fetch("/api/schools");
        const json = await res.json();
        if (json.success && json.data && json.data.length > 0) {
          setSchools(json.data);
        }
      } catch (err) {
        // Safe fallback is allSchoolsData
      }
    }
    loadSchools();
  }, []);

  const socialLinks = [
    {
      name: "Facebook",
      href: "https://www.facebook.com/AchariyaWorldClassEducation/",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M9 8H7v3h2v9h3v-9h3l.5-3H12V6c0-.88.72-1 1-1h2V2h-3C9.72 2 9 3.22 9 5v3z" />
        </svg>
      ),
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/achariya_world_class_education",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
    },
    {
      name: "YouTube",
      href: "https://www.youtube.com/c/AchariyaWorldClassEducation",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.507a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.871.507 9.388.507 9.388.507s7.517 0 9.388-.507a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/company/achariya-world-class-institutions",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M6.9 8.8H3.6V20h3.3V8.8zM5.3 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM20.4 13.6c0-3-.7-5.1-4.1-5.1-1.7 0-2.8.9-3.2 1.8V8.8H9.9V20h3.3v-5.5c0-1.5.3-2.9 2.1-2.9s1.8 1.7 1.8 3V20h3.3v-6.4z" />
        </svg>
      ),
    },
    {
      name: "X (Twitter)",
      href: "https://x.com/achariyaschools",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top_left,#22285a_0%,#14183A_55%,#0f1230_100%)] text-white/80 font-sans pt-16 pb-8">
      {/* Gold-to-red top accent and soft glows */}
      <span className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#fad000,var(--home-red,#98141a),#fad000)]" aria-hidden="true" />
      <span className="pointer-events-none absolute -top-40 -left-40 w-96 h-96 rounded-full bg-brand-red/15 blur-3xl" aria-hidden="true" />
      <span className="pointer-events-none absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-brand-gold/10 blur-3xl" aria-hidden="true" />

      <div className="relative site-container space-y-12">
        {/* Row 1: brand, links, contact */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr] gap-10 border-b border-white/10 pb-12">
          {/* Brand */}
          <div className="space-y-5">
            <Link href="/" className="inline-flex items-center gap-3 group" aria-label="Achariya home">
              <span className="rounded-2xl bg-white p-1.5 ring-2 ring-brand-gold shadow-lg shadow-black/30 transition-transform duration-300 group-hover:scale-105">
                <Image src={logo} alt="Achariya logo" width={56} height={56} className="h-14 w-auto object-contain" />
              </span>
              <span className="leading-tight">
                <span className="block font-heading font-black text-2xl tracking-wide bg-[linear-gradient(90deg,#ffe98a,#fad000,#f5a300)] bg-clip-text text-transparent">
                  ACHARIYA
                </span>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.25em] text-white/70">
                  World Class Education
                </span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-white/70 max-w-sm">
              Since 1998, nurturing confident, compassionate learners across 43 schools and 3 college streams in
              Puducherry, Chennai and Tamil Nadu.
            </p>
            <p className="font-heading font-bold text-brand-gold text-sm italic">Empowering Minds… Enriching Lives.</p>
            <div className="flex gap-3">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 ring-1 ring-white/20 hover:bg-brand-red hover:ring-brand-red text-white hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center"
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {LINK_COLUMNS.map((col) => (
            <div key={col.title} className="lg:border-l lg:border-white/10 lg:pl-8">
              <h4 className="font-heading font-bold text-white uppercase text-sm tracking-wider">{col.title}</h4>
              <span className="mt-2 block h-[3px] w-8 rounded-full bg-brand-gold" />
              <ul className="mt-5 space-y-3 text-sm">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="group inline-flex items-center gap-2 text-white/75 hover:text-brand-gold transition-colors">
                      <ChevronRight size={15} className="text-brand-gold transition-transform group-hover:translate-x-0.5" />
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div className="lg:border-l lg:border-white/10 lg:pl-8">
            <h4 className="font-heading font-bold text-white uppercase text-sm tracking-wider">Get in Touch</h4>
            <span className="mt-2 block h-[3px] w-8 rounded-full bg-brand-gold" />
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a href="tel:18008906019" className="flex items-center gap-3 text-white hover:text-brand-gold transition-colors">
                  <span className="w-9 h-9 shrink-0 rounded-xl bg-white/10 text-brand-gold flex items-center justify-center"><Phone size={16} /></span>
                  <span>
                    <span className="block font-semibold">1800 890 6019</span>
                    <span className="block text-xs text-white/55">Admission Helpdesk · Toll-Free</span>
                  </span>
                </a>
              </li>
              <li>
                <a href="tel:+916232396232" className="flex items-center gap-3 text-white hover:text-brand-gold transition-colors">
                  <span className="w-9 h-9 shrink-0 rounded-xl bg-white/10 text-brand-gold flex items-center justify-center"><Smartphone size={16} /></span>
                  <span>
                    <span className="block font-semibold">+91 62323 96232</span>
                    <span className="block text-xs text-white/55">Admission Helpdesk</span>
                  </span>
                </a>
              </li>
              <li>
                <a href="mailto:admissions@achariya.org" className="flex items-center gap-3 text-white hover:text-brand-gold transition-colors">
                  <span className="w-9 h-9 shrink-0 rounded-xl bg-white/10 text-brand-gold flex items-center justify-center"><Mail size={16} /></span>
                  <span>
                    <span className="block font-semibold break-all">admissions@achariya.org</span>
                    <span className="block text-xs text-white/55">Email Support</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="https://maps.google.com/?q=Achariyapuram,+Villianur,+Puducherry+605110"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3 text-white hover:text-brand-gold transition-colors"
                >
                  <span className="w-9 h-9 shrink-0 rounded-xl bg-white/10 text-brand-gold flex items-center justify-center"><MapPin size={16} /></span>
                  <span>
                    <span className="block text-xs text-white/55">Corporate Headquarters</span>
                    <span className="block font-semibold leading-snug">Achariyapuram, Villianur, Puducherry – 605 110, India</span>
                  </span>
                </a>
              </li>
              <li>
                <a href="https://wa.me/916232396232" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-emerald-500 hover:bg-emerald-600 ring-2 ring-emerald-300/50 text-white font-bold text-xs px-5 py-2.5 shadow-lg shadow-emerald-900/30 transition-colors">
                  <MessageCircle size={15} /> Chat on WhatsApp <ChevronRight size={14} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Row 2: Campuses */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-8">
          <h4 className="shrink-0 font-heading font-black text-white uppercase text-sm tracking-widest text-center lg:text-left">
            Achariya Group Campuses
          </h4>
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
            {(schools.length > 0
              ? schools.map((s) => ({ key: s.id ?? s.shortName, name: s.shortName, title: s.schoolName, href: s.website || "/#find-campuses", external: Boolean(s.website) }))
              : FEATURED_CAMPUSES.map((c) => ({ key: c, name: c, title: c, href: "/#find-campuses", external: false }))
            ).map((c) => (
              <a
                key={c.key}
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noreferrer" } : {})}
                title={c.title}
                className="group flex items-center gap-3 rounded-xl bg-white/[0.06] ring-1 ring-white/15 hover:ring-brand-gold/60 hover:bg-white/10 px-4 py-3 transition-all"
              >
                <Building2 size={22} className="shrink-0 text-brand-gold" />
                <span className="flex-1 text-xs sm:text-sm font-semibold text-white leading-snug">{c.name}</span>
                <ChevronRight size={16} className="shrink-0 text-brand-gold transition-transform group-hover:translate-x-1" />
              </a>
            ))}
          </div>
        </div>

        {/* Row 3: copyright and legal links */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-white/70 gap-4">
          <p className="text-center md:text-left">
            &copy; {new Date().getFullYear()} ACHARIYA World Class Education. All Rights Reserved. Empowering Minds... Enriching Lives.
          </p>
          <div className="flex items-center gap-4 font-semibold">
            <a href="#privacy" className="text-white hover:text-brand-gold transition-colors duration-200">Privacy Policy</a>
            <span className="text-white/30">|</span>
            <a href="#terms" className="text-white hover:text-brand-gold transition-colors duration-200">Terms of Service</a>
            <span className="text-white/30">|</span>
            <a href="#faqs" className="text-white hover:text-brand-gold transition-colors duration-200">FAQs</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
