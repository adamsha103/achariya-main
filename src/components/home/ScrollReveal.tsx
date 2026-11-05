"use client";

import { useEffect } from "react";

// Longest entrance on a card, including the Our Campuses curve and medal
const CLEANUP_MS = 1700;

// Headings and cards to reveal; the items of a grid are returned one by one so they can stagger.
function collect(parent: Element, depth = 0): { el: HTMLElement; order: number }[] {
  const found: { el: HTMLElement; order: number }[] = [];
  const isGrid = depth > 0;
  Array.from(parent.children).forEach((child, i) => {
    if (!(child instanceof HTMLElement) || child.hasAttribute("data-no-reveal")) return;
    const style = getComputedStyle(child);
    if (style.display === "none" || style.position === "absolute" || style.animationName !== "none") return;
    if (style.display === "grid" && child.children.length > 1 && depth < 2) found.push(...collect(child, depth + 1));
    else found.push({ el: child, order: isGrid ? i : 0 });
  });
  return found;
}

// Home page: headings and cards rise and fade in, and the gold section dividers sweep across, as they scroll into view.
// Only what starts below the screen is hidden, and only once this has run, so the page still shows in full without it.
export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const stagger = window.matchMedia("(min-width: 640px)").matches ? 90 : 0;
    const timers: number[] = [];
    const items: { el: Element; wait: string; run: string }[] = [];
    const isBelowScreen = (el: Element) => el.getBoundingClientRect().top >= window.innerHeight;

    // The hero and news ticker are already on screen
    Array.from(document.querySelectorAll("main section")).slice(2).forEach((section) => {
      section.querySelectorAll(".site-container").forEach((container) => {
        if (container.parentElement?.closest(".site-container")) return;
        collect(container, getComputedStyle(container).display === "grid" ? 1 : 0).forEach(({ el, order }) => {
          if (!isBelowScreen(el)) return;
          el.style.setProperty("--reveal-delay", `${Math.min(order, 5) * stagger}ms`);
          items.push({ el, wait: "reveal-wait", run: "reveal-in" });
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
  }, []);

  return null;
}
