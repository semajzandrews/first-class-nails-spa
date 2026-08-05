"use client";

import Nav from "./components/Nav";
import SmoothScroll from "./components/SmoothScroll";
import Reveal from "./components/Reveal";
import LacquerStudio from "./components/LacquerStudio";
import SpecimenRail from "./components/SpecimenRail";
import BookTheColor from "./components/BookTheColor";
import CallOrText from "./components/CallOrText";
import { site } from "@/app/lib/site";

const SERVICES = [
  { n: "Classic Manicure", d: "Shape, cuticle work, and a flawless single coat that lasts.", t: "Hands" },
  { n: "Gel Manicure", d: "Cured color with a high-gloss finish that holds its shine for weeks.", t: "Hands" },
  { n: "Acrylic & Gel Overlays", d: "Built, shaped, and sculpted for length and strength.", t: "Hands" },
  { n: "Hand-Painted Nail Art", d: "Freehand line work, chrome, French, and accents done by hand.", t: "Hands" },
  { n: "Deluxe Pedicure", d: "The full ritual in a high-end massage chair, heel to polish.", t: "Feet" },
  { n: "Express Pedicure", d: "A clean, quick reset when you are short on time.", t: "Feet" },
  { n: "Eyebrow Threading", d: "Precise, clean shaping with nothing but thread.", t: "Brows & Skin" },
  { n: "Waxing", d: "Face and body hair removal, gentle and exact.", t: "Brows & Skin" },
  { n: "Add-On Massage", d: "A short hand or foot massage built into your visit.", t: "Brows & Skin" },
];

