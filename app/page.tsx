import Nav from "./components/Nav";
import SmoothScroll from "./components/SmoothScroll";
import Reveal from "./components/Reveal";
import Loupe from "./components/Loupe";
import Work from "./components/Work";

const PRINCIPLES = [
  {
    k: "01",
    t: "One set of hands, one standard",
    d: "Shaping, cuticle work, colour, and the final pass are done with care, not rushed through a line.",
  },
  {
    k: "02",
    t: "The detail is the work",
    d: "Hand-painted line work, a chrome French, a heart tucked into a tip. The small things are the whole point.",
  },
  {
    k: "03",
    t: "A chair that fits everyone",
    d: "Deluxe pedicure thrones, a kids' chair, and a welcome that has held this block since 2011.",
  },
];

const SERVICES = [
  { n: "Manicures", d: "Classic, gel, and full acrylic or gel overlays" },
  { n: "Deluxe Pedicures", d: "High-end massage chairs, the full ritual" },
  { n: "Hand-Painted Nail Art", d: "Freehand line work, chrome, French, accents" },
  { n: "Threading", d: "Brows and face, clean and precise" },
  { n: "Waxing", d: "Face and body hair removal" },
  { n: "Massage", d: "A short reset built into your visit" },
];

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Reveal />
      <Nav />
      <main id="top">
        {/* ===== HERO · the loupe ===== */}
        <section className="loupe-host relative h-[100svh] min-h-[620px] w-full overflow-hidden bg-night">
          <Loupe />
          <div className="pointer-events-none absolute inset-0 z-10 flex flex-col">
            <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-end px-5 pb-24 md:px-8 md:pb-28">
              <span className="kicker mb-5">South Orange Village · Since 2011</span>
              <h1 className="font-display text-[clamp(2.7rem,9vw,6.2rem)] font-normal leading-[0.98] tracking-[-0.02em] text-bone">
                Look close.
                <br />
                The detail is
                <br />
                <span className="italic text-lapis-lum">the whole point.</span>
              </h1>
              <p className="mt-6 max-w-md text-[1.02rem] leading-relaxed text-bone-soft/90">
                First Class Nails &amp; Spa has shaped South Orange&rsquo;s hands
                for fourteen years. Drag the loupe across the work and see how
                close we get.
              </p>
              <div className="pointer-events-auto mt-8 flex flex-wrap items-center gap-3">
                <a href="tel:+19733130027" className="btn-call">
                  Call to book
                </a>
                <a href="#work" className="btn-ghost">
                  See the work
                </a>
              </div>
            </div>
          </div>
          <div className="pointer-events-none absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-[0.66rem] font-semibold uppercase tracking-[0.32em] text-bone-dim">
            Drag to look closer
          </div>
        </section>

        {/* ===== THE STANDARD ===== */}
        <section id="standard" className="relative bg-night px-5 py-24 md:px-8 md:py-32">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-12 md:grid-cols-[1fr_1.1fr] md:gap-20">
              <div className="reveal">
                <span className="kicker mb-6">The Standard</span>
                <h2 className="font-display text-[clamp(2rem,4.5vw,3.2rem)] leading-[1.05] tracking-[-0.01em] text-bone">
                  Fourteen years of small, perfect things.
                </h2>
              </div>
              <div className="reveal" data-delay="120">
                <p className="text-[1.08rem] leading-relaxed text-bone-soft/90">
                  A nail is a tiny canvas. We treat it like one. Since 2011 the
                  same studio on South Orange Avenue has done the unglamorous
                  parts well, the shaping, the cuticle, the even coat, so the
                  beautiful part lasts. Manicures and pedicures, threading and
                  waxing, a quick massage to finish.
                </p>
                <p className="mt-5 text-[1.08rem] leading-relaxed text-bone-soft/90">
                  Walk-ins are always welcome. For a specific time, call ahead,
                  good work is worth a short wait.
                </p>
                <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-[4px] border border-[var(--hair)] sm:grid-cols-3">
                  {PRINCIPLES.map((p) => (
                    <div key={p.k} className="bg-night-2 p-6">
                      <span className="font-display text-2xl text-lapis-lum">
                        {p.k}
                      </span>
                      <h3 className="mt-3 font-display text-lg leading-tight text-bone">
                        {p.t}
                      </h3>
                      <p className="mt-2 text-[0.86rem] leading-relaxed text-bone-dim">
                        {p.d}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== THE WORK ===== */}
        <section id="work" className="relative bg-night-3 py-24 md:py-32">
          <div className="mx-auto mb-10 flex max-w-6xl items-end justify-between px-5 md:mb-14 md:px-8">
            <div className="reveal">
              <span className="kicker mb-5">The Work</span>
              <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.02] tracking-[-0.01em] text-bone">
                A gallery, not a price list.
              </h2>
            </div>
            <p className="reveal hidden max-w-xs text-right text-[0.92rem] leading-relaxed text-bone-dim md:block">
              Real sets from real visits. Swipe through, or let it drift.
            </p>
          </div>
          <div className="reveal px-5 md:px-8">
            <Work />
          </div>
        </section>

        {/* ===== SERVICES · bone panel ===== */}
        <section id="services" className="relative bg-bone px-5 py-24 text-ink md:px-8 md:py-32">
          <div className="mx-auto max-w-6xl">
            <div className="reveal mb-12 max-w-2xl">
              <span className="kicker mb-5" style={{ color: "var(--lapis)" }}>
                <span>Services</span>
              </span>
              <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.03] tracking-[-0.01em]">
                Everything for the hands, feet, and brows.
              </h2>
            </div>
            <ul className="reveal divide-y divide-black/10 border-y border-black/10">
              {SERVICES.map((s) => (
                <li
                  key={s.n}
                  className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
                >
                  <span className="font-display text-[1.35rem] leading-tight">
                    {s.n}
                  </span>
                  <span className="text-[0.95rem] text-ink/70 sm:max-w-sm sm:text-right">
                    {s.d}
                  </span>
                </li>
              ))}
            </ul>
            <p className="reveal mt-8 text-[0.92rem] text-ink/60">
              Apple Pay, Android Pay, and all major cards accepted. Pricing is
              quoted in the chair so it always matches the work in front of you.
            </p>
          </div>
        </section>

        {/* ===== VISIT ===== */}
        <section id="visit" className="relative bg-night px-5 py-24 md:px-8 md:py-32">
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:gap-16">
            <div className="reveal">
              <span className="kicker mb-5">Visit</span>
              <h2 className="font-display text-[clamp(2rem,4.5vw,3.2rem)] leading-[1.04] tracking-[-0.01em] text-bone">
                On the 100 block of
                <br />
                South Orange Ave.
              </h2>
              <div className="mt-8 overflow-hidden rounded-[4px] border border-[var(--hair)]">
                <img
                  src="/work/storefront.jpg"
                  alt="The deep-blue First Class Nails and Spa storefront sign at 129 South Orange Avenue"
                  loading="lazy"
                  className="h-56 w-full object-cover object-center"
                />
              </div>
              <dl className="mt-8 space-y-4 text-[0.98rem]">
                <Row label="Address">
                  129 S Orange Ave
                  <br />
                  South Orange, NJ 07079
                </Row>
                <Row label="Hours">
                  Mon to Fri, 9am to 7pm
                  <br />
                  Sat 9am to 6pm · Sun closed
                </Row>
                <Row label="Phone">
                  <a
                    href="tel:+19733130027"
                    className="text-lapis-lum underline-offset-4 hover:underline"
                  >
                    (973) 313-0027
                  </a>
                </Row>
              </dl>
              <a href="tel:+19733130027" className="btn-call mt-8">
                Call to book your visit
              </a>
            </div>
            <div className="reveal overflow-hidden rounded-[4px] border border-[var(--hair)]" data-delay="120">
              <iframe
                title="Map to First Class Nails and Spa, 129 South Orange Ave"
                src="https://www.google.com/maps?q=129+S+Orange+Ave,+South+Orange,+NJ+07079&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="map-grade h-full min-h-[380px] w-full border-0"
              />
            </div>
          </div>
        </section>

        {/* ===== FOOTER ===== */}
        <footer className="border-t border-[var(--hair)] bg-night-3 px-5 py-12 md:px-8">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <span className="font-display text-xl text-bone">
                First Class Nails &amp; Spa
              </span>
              <p className="mt-1 text-[0.82rem] text-bone-dim">
                Nail artistry in South Orange Village since 2011.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 text-[0.82rem] text-bone-dim">
              <a href="#work" className="inline-flex min-h-[44px] items-center hover:text-bone">The Work</a>
              <a href="#services" className="inline-flex min-h-[44px] items-center hover:text-bone">Services</a>
              <a href="#visit" className="inline-flex min-h-[44px] items-center hover:text-bone">Visit</a>
              <a href="tel:+19733130027" className="inline-flex min-h-[44px] items-center hover:text-bone">
                (973) 313-0027
              </a>
            </div>
          </div>
        </footer>
      </main>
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
    <div className="flex gap-6">
      <dt className="w-20 shrink-0 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-bone-dim">
        {label}
      </dt>
      <dd className="leading-relaxed text-bone-soft">{children}</dd>
    </div>
  );
}
