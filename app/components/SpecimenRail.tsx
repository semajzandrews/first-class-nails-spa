"use client";

import { useEffect, useRef } from "react";

type Spec = { src: string; alt: string; cap: string; no: string };

const SPECIMENS: Spec[] = [
  { src: "/img/spec-mauve.jpg", no: "No. 01", cap: "Soft mauve gel, mirror finish", alt: "A manicured hand with soft mauve gel polish, glossy finish" },
  { src: "/img/art-magenta.jpg", no: "No. 02", cap: "Hand-painted magenta accent", alt: "Hand with magenta nails and freehand painted accent art" },
  { src: "/img/spec-magenta.jpg", no: "No. 03", cap: "Bright magenta, square tip", alt: "Close up of bright magenta square nails" },
  { src: "/img/tone-almond.jpg", no: "No. 04", cap: "Almond shape, warm neutral", alt: "Almond shaped nails in a warm neutral on a medium skin tone hand" },
  { src: "/img/spec-nude.jpg", no: "No. 05", cap: "Clean nude, everyday set", alt: "Neutral nude manicure, soft and clean" },
  { src: "/img/pedicure.jpg", no: "No. 06", cap: "Deluxe pedicure finish", alt: "A finished deluxe pedicure" },
];

export default function SpecimenRail() {
  const wrapRef = useRef<HTMLDivElement | null>(null);

  // light drag-to-scroll so the rail feels handled, not just auto
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    let down = false;
    let startX = 0;
    let startScroll = 0;
    const onDown = (e: PointerEvent) => {
      down = true;
      startX = e.clientX;
      startScroll = wrap.scrollLeft;
      wrap.classList.add("dragging");
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      wrap.scrollLeft = startScroll - (e.clientX - startX);
    };
    const onUp = () => {
      down = false;
      wrap.classList.remove("dragging");
    };
    wrap.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      wrap.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  // duplicate the set so the drift loop is seamless (-50%)
  const loop = [...SPECIMENS, ...SPECIMENS];

  return (
    <div
      ref={wrapRef}
      className="rail-wrap no-bar overflow-x-auto"
      style={{ touchAction: "pan-y" }}
    >
      <div className="rail drift">
        {loop.map((s, i) => (
          <figure
            key={`${s.src}-${i}`}
            className="w-[64vw] max-w-[300px] shrink-0 select-none sm:w-[300px]"
          >
            <div className="plate aspect-[4/5] rounded-[3px]">
              <img src={s.src} alt={s.alt} loading="lazy" draggable={false} />
            </div>
            <figcaption className="mt-3 flex items-baseline justify-between gap-3">
              <span className="spec-no">{s.no}</span>
              <span className="text-right text-[0.86rem] text-ink-soft">
                {s.cap}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