const PRINCIPLES = [
  {
    k: "i",
    t: "The unglamorous parts, done well",
    d: "The shaping, the cuticle, the even coat. Get those right and the beautiful part lasts.",
  },
  {
    k: "ii",
    t: "A color for every hand",
    d: "Deep garnet, soft nude, a hand-painted accent. We carry the shade and we mix the look.",
  },
  {
    k: "iii",
    t: "A chair that fits the village",
    d: "Walk-ins welcome, deluxe pedicure thrones, and a welcome that has held this block since 2011.",
  },
];

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Reveal />
      <Nav />

      <main id="top">
        {/* ===================== HERO · masthead + lacquer studio ===================== */}
        <section className="grain relative overflow-hidden bg-cream px-4 pb-16 pt-24 sm:px-7 md:pb-24 md:pt-32">
          <div className="mx-auto w-full max-w-[1180px]">
            {/* dateline rule */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-[var(--hair)] pb-4 text-[0.72rem] uppercase tracking-[0.28em] text-ink-dim">
              <span>South Orange Village, NJ</span>
              <span className="hidden h-1 w-1 rounded-full bg-[var(--lac)] sm:inline-block" />
              <span>Established 2011</span>
              <span className="ml-auto text-garnet">A nail studio</span>
            </div>

            <div className="grid grid-cols-1 gap-y-12 pt-10 md:grid-cols-12 md:gap-x-10 md:pt-14">
              {/* left: statement type + the lacquer instrument */}
              <div className="md:col-span-7">
                <h1 className="font-display text-[clamp(2.6rem,7.4vw,5.4rem)] leading-[0.92] tracking-[-0.015em] text-ink">
                  Color is the
                  <br />
                  craft. The set
                  <br />
                  is the proof.
                </h1>
                <p className="reveal mt-7 max-w-md text-[1.08rem] leading-relaxed text-ink-soft">
                  First Class Nails &amp; Spa has shaped South Orange&rsquo;s hands
                  for fourteen years. Hand-painted manicures, deluxe pedicures, and a
                  shade for every mood, on the 100 block of South Orange Avenue.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button type="button" onClick={() => window.dispatchEvent(new CustomEvent("fcn:book"))} className="btn-fill">
                    Book your visit
                  </button>
                  <a href="#work" className="btn-line">
                    See the work
                  </a>
                </div>

                {/* the signature instrument */}
                <div id="color-top" className="mt-14">
                  <LacquerStudio />
                </div>
              </div>

              {/* right: a single garnet specimen plate */}
              <div className="md:col-span-5">
                <figure className="reveal plate aspect-[4/5] rounded-[3px] md:sticky md:top-28">
                  <img
                    src="/img/hero-garnet.jpg"
                    alt="A hand with deep garnet manicured nails resting on a dark sleeve"
                    fetchPriority="high"
                  />
                  <figcaption className="absolute bottom-0 left-0 right-0 flex items-baseline justify-between gap-3 bg-gradient-to-t from-black/55 to-transparent p-4">
                    <span className="font-display text-[0.95rem] italic text-cream">
                      House Garnet
                    </span>
                    <span className="text-[0.72rem] uppercase tracking-[0.22em] text-cream/80">
                      Specimen 00
                    </span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== THE STUDIO ===================== */}
        <section id="studio" className="relative bg-oat px-4 py-20 sm:px-7 md:py-28">
          <div className="mx-auto w-full max-w-[1180px]">
            <div className="grid grid-cols-1 gap-y-10 md:grid-cols-12 md:gap-x-10">
              <div className="reveal md:col-span-5">
                <span className="spec-no">The Studio</span>
                <h2 className="mt-5 font-display text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.0] tracking-[-0.01em] text-ink">
                  Fourteen years of small, perfect things.
                </h2>
              </div>
              <div className="reveal md:col-span-7" data-delay="120">
                <p className="text-[1.1rem] leading-relaxed text-ink-soft">
                  A nail is a tiny canvas. We treat it like one. Since 2011 the same
                  studio on South Orange Avenue has done the quiet work well so the
                  bright work lasts. Manicures and pedicures, gel and acrylic,
                  threading and waxing, a short massage to finish.
                </p>
                <p className="mt-5 text-[1.1rem] leading-relaxed text-ink-soft">
                  Walk-ins are always welcome. For a specific time, call ahead. Good
                  work is worth a short wait.
                </p>

                <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-[4px] border border-[var(--hair)] bg-[var(--hair)] sm:grid-cols-3">
                  {PRINCIPLES.map((p) => (
                    <div key={p.k} className="bg-oat-2 p-6">
                      <span className="font-display text-[1.6rem] lowercase text-garnet">
                        {p.k}
                      </span>
                      <h3 className="mt-3 font-display text-[1.18rem] leading-tight text-ink">
                        {p.t}
                      </h3>
                      <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-dim">
                        {p.d}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== COLOR · the craft band ===================== */}
        <section id="color" className="relative overflow-hidden bg-oat-3 px-4 py-20 sm:px-7 md:py-28">
          <div className="mx-auto w-full max-w-[1180px]">
            <div className="grid grid-cols-1 gap-y-10 md:grid-cols-12 md:gap-x-10 md:items-center">
              <figure className="reveal plate order-2 aspect-[5/4] rounded-[3px] md:order-1 md:col-span-6">
                <img
                  src="/img/swatch-fan.jpg"
                  alt="A hand choosing from a fan of color swatches at the nail studio"
                />
              </figure>
              <div className="reveal order-1 md:order-2 md:col-span-6" data-delay="100">
                <span className="spec-no">Color</span>
                <h2 className="mt-5 font-display text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.0] tracking-[-0.01em] text-ink">
                  We carry the shade.
                  <br />
                  We mix the look.
                </h2>
                <p className="mt-6 max-w-md text-[1.06rem] leading-relaxed text-ink-soft">
                  Scroll back up and tap a lacquer to repaint the page. It is the
                  same conversation we have in the chair: the right color changes
                  everything, so we will hold a few against your hand until one is
                  obviously yours.
                </p>
                <a href="#color-top" className="btn-line mt-7">
                  Try the lacquers
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== THE WORK · specimen rail ===================== */}
        <section id="work" className="relative bg-oat py-20 md:py-28">
          <div className="mx-auto mb-9 flex w-full max-w-[1180px] flex-wrap items-end justify-between gap-4 px-4 sm:px-7 md:mb-12">
            <div className="reveal">
              <span className="spec-no">The Work</span>
              <h2 className="mt-5 font-display text-[clamp(2rem,4.6vw,3.6rem)] leading-[0.98] tracking-[-0.01em] text-ink">
                A gallery, not a price list.
              </h2>
            </div>
            <p className="reveal hidden max-w-[16rem] text-right text-[0.92rem] leading-relaxed text-ink-dim md:block">
              Real sets, real visits. Drag the rail, or let it drift.
            </p>
          </div>
          <div className="reveal">
            <SpecimenRail />
          </div>
        </section>

        {/* ===================== CRAFT strip · the work being done ===================== */}
        <section className="relative bg-ink px-4 py-16 text-cream sm:px-7 md:py-24">
          <div className="mx-auto grid w-full max-w-[1180px] grid-cols-1 gap-y-6 md:grid-cols-12 md:gap-x-6 md:items-center">
            <div className="reveal md:col-span-7">
              <div className="plate aspect-[16/11] rounded-[3px]" style={{ background: "#1a1412" }}>
                <img
                  src="/img/craft-paint.jpg"
                  alt="A technician applying polish during a manicure at First Class Nails and Spa"
                />
              </div>
            </div>
            <div className="reveal md:col-span-5" data-delay="120">
              <span className="spec-no" style={{ color: "var(--lac)" }}>
                The Bench
              </span>
              <h2 className="mt-5 font-display text-[clamp(1.9rem,4.2vw,3rem)] leading-[1.02] text-cream">
                One set of hands, one standard.
              </h2>
              <p className="mt-5 text-[1.04rem] leading-relaxed text-cream/75">
                Shaping, color, and the final pass are done with care, not rushed
                through a line. The detail is the work, and the work is what you
                walk out wearing.
              </p>
            </div>
          </div>
        </section>

        {/* ===================== SERVICES · index ledger ===================== */}
        <section id="menu" className="relative bg-cream px-4 py-20 sm:px-7 md:py-28">
          <div className="mx-auto w-full max-w-[1180px]">
            <div className="reveal mb-12 max-w-2xl">
              <span className="spec-no">The Menu</span>
              <h2 className="mt-5 font-display text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.0] tracking-[-0.01em] text-ink">
                Everything for the hands, feet, and brows.
              </h2>
            </div>

            <ol className="reveal border-t border-[var(--hair)]">
              {SERVICES.map((s, i) => (
                <li
                  key={s.n}
                  className="grid grid-cols-1 items-baseline gap-x-6 gap-y-1 border-b border-[var(--hair)] py-5 sm:grid-cols-[auto_1fr_auto]"
                >
                  <span className="font-display text-[1.05rem] text-garnet sm:w-12">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-[1.4rem] leading-tight text-ink">
                    {s.n}
                  </span>
                  <span className="text-[0.95rem] text-ink-soft sm:max-w-sm sm:text-right">
                    {s.d}
                  </span>
                </li>
              ))}
            </ol>

            <p className="reveal mt-8 text-[0.94rem] text-ink-dim">
              Apple Pay, Android Pay, and all major cards accepted. Pricing is quoted
              in the chair so it always matches the work in front of you.
            </p>
          </div>
        </section>

        {/* ===================== VISIT ===================== */}
        <section id="visit" className="relative bg-oat-2 px-4 py-20 sm:px-7 md:py-28">
          <div className="mx-auto grid w-full max-w-[1180px] grid-cols-1 gap-y-10 md:grid-cols-12 md:gap-x-10">
            <div className="reveal md:col-span-5">
              <span className="spec-no">Visit</span>
              <h2 className="mt-5 font-display text-[clamp(2rem,4.6vw,3.2rem)] leading-[1.02] tracking-[-0.01em] text-ink">
                On the 100 block of South Orange Ave.
              </h2>

              <figure className="plate mt-8 aspect-[3/2] rounded-[3px]">
                <img
                  src="/img/storefront.jpg"
                  alt="The First Class Nails and Spa storefront at 129 South Orange Avenue"
                  loading="lazy"
                />
              </figure>

              <dl className="mt-8 space-y-4 text-[1rem]">
                <Row label="Address">
                  129 S Orange Ave
                  <br />
                  South Orange, NJ 07079
                </Row>
                <Row label="Hours">
                  Mon to Fri, 9 AM to 7 PM
                  <br />
                  Sat 9 AM to 6:30 PM
                  <br />
                  Sun closed
                </Row>
                <Row label="Phone">
                  <a
                    href={site.phoneHref}
                    className="text-garnet underline-offset-4 hover:underline"
                  >
                    {site.phone}
                  </a>
                  <span className="text-ink-dim"> · </span>
                  <a
                    href={site.smsHref}
                    className="text-garnet underline-offset-4 hover:underline"
                  >
                    text us a photo
                  </a>
                </Row>
              </dl>
              <button type="button" onClick={() => window.dispatchEvent(new CustomEvent("fcn:book"))} className="btn-fill mt-8">
                Book your visit
              </button>
            </div>

            <div className="reveal md:col-span-7" data-delay="120">
              <div className="map-host h-full min-h-[360px] overflow-hidden rounded-[3px] border border-[var(--hair)]">
                <iframe
                  title="Map to First Class Nails and Spa, 129 South Orange Ave, South Orange NJ"
                  src="https://www.google.com/maps?q=129+S+Orange+Ave,+South+Orange,+NJ+07079&z=15&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[360px] w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ===================== FOOTER ===================== */}
        <footer className="relative overflow-hidden bg-ink px-4 pb-10 pt-16 text-cream sm:px-7">
          <div className="mx-auto w-full max-w-[1180px]">
            <div className="flex flex-col items-start gap-2 border-b border-white/12 pb-10">
              <span className="font-display text-[clamp(2.6rem,9vw,6rem)] leading-[0.9] tracking-tight text-cream">
                First Class
              </span>
              <span className="text-[0.72rem] uppercase tracking-[0.4em] text-[var(--lac)]">
                Nails &amp; Spa · Since 2011
              </span>
            </div>

            <div className="grid grid-cols-1 gap-y-8 pt-9 sm:grid-cols-3 sm:gap-x-8">
              <div>
                <h3 className="text-[0.7rem] uppercase tracking-[0.24em] text-cream/50">
                  Find us
                </h3>
                <p className="mt-3 text-[0.96rem] leading-relaxed text-cream/85">
                  129 S Orange Ave
                  <br />
                  South Orange, NJ 07079
                </p>
              </div>
              <div>
                <h3 className="text-[0.7rem] uppercase tracking-[0.24em] text-cream/50">
                  Hours
                </h3>
                <p className="mt-3 text-[0.96rem] leading-relaxed text-cream/85">
                  Mon to Fri, 9 AM to 7 PM
                  <br />
                  Sat 9 AM to 6:30 PM
                  <br />
                  Sun closed
                </p>
              </div>
              <div>
                <h3 className="text-[0.7rem] uppercase tracking-[0.24em] text-cream/50">
                  Book
                </h3>
                <a
                  href={site.phoneHref}
                  className="mt-3 inline-block font-display text-[1.5rem] text-cream hover:text-[var(--lac)]"
                >
                  {site.phone}
                </a>
                <p className="mt-1 text-[0.86rem] text-cream/55">
                  Walk-ins welcome ·{" "}
                  <a href={site.smsHref} className="underline underline-offset-4 hover:text-[var(--lac)]">
                    text us a photo of the set
                  </a>
                </p>
              </div>
            </div>

            <div className="mt-12 flex flex-col items-start justify-between gap-3 text-[0.78rem] text-cream/55 sm:flex-row sm:items-center">
              <span>
                &copy; {new Date().getFullYear()} First Class Nails &amp; Spa
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="drop" aria-hidden="true" />
                built{" "}
                <a
                  href="https://bysemaj.com"
                  className="text-cream/80 underline-offset-4 hover:text-[var(--lac)] hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  bysemaj.com
                </a>
              </span>
            </div>
          </div>
        </footer>
      </main>
      <BookTheColor services={SERVICES} />
    </>
  );
}

function Row({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-5">
      <dt className="w-20 shrink-0 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ink-dim">
        {label}
      </dt>
      <dd className="leading-relaxed text-ink-soft">{children}</dd>
    </div>
  );
}
