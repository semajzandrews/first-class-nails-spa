"use client";

/**
 * First Class Nails & Spa — book the color.
 *
 * SPINE (identical across every build): service -> specifics -> when -> who -> confirm
 *
 * SKIN (unique):
 *   - a SINGLE-SCREEN booking. Every one of the other eight builds steps the
 *     client through a wizard; this one puts the whole thing on one surface with
 *     no stepping at all. A returning client books in four taps without ever
 *     advancing a screen.
 *   - it wears the shop's live lacquer. LacquerStudio.tsx repaints --lac on the
 *     document root when a chip is tapped ("color is the craft" made literal),
 *     so this panel reads that same variable and is tinted by whatever shade the
 *     client picked on the page. Pick Plum Velvet upstairs and the booking turns
 *     plum.
 *
 * Their real service list carries no prices, so none are shown or invented.
 * Static export: nothing is charged.
 */

import { useEffect, useMemo, useState } from "react";



/**
 * US phone formatting + validation, shared behaviour across every build.
 * Progressively formats to (xxx) xxx-xxxx as the customer types, hard-caps at
 * 10 digits so nothing longer can be entered, and exposes a completeness check
 * the submit gate uses. Non-digits are dropped rather than rejected, so paste
 * of "973-555-0123" or "+1 973 555 0123" still lands correctly.
 */
export function formatPhone(input: string): string {
  const d = input.replace(/\D/g, "").replace(/^1(?=\d{10})/, "").slice(0, 10);
  if (d.length === 0) return "";
  if (d.length <= 3) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}
export const isPhoneComplete = (v: string) => v.replace(/\D/g, "").length === 10;

type Svc = { n: string; d: string; t: string };

const LACQUERS = [
  "House Garnet", "Bordeaux", "Coral Ember", "Mandarin", "Sap Green",
  "Cobalt Ink", "Plum Velvet", "Chrome Taupe", "Petal Nude",
];
const HEX: Record<string, string> = {
  "House Garnet": "#9c1c3e", "Bordeaux": "#5e1224", "Coral Ember": "#d8553f",
  "Mandarin": "#e08522", "Sap Green": "#2f5d3a", "Cobalt Ink": "#2a4a8c",
  "Plum Velvet": "#5b3470", "Chrome Taupe": "#8d8473", "Petal Nude": "#c98a86",
};

const OPEN_HOUR = 10, CLOSE_HOUR = 19, SLOT_MIN = 30;

