"use client";

import { useEffect, useState } from "react";
import CallOrText from "./CallOrText";
import { site } from "@/app/lib/site";

const LINKS = [
  { href: "#studio", label: "The Studio" },
  { href: "#color", label: "Color" },
  { href: "#work", label: "The Work" },
  { href: "#menu", label: "Services" },
  { href: "#visit", label: "Visit" },
];

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          solid || open
            ? "bg-[rgba(244,239,230,0.92)] backdrop-blur-sm border-b border-[var(--hair)]"
            : "border-b border-transparent"
        }`}
      >
        {/* editorial masthead: rule · centered wordmark · rule */}
        <nav className="mx-auto flex w-full max-w-[1180px] items-center gap-4 px-4 py-3 sm:px-7 md:py-4">
          {/* left: a couple of anchors (desktop) */}
          <div className="hidden flex-1 items-center gap-7 md:flex">
            {LINKS.slice(0, 2).map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[0.82rem] tracking-wide text-ink-soft transition-colors hover:text-garnet"
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* centered wordmark */}
          <a
            href="#top"
            aria-label="First Class Nails and Spa, home"
            className="flex shrink-0 flex-col items-center leading-none"
          >
            <span className="font-display text-[1.5rem] tracking-tight text-ink sm:text-[1.7rem]">
              First Class
            </span>
            <span className="mt-0.5 text-[0.56rem] font-semibold uppercase tracking-[0.42em] text-garnet">
              Nails &amp; Spa
            </span>
          </a>

          {/* right: anchors + call (desktop) */}
          <div className="hidden flex-1 items-center justify-end gap-7 md:flex">
            {LINKS.slice(2).map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[0.82rem] tracking-wide text-ink-soft transition-colors hover:text-garnet"
              >
                {l.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("fcn:book"))}
              className="btn-fill text-[0.82rem]"
            >
              Book your visit
            </button>
          </div>

          {/* mobile: flex spacer + hamburger so wordmark stays visually centered */}
          <div className="flex flex-1 items-center justify-end md:hidden">
            <button
              onClick={() => setOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center rounded-[3px] border border-[var(--hair)] text-ink"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              <span className="relative block h-3 w-5">
                <span className={`absolute left-0 h-[1.5px] w-5 bg-current transition-transform duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 top-1.5 h-[1.5px] w-5 bg-current transition-opacity duration-200 ${open ? "opacity-0" : "opacity-100"}`} />
                <span className={`absolute left-0 h-[1.5px] w-5 bg-current transition-transform duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </nav>

        {open && (
          <div className="border-t border-[var(--hair)] bg-[rgba(244,239,230,0.98)] px-5 pb-7 pt-2 md:hidden">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block border-b border-[var(--hair-soft)] py-4 font-display text-2xl text-ink"
              >
                {l.label}
              </a>
            ))}
            <CallOrText
              phone={site.phone}
              smsBody={site.smsBody}
              align="center"
              className="mt-6 block"
              onPick={() => setOpen(false)}
              triggerClassName="btn-fill w-full justify-center"
            >
              Call or text · {site.phone}
            </CallOrText>
          </div>
        )}
      </header>

      {/* fixed mobile money button: thumb-sized circle, opens call-or-text, never overflows */}
      <CallOrText
        phone={site.phone}
        smsBody={site.smsBody}
        placement="up"
        className="fixed bottom-5 right-5 z-40 md:hidden"
        triggerClassName="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--lac)] text-cream shadow-lg shadow-[var(--lac-soft)] transition-transform hover:scale-105"
      >
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 005.5 5.5l1.5-2 4 1.5v3a2 2 0 01-2 2A16.5 16.5 0 014.5 5.5a2 2 0 012-2z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
      </CallOrText>

    </>
  );
}
