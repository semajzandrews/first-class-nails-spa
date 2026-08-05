"use client";

import { useEffect, useRef, useState } from "react";
import { formatPhone, telHref, smsHref } from "@/app/lib/phone";

/**
 * Call OR Text.
 *
 * A nail client almost always arrives with a picture. A phone CTA that only
 * dials throws that away and asks her to describe a chrome French over the
 * phone instead — so every number on this site opens a choice, and the text
 * branch is prefilled to invite the photo.
 *
 * Skinned in this build's language rather than the reference module's: square
 * corners, a lacquer bar across the top of the panel (the same signature the
 * booking sheet wears), garnet uppercase micro-labels. The panel is tinted by
 * whatever shade LacquerStudio has painted onto --lac, so the chooser changes
 * color with the rest of the page.
 */

type Props = {
  phone: string;
  smsBody?: string;
  smsHint?: string;
  /** trigger's own classes, so each placement keeps its native treatment */
  triggerClassName?: string;
  children?: React.ReactNode;
  align?: "left" | "right" | "center";
  /** the fixed mobile button sits at the bottom of the viewport, so it opens upward */
  placement?: "down" | "up";
  ariaLabel?: string;
  className?: string;
  onPick?: () => void;
};

function PhoneGlyph({ size = 17 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 005.5 5.5l1.5-2 4 1.5v3a2 2 0 01-2 2A16.5 16.5 0 014.5 5.5a2 2 0 012-2z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MessageGlyph({ size = 17 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 5.5h16v11h-9.5L5.5 20v-3.5H4v-11z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function CallOrText({
  phone,
  smsBody,
  smsHint,
  triggerClassName,
  children,
  align = "right",
  placement = "down",
  ariaLabel,
  className,
  onPick,
}: Props) {
  const [open, setOpen] = useState(false);
  // NOT `.wrap` — that name collides with the page container and throws the
  // panel off-screen. This root is `.cot`.
  const cotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!cotRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const pretty = formatPhone(phone);

  const pick = () => {
    setOpen(false);
    onPick?.();
  };

  const rowClass =
    "grid grid-cols-[auto_1fr] items-center gap-3 px-4 py-3 text-ink transition-colors duration-200 hover:bg-[var(--lac-soft)]";

  return (
    <div className={`cot relative ${className ?? ""}`} ref={cotRef}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={ariaLabel ?? `Call or text First Class Nails and Spa at ${pretty}`}
        onClick={() => setOpen((v) => !v)}
        className={triggerClassName}
      >
        {children ?? (
          <>
            <PhoneGlyph size={15} />
            {pretty}
          </>
        )}
      </button>

      <div
        role="menu"
        className={`absolute ${
          placement === "up" ? "bottom-[calc(100%+10px)]" : "top-[calc(100%+10px)]"
        } ${
          align === "right"
            ? "right-0"
            : align === "center"
              ? "left-1/2 -translate-x-1/2"
              : "left-0"
        } z-[120] w-max min-w-[252px] max-w-[calc(100vw-32px)] overflow-hidden rounded-[3px] border border-[var(--hair)] bg-cream shadow-[0_28px_70px_-30px_rgba(34,26,24,0.55)] transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-1 opacity-0"
        }`}
      >
        {/* the lacquer bar — the same signature the booking sheet wears */}
        <div
          aria-hidden="true"
          className="h-[4px] w-full bg-[var(--lac)] transition-colors duration-300"
        />
        <a href={telHref(phone)} role="menuitem" onClick={pick} className={rowClass}>
          <PhoneGlyph />
          <span>
            <strong className="block text-[0.66rem] font-semibold uppercase tracking-[0.24em] text-garnet">
              Call the shop
            </strong>
            <span className="mt-0.5 block font-display text-[1.05rem] leading-tight text-ink">
              {pretty}
            </span>
          </span>
        </a>
        <div className="mx-4 h-px bg-[var(--hair)]" />
        <a href={smsHref(phone, smsBody)} role="menuitem" onClick={pick} className={rowClass}>
          <MessageGlyph />
          <span>
            <strong className="block text-[0.66rem] font-semibold uppercase tracking-[0.24em] text-garnet">
              Text a photo
            </strong>
            <span className="mt-0.5 block text-[0.86rem] leading-snug text-ink-soft">
              {smsHint ?? "Send the set you want, ask about today"}
            </span>
          </span>
        </a>
      </div>
    </div>
  );
}