function days(n = 10) {
  const out: { key: string; dow: string; day: string; month: string }[] = [];
  const d = new Date();
  for (let i = 0; i <= n; i++) {
    const x = new Date(d); x.setDate(d.getDate() + i);
    out.push({
      key: x.toISOString().slice(0, 10),
      dow: x.toLocaleDateString("en-US", { weekday: "short" }),
      day: String(x.getDate()),
      month: x.toLocaleDateString("en-US", { month: "short" }),
    });
  }
  return out;
}
function slots(key: string) {
  const out: string[] = [];
  const now = new Date();
  const today = key === now.toISOString().slice(0, 10);
  for (let h = OPEN_HOUR; h < CLOSE_HOUR; h++) {
    for (let m = 0; m < 60; m += SLOT_MIN) {
      if (today && (h < now.getHours() || (h === now.getHours() && m <= now.getMinutes()))) continue;
      const t = new Date(); t.setHours(h, m, 0, 0);
      out.push(t.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }));
    }
  }
  return out;
}
const pretty = (k: string) =>
  new Date(k + "T12:00:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

export default function BookTheColor({ services }: { services: Svc[] }) {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const [svc, setSvc] = useState("");
  const [lac, setLac] = useState("");
  const [dateKey, setDateKey] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const D = useMemo(() => days(10), []);
  const S = useMemo(() => (dateKey ? slots(dateKey) : []), [dateKey]);

  /* adopt whatever lacquer the page is currently wearing */
  useEffect(() => {
    if (!open || lac) return;
    const live = getComputedStyle(document.documentElement).getPropertyValue("--lac").trim().toLowerCase();
    const hit = LACQUERS.find((n) => HEX[n].toLowerCase() === live);
    if (hit) setLac(hit);
  }, [open, lac]);

  useEffect(() => {
    const on = () => setOpen(true);
    window.addEventListener("fcn:book", on as EventListener);
    return () => window.removeEventListener("fcn:book", on as EventListener);
  }, []);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const needsColor = /manicure|gel|acrylic|art|pedicure/i.test(svc);
  const ready = !!svc && !!dateKey && !!time && !!name.trim() && isPhoneComplete(phone);

  function reset() {
    setDone(false); setSvc(""); setLac(""); setDateKey(""); setTime(""); setName(""); setPhone("");
  }

  const groups = Array.from(new Set(services.map((s) => s.t)));

  const chip = (on: boolean) => ({
    border: `1px solid ${on ? "var(--lac)" : "var(--hair)"}`,
    background: on ? "var(--lac)" : "transparent",
    color: on ? "#fff" : "var(--ink)",
    padding: "8px 14px", fontSize: 13, borderRadius: 2, cursor: "pointer",
    transition: "all .2s ease",
  });

  return (
    <>
      <div onClick={() => setOpen(false)} aria-hidden={!open}
        style={{
          position: "fixed", inset: 0, zIndex: 150, background: "rgba(34,26,24,0.55)",
          backdropFilter: "blur(4px)", opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none", transition: "opacity .3s ease",
        }} />

      <div role="dialog" aria-modal="true" aria-label="Book your visit"
        style={{
          position: "fixed", inset: 0, zIndex: 160, display: "grid", placeItems: "center",
          padding: 16, pointerEvents: open ? "auto" : "none",
          opacity: open ? 1 : 0, transition: "opacity .3s ease",
        }}>
        <div style={{
          width: "100%", maxWidth: 720, maxHeight: "90vh", overflowY: "auto",
          background: "var(--cream)", border: "1px solid var(--hair)",
          transform: open ? "translateY(0)" : "translateY(10px)",
          transition: "transform .4s cubic-bezier(0.16,1,0.3,1)",
          boxShadow: "0 40px 100px -35px rgba(34,26,24,0.5)",
        }}>
          {/* lacquer bar — the panel wears the chosen shade */}
          <div style={{ height: 5, background: "var(--lac)", transition: "background .35s ease" }} aria-hidden />

          <div style={{ padding: "clamp(22px,3.4vw,34px)" }}>
            <header style={{ display: "flex", justifyContent: "space-between", gap: 20, alignItems: "flex-start", marginBottom: 26 }}>
              <div>
                <p style={{ fontSize: 11, letterSpacing: "0.26em", textTransform: "uppercase", color: "var(--lac)" }}>
                  {done ? "Booked" : "Book your visit"}
                </p>
                <h2 style={{ fontFamily: "var(--font-display,serif)", fontSize: "clamp(1.6rem,3.2vw,2.3rem)", marginTop: 8, lineHeight: 1.08, color: "var(--ink)" }}>
                  {done ? `See you, ${name.split(" ")[0]}.` : "Everything on one page."}
                </h2>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close"
                style={{ width: 36, height: 36, display: "grid", placeItems: "center", border: "1px solid var(--hair)", flexShrink: 0, color: "var(--ink)" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12" /></svg>
              </button>
            </header>

            {done ? (
              <div>
                <dl style={{ display: "flex", flexDirection: "column", gap: 11, maxWidth: 460 }}>
                  {[["Service", svc], ...(needsColor && lac ? [["Lacquer", lac]] : []),
                    ["Day", pretty(dateKey)], ["Time", time]].map(([k, v]) => (
                    <div key={k as string} style={{ display: "flex", justifyContent: "space-between", gap: 16, fontSize: 14.5, color: "var(--ink)" }}>
                      <dt style={{ color: "var(--ink-dim)" }}>{k}</dt>
                      <dd style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        {k === "Lacquer" && <span style={{ width: 12, height: 12, borderRadius: "50%", background: HEX[lac] }} />}
                        {v}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p style={{ marginTop: 20, fontSize: 13.5, color: "var(--ink-soft)", lineHeight: 1.65 }}>
                  We&rsquo;ll text{" "}{phone}{" "}to confirm your chair.
                </p>
                <p style={{ marginTop: 18, display: "inline-block", padding: "8px 12px", border: "1px solid var(--hair)", fontSize: 11, color: "var(--ink-dim)" }}>
                  Demo booking — nothing was charged.
                </p>
                <button onClick={reset} style={{ display: "block", marginTop: 16, fontSize: 13, color: "var(--lac)", textDecoration: "underline" }}>
                  Book another visit
                </button>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                {/* service */}
                <section>
                  <p style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--ink-dim)", marginBottom: 11 }}>1 · Service</p>
                  {groups.map((g) => (
                    <div key={g} style={{ marginBottom: 12 }}>
                      <p style={{ fontSize: 11.5, color: "var(--lac)", marginBottom: 7 }}>{g}</p>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                        {services.filter((s) => s.t === g).map((s) => (
                          <button key={s.n} onClick={() => setSvc(s.n)} style={chip(svc === s.n)}>{s.n}</button>
                        ))}
                      </div>
                    </div>
                  ))}
                </section>

                {/* lacquer — only when the service takes color */}
                {needsColor && (
                  <section>
                    <p style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--ink-dim)", marginBottom: 11 }}>
                      2 · Lacquer <span style={{ textTransform: "none", letterSpacing: 0, color: "var(--ink-dim)" }}>· optional, decide in the chair</span>
                    </p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 9 }}>
                      {LACQUERS.map((l) => (
                        <button key={l} onClick={() => setLac(l === lac ? "" : l)} title={l}
                          aria-label={l} aria-pressed={lac === l}
                          style={{
                            display: "flex", alignItems: "center", gap: 7, padding: "6px 12px 6px 7px",
                            border: `1px solid ${lac === l ? HEX[l] : "var(--hair)"}`,
                            background: lac === l ? `${HEX[l]}14` : "transparent",
                            fontSize: 12.5, color: "var(--ink)", cursor: "pointer",
                          }}>
                          <span style={{ width: 16, height: 16, borderRadius: "50%", background: HEX[l], border: "1px solid rgba(0,0,0,0.12)" }} />
                          {l}
                        </button>
                      ))}
                    </div>
                  </section>
                )}

                {/* when */}
                <section>
                  <p style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--ink-dim)", marginBottom: 11 }}>
                    {needsColor ? "3" : "2"} · When
                  </p>
                  <div style={{ display: "flex", gap: 7, overflowX: "auto", paddingBottom: 7 }}>
                    {D.map((d) => (
                      <button key={d.key} onClick={() => { setDateKey(d.key); setTime(""); }}
                        style={{ ...chip(dateKey === d.key), flexShrink: 0, width: 60, padding: "9px 0", textAlign: "center" }}>
                        <span style={{ display: "block", fontSize: 10, textTransform: "uppercase" }}>{d.dow}</span>
                        <span style={{ display: "block", fontSize: 18, lineHeight: 1.2 }}>{d.day}</span>
                        <span style={{ display: "block", fontSize: 9, textTransform: "uppercase", opacity: 0.7 }}>{d.month}</span>
                      </button>
                    ))}
                  </div>
                  {dateKey && (
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(76px,1fr))", gap: 6, marginTop: 12 }}>
                      {S.length === 0
                        ? <p style={{ fontSize: 13.5, color: "var(--ink-dim)", gridColumn: "1/-1" }}>No chairs left today — try tomorrow.</p>
                        : S.map((s) => (
                          <button key={s} onClick={() => setTime(s)} style={{ ...chip(time === s), padding: "8px 0", textAlign: "center", fontSize: 12.5 }}>{s}</button>
                        ))}
                    </div>
                  )}
                </section>

                {/* you */}
                <section>
                  <p style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--ink-dim)", marginBottom: 11 }}>
                    {needsColor ? "4" : "3"} · You
                  </p>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 12 }}>
                    <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" aria-label="Your name"
                      style={{ background: "transparent", border: "1px solid var(--hair)", padding: "11px 13px", fontSize: 15, color: "var(--ink)" }} />
                    <input value={phone} onChange={(e) => setPhone(formatPhone(e.target.value))} inputMode="tel" maxLength={14} placeholder="(973) 000-0000" aria-label="Phone"
                      style={{ background: "transparent", border: "1px solid var(--hair)", padding: "11px 13px", fontSize: 15, color: "var(--ink)" }} />
                  </div>
                </section>

                <button disabled={!ready} onClick={() => setDone(true)}
                  style={{
                    padding: "15px 26px", background: "var(--lac)", color: "#fff",
                    fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase",
                    opacity: ready ? 1 : 0.32, cursor: ready ? "pointer" : "not-allowed",
                    transition: "opacity .2s ease, background .35s ease",
                  }}>
                  {ready ? "Book my chair" : "Choose a service, a day and a time"}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
