"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#work", label: "The Work" },
  { href: "#services", label: "Services" },
  { href: "#visit", label: "Visit" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? "bg-[rgba(8,16,39,0.82)] backdrop-blur-md border-b border-[var(--hair)]"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 md:px-8">
        <a href="#top" className="group -my-3 flex min-h-[44px] items-center gap-2 py-3" aria-label="First Class Nails and Spa, home">
          <span className="font-display text-[1.18rem] leading-none tracking-tight text-bone">
            First Class
          </span>
          <span className="hidden text-[0.62rem] font-bold uppercase tracking-[0.34em] text-lapis-lum sm:inline">
            Nails &amp; Spa
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[0.86rem] font-medium text-bone-dim transition-colors hover:text-bone"
            >
              {l.label}
            </a>
          ))}
          <a href="tel:+19733130027" className="btn-call text-[0.86rem]">
            <PhoneGlyph /> (973) 313-0027
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--hair)] text-bone md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <span className="relative block h-3 w-5">
            <span
              className={`absolute left-0 h-[1.5px] w-5 bg-current transition-transform duration-300 ${
                open ? "top-1.5 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-1.5 h-[1.5px] w-5 bg-current transition-opacity duration-200 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 h-[1.5px] w-5 bg-current transition-transform duration-300 ${
                open ? "top-1.5 -rotate-45" : "top-3"
              }`}
            />
          </span>
        </button>
      </nav>

      {open && (
        <div className="border-t border-[var(--hair)] px-5 pb-6 pt-2 md:hidden">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b border-[var(--hair)] py-4 font-display text-xl text-bone"
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:+19733130027"
            onClick={() => setOpen(false)}
            className="btn-call mt-5 w-full justify-center"
          >
            <PhoneGlyph /> (973) 313-0027
          </a>
        </div>
      )}
    </header>
  );
}

function PhoneGlyph() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 005.5 5.5l1.5-2 4 1.5v3a2 2 0 01-2 2A16.5 16.5 0 014.5 5.5a2 2 0 012-2z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}
