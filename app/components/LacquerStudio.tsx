"use client";

import { useEffect, useRef, useState } from "react";

/* The signature instrument. A row of lacquer chips: tap one and the whole
   page repaints its live --lac accent in real time (the "color is the craft"
   pitch made literal). The hero word "lacquer" fills with the chosen color as
   you scroll, like dipping a nail. Degrades to a static gallery with no JS and
   honors prefers-reduced-motion. */

type Lac = { name: string; hex: string; soft: string; line: string };

const LACQUERS: Lac[] = [
  { name: "House Garnet", hex: "#9c1c3e", soft: "rgba(156,28,62,0.14)", line: "rgba(156,28,62,0.30)" },
  { name: "Bordeaux", hex: "#5e1224", soft: "rgba(94,18,36,0.14)", line: "rgba(94,18,36,0.30)" },
  { name: "Coral Ember", hex: "#d8553f", soft: "rgba(216,85,63,0.16)", line: "rgba(216,85,63,0.32)" },
  { name: "Mandarin", hex: "#e08522", soft: "rgba(224,133,34,0.16)", line: "rgba(224,133,34,0.32)" },
  { name: "Sap Green", hex: "#2f5d3a", soft: "rgba(47,93,58,0.15)", line: "rgba(47,93,58,0.32)" },
  { name: "Cobalt Ink", hex: "#2a4a8c", soft: "rgba(42,74,140,0.15)", line: "rgba(42,74,140,0.32)" },
  { name: "Plum Velvet", hex: "#5b3470", soft: "rgba(91,52,112,0.16)", line: "rgba(91,52,112,0.32)" },
  { name: "Chrome Taupe", hex: "#8d8473", soft: "rgba(141,132,115,0.18)", line: "rgba(141,132,115,0.34)" },
  { name: "Petal Nude", hex: "#c98a86", soft: "rgba(201,138,134,0.18)", line: "rgba(201,138,134,0.34)" },
];

export default function LacquerStudio() {
  const [active, setActive] = useState(0);
  const wordRef = useRef<HTMLDivElement | null>(null);

  // apply the live accent to the document root
  useEffect(() => {
    const l = LACQUERS[active];
    const root = document.documentElement;
    root.style.setProperty("--lac", l.hex);
    root.style.setProperty("--lac-soft", l.soft);
    root.style.setProperty("--lac-line", l.line);
  }, [active]);

  // scroll-driven pour of the hero word
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = wordRef.current;
    if (!el) return;
    if (reduce) {
      el.style.setProperty("--pour", "0%"); // fully filled when motion is off
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0% pour (full color) when the word reaches mid-screen; 100% (empty) far below
      const t = Math.min(1, Math.max(0, (r.top - vh * 0.25) / (vh * 0.6)));
      el.style.setProperty("--pour", `${(t * 100).toFixed(1)}%`);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const current = LACQUERS[active];

  return (
    <div className="w-full">
      {/* the dip word */}
      <div ref={wordRef} className="lacquer-word font-display text-[clamp(3.4rem,15vw,9rem)] leading-[0.86]">
        lacquer
        <span className="fill" aria-hidden="true">
          lacquer
        </span>
      </div>

      {/* the chips */}
      <div className="mt-9 max-w-xl">
        <div className="flex items-center justify-between">
          <span className="spec-no">Dip a color</span>
          <span className="font-display text-[1.15rem] text-ink">
            {current.name}
          </span>
        </div>
        <ul
          className="mt-4 grid grid-cols-9 gap-2.5 sm:gap-3"
          role="listbox"
          aria-label="Choose a lacquer to paint the page"
        >
          {LACQUERS.map((l, i) => (
            <li key={l.name}>
              <button
                className="chip"
                style={{ background: l.hex }}
                data-on={i === active}
                role="option"
                aria-selected={i === active}
                aria-label={l.name}
                title={l.name}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
              />
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[0.92rem] leading-relaxed text-ink-dim">
          Color is the whole craft here. Tap a lacquer and watch the studio take
          it on. The right shade changes everything.
        </p>
      </div>
    </div>
  );
}
