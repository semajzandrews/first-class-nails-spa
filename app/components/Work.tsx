"use client";

import { useEffect, useRef } from "react";

type Piece = { src: string; alt: string; title: string; note: string };

const PIECES: Piece[] = [
  {
    src: "/work/chrome-french.jpg",
    alt: "Almond-shaped nails in a pearl chrome French finish",
    title: "Pearl Chrome French",
    note: "Almond shape, glassy chrome overlay",
  },
  {
    src: "/work/mono-swirl.jpg",
    alt: "Square nails hand-painted with black and white freehand line work",
    title: "Freehand Line Work",
    note: "Black on white, painted by hand",
  },
  {
    src: "/work/magenta-hearts.jpg",
    alt: "Almond nails in magenta gel with nude negative-space heart accents",
    title: "Magenta & Negative Space",
    note: "Gel colour with cut-out hearts",
  },
  {
    src: "/work/pedicure.jpg",
    alt: "A finished deluxe pedicure in a clean classic white",
    title: "Deluxe Pedicure",
    note: "Classic white, fully reclined chair",
  },
];

export default function Work() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduce) return;

    let interacting = false;
    let lastTouch = 0;
    let raf = 0;

    const half = () => wrap.scrollWidth / 2;
    const step = () => {
      if (!interacting && performance.now() - lastTouch > 1800) {
        wrap.scrollLeft += 0.45;
      }
      if (wrap.scrollLeft >= half()) wrap.scrollLeft -= half();
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);

    const enter = () => (interacting = true);
    const leave = () => {
      interacting = false;
      lastTouch = performance.now();
    };
    wrap.addEventListener("pointerenter", enter);
    wrap.addEventListener("pointerleave", leave);
    wrap.addEventListener("pointerdown", enter);
    window.addEventListener("pointerup", leave);
    wrap.addEventListener("touchstart", enter, { passive: true });
    wrap.addEventListener("touchend", leave, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      wrap.removeEventListener("pointerenter", enter);
      wrap.removeEventListener("pointerleave", leave);
      wrap.removeEventListener("pointerdown", enter);
      window.removeEventListener("pointerup", leave);
      wrap.removeEventListener("touchstart", enter);
      wrap.removeEventListener("touchend", leave);
    };
  }, []);

  const tiles = [...PIECES, ...PIECES];

  return (
    <div
      ref={wrapRef}
      className="no-scrollbar flex gap-3 overflow-x-auto pb-2 md:gap-5"
      style={{ scrollbarWidth: "none" }}
    >
      {tiles.map((p, i) => (
        <figure
          key={i}
          className="group relative shrink-0 overflow-hidden rounded-[3px] bg-night-2"
          style={{ width: "clamp(232px, 64vw, 320px)" }}
        >
          <div className="aspect-[3/4] overflow-hidden">
            <img
              src={p.src}
              alt={i < PIECES.length ? p.alt : ""}
              aria-hidden={i >= PIECES.length}
              loading="lazy"
              draggable={false}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgba(5,10,26,0.97)] via-[rgba(5,10,26,0.62)] to-transparent p-4 pt-16">
            <figcaption>
              <span className="block font-display text-lg leading-tight text-bone [text-shadow:0_1px_8px_rgba(0,0,0,0.6)]">
                {p.title}
              </span>
              <span className="mt-0.5 block text-[0.78rem] text-bone-soft/90 [text-shadow:0_1px_6px_rgba(0,0,0,0.6)]">
                {p.note}
              </span>
            </figcaption>
          </div>
        </figure>
      ))}
    </div>
  );
}
