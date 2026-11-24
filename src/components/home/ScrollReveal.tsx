"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { hasStrongMotion } from "@/lib/strongMotion";

// Longest entrance on a card, including the Our Campuses curve and medal
const CLEANUP_MS = 1700;
const CONTAINERS = ".site-container, .container";

// Headings and cards to reveal; the items of a grid are returned one by one so they can stagger.
function collect(parent: Element, depth = 0): { el: HTMLElement; order: number }[] {
  const found: { el: HTMLElement; order: number }[] = [];
  const isGrid = depth > 0;
  Array.from(parent.children).forEach((child, i) => {
    if (!(child instanceof HTMLElement) || child.hasAttribute("data-no-reveal")) return;
    const style = getComputedStyle(child);
    if (style.display === "none" || style.position === "absolute" || !["none", "textRise", "textGleam"].includes(style.animationName)) return;
    if (style.display === "grid" && child.children.length > 1 && depth < 2) found.push(...collect(child, depth + 1));
    // A block taller than the screen reveals its parts, otherwise most of it would pass without animating
    else if (child.offsetHeight > window.innerHeight && child.children.length > 1 && depth < 4) found.push(...collect(child, depth + 1));
    else found.push({ el: child, order: isGrid ? i : 0 });
  });
  return found;
}

// Every page: headings, text and cards rise and fade in, and the gold section dividers sweep across, as they scroll into view.
// This only marks what has come into view; globals.css does the animating.
// Only what starts below the screen is hidden, and only once this has run, so the page still shows in full without it.
export default function ScrollReveal() {
  const pathname = usePathname();

  // Smooth scrolling: animations inside a section that is off screen wait (.anim-off in globals.css),
  // so the browser only animates what can be seen. They carry on as the section nears the screen.
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const parts = Array.from(document.querySelectorAll("main section, main [data-anim]"));
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.target.classList.toggle("anim-off", !entry.isIntersecting)),
      { rootMargin: "150px 0px 150px 0px" }
    );
    parts.forEach((part) => observer.observe(part));
    return () => {
      observer.disconnect();
      parts.forEach((part) => part.classList.remove("anim-off"));
    };
  }, [pathname]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const stagger = window.matchMedia("(min-width: 640px)").matches ? 90 : 0;
    // Campus Life, Media and Connect pages use the stronger, swinging entrance (reveal-card in globals.css)
    const run = hasStrongMotion(pathname) ? "reveal-card" : "reveal-in";
    const timers: number[] = [];
    const items: { el: Element; wait: string; run: string }[] = [];
    const isBelowScreen = (el: Element) => el.getBoundingClientRect().top >= window.innerHeight;

    // The hero is already on screen, and on the home page the news ticker too
    Array.from(document.querySelectorAll("main section")).slice(pathname === "/" ? 2 : 1).forEach((section) => {
      // Some sections are the container themselves, and some have no container at all
      const inner = section.matches(CONTAINERS) ? [section] : Array.from(section.querySelectorAll(CONTAINERS));
      const containers = inner.length || section.parentElement?.closest("section") ? inner : [section];
      containers.forEach((container) => {
        if (container.parentElement?.closest(CONTAINERS)) return;
        collect(container, getComputedStyle(container).display === "grid" ? 1 : 0).forEach(({ el, order }) => {
          if (!isBelowScreen(el)) return;
          el.style.setProperty("--reveal-delay", `${Math.min(order, 5) * stagger}ms`);
          items.push({ el, wait: "reveal-wait", run });
        });
      });
      section.querySelectorAll(":scope > svg.inset-x-0.bottom-0, :scope svg[data-wave]").forEach((wave) => {
        if (isBelowScreen(wave)) items.push({ el: wave, wait: "wave-wait", run: "wave-in" });
      });
    });

    const byElement = new Map(items.map((item) => [item.el, item]));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const item = byElement.get(entry.target);
          if (!item) return;
          // Already scrolled past, for example after a jump down the page: just show it
          if (!entry.isIntersecting && entry.boundingClientRect.bottom >= 0) return;
          observer.unobserve(entry.target);
          entry.target.classList.remove(item.wait);
          if (!entry.isIntersecting) return;
          entry.target.classList.add(item.run);
          timers.push(window.setTimeout(() => entry.target.classList.remove(item.run), CLEANUP_MS + 500));
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -6% 0px" }
    );

    items.forEach((item) => {
      item.el.classList.add(item.wait);
      observer.observe(item.el);
    });

    return () => {
      observer.disconnect();
      timers.forEach((t) => clearTimeout(t));
      items.forEach((item) => item.el.classList.remove(item.wait, item.run));
    };
  }, [pathname]);

  return null;
}
