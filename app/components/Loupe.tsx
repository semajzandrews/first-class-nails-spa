"use client";

import { useEffect, useRef } from "react";

/* The signature: a jeweler's loupe the visitor drags across a macro of
   First Class's real navy-French work. The surround is graded to deep
   sapphire duotone; the true craft resolves sharp + full-colour under the
   lens. Idle = the loupe drifts on its own so it is alive untouched. */
export default function Loupe() {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const set = (xPct: number, yPct: number) => {
      stage.style.setProperty("--mx", `${xPct}%`);
      stage.style.setProperty("--my", `${yPct}%`);
    };

    if (reduce) {
      set(50, 40);
      return;
    }

    let idle = true;
    let lastInteract = 0;
    let raf = 0;
    let t = 0;

    const onMove = (clientX: number, clientY: number) => {
      const rect = stage.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * 100;
      const y = ((clientY - rect.top) / rect.height) * 100;
      set(Math.max(0, Math.min(100, x)), Math.max(0, Math.min(100, y)));
      idle = false;
      lastInteract = performance.now();
    };

    const onPointer = (e: PointerEvent) => onMove(e.clientX, e.clientY);
    const onTouch = (e: TouchEvent) => {
      if (e.touches[0]) onMove(e.touches[0].clientX, e.touches[0].clientY);
    };

    stage.addEventListener("pointermove", onPointer, { passive: true });
    stage.addEventListener("touchmove", onTouch, { passive: true });

    // idle drift: gentle lissajous sweep across the macro
    const loop = (now: number) => {
      if (idle) {
        t += 0.006;
        // biased toward the right (text-free) side so the lens lingers
        // off the headline; still sweeps left to invite interaction
        const x = 62 + Math.sin(t) * 24;
        const y = 44 + Math.sin(t * 0.74 + 1.2) * 16;
        set(x, y);
      } else if (now - lastInteract > 2600) {
        idle = true; // resume drifting after a pause
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      stage.removeEventListener("pointermove", onPointer);
      stage.removeEventListener("touchmove", onTouch);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className="loupe-stage absolute inset-0"
      aria-hidden="true"
    >
      {/* graded sapphire-duotone base */}
      <img
        src="/work/hero-navy-french.jpg"
        alt=""
        className="loupe-img loupe-base"
        draggable={false}
      />
      <div className="loupe-base-tint" />
      {/* true-colour reveal, masked to the lens */}
      <img
        src="/work/hero-navy-french.jpg"
        alt=""
        className="loupe-img loupe-reveal"
        draggable={false}
      />
      <div className="loupe-ring" />
    </div>
  );
}
