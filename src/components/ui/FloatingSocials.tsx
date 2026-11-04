"use client";

import { motion } from "framer-motion";

// Brand marks drawn inline (24×24, filled) so they inherit the current text colour.
const socials = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/AchariyaWorldClassEducation/",
    path: "M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9z",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/achariya_world_class_education",
    path: "M12 7.4A4.6 4.6 0 1 0 12 16.6 4.6 4.6 0 0 0 12 7.4zm0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm4.8-8.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2zM20.9 8c-.1-1.4-.4-2.7-1.5-3.7S17.4 2.9 16 2.8C14.6 2.7 9.4 2.7 8 2.8c-1.4.1-2.7.4-3.7 1.5S2.9 6.6 2.8 8c-.1 1.4-.1 6.6 0 8 .1 1.4.4 2.7 1.5 3.7s2.3 1.4 3.7 1.5c1.4.1 6.6.1 8 0 1.4-.1 2.7-.4 3.7-1.5s1.4-2.3 1.5-3.7c.1-1.4.1-6.6 0-8zm-2 9.9a3 3 0 0 1-1.7 1.7c-1.2.5-4 .4-5.2.4s-4 .1-5.2-.4a3 3 0 0 1-1.7-1.7c-.5-1.2-.4-4-.4-5.2s-.1-4 .4-5.2a3 3 0 0 1 1.7-1.7C8 5.3 10.8 5.4 12 5.4s4-.1 5.2.4a3 3 0 0 1 1.7 1.7c.5 1.2.4 4 .4 5.2s.1 4-.4 5.2z",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/c/AchariyaWorldClassEducation",
    path: "M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/achariya-world-class-institutions",
    path: "M6.9 8.8H3.6V20h3.3V8.8zM5.3 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM20.4 13.6c0-3-.7-5.1-4.1-5.1-1.7 0-2.8.9-3.2 1.8V8.8H9.9V20h3.3v-5.5c0-1.5.3-2.9 2.1-2.9s1.8 1.7 1.8 3V20h3.3v-6.4z",
  },
  {
    name: "X (Twitter)",
    href: "https://x.com/achariyaschools",
    path: "M17.8 3h3l-6.6 7.6L22 21h-6.1l-4.8-6.3L5.6 21h-3l7.1-8.1L2.2 3h6.2l4.3 5.7L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z",
  },
];

export default function FloatingSocials() {
  return (
    <div className="fixed left-0 top-1/2 -translate-y-1/2 z-50 hidden lg:block">
    <motion.div
      className="flex flex-col items-center gap-2 py-3 px-2 rounded-r-2xl bg-[linear-gradient(180deg,#b3262c_0%,#98141a_45%,#7a0f14_100%)] shadow-[0_12px_30px_-10px_rgba(120,0,8,0.55)] select-none"
      initial={{ x: -70 }}
      animate={{ x: 0 }}
      transition={{ type: "spring", stiffness: 220, damping: 22 }}
    >
      {/* Gold accent line */}
      <span className="w-5 h-[3px] rounded-full bg-brand-gold mb-1" aria-hidden="true" />

      {socials.map((social, index) => (
        <motion.a
          key={social.name}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.name}
          className="group relative flex items-center justify-center w-10 h-10 rounded-full bg-white/10 ring-1 ring-white/25 text-white transition-colors duration-300 hover:bg-white hover:text-brand-red hover:ring-brand-gold"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.25 + index * 0.08, type: "spring", stiffness: 300, damping: 20 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-current" aria-hidden="true">
            <path d={social.path} />
          </svg>

          {/* Name slides out on hover */}
          <span className="pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-lg bg-[#14183a] px-3 py-1.5 text-xs font-semibold text-white shadow-lg opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
            {social.name}
          </span>
        </motion.a>
      ))}

      <span className="w-5 h-[3px] rounded-full bg-brand-gold mt-1" aria-hidden="true" />
    </motion.div>
    </div>
  );
}
