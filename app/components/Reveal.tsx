"use client";

import { useEffect } from "react";

/* Arms reveals only when the tab is visible and motion is allowed.
   Unarmed = content fully visible (no-JS / reduced-motion / hidden tab safe).
   IO staggers the reveal; a 1.6s fallback guarantees nothing stays hidden. */
export default function Reveal() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduce || document.visibilityState !== "visible") return;

    root.classList.add("reveal-armed");
    const items = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const delay = Number(el.dataset.delay || 0);
            window.setTimeout(() => el.classList.add("in"), delay);
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
    );
    items.forEach((el) => io.observe(el));

    // ultimate safety: never leave content hidden
    const fallback = window.setTimeout(() => {
      items.forEach((el) => el.classList.add("in"));
    }, 1600);

    return () => {
      io.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  return null;
}
