"use client";

import { useEffect } from "react";

// Starts the `.he-enter` entrance animations only when each element scrolls into view.
// Until then the animation waits, paused on its first frame (see `.he-enter` in globals.css).
export default function ScrollEnter() {
  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>(".he-enter:not(.is-in)");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -8% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
