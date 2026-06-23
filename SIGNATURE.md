# First Class Nails & Spa — "The Lacquer Room"

Teardown rebuild (06-23-2026). The prior build was a dark sapphire-ink "Look
Close" loupe-drag concept (Zodiak + Satoshi, electric-blue accent). The owner
said it "isn't terrible but I just don't like it at all," so this is a complete
fresh concept, not a tweak.

## Concept / art direction
A light editorial gallery on warm oat paper. Deep garnet (oxblood) ink with a
single liquid-chrome metallic accent. Magazine masthead grammar: centered
wordmark nav, a dateline rule, a type-led statement hero, an index-ledger
service menu, and a drifting "specimen" gallery of real sets. The pitch is
"color is the craft," made literal by the signature.

## Signature moment
The live lacquer studio: a row of nine glossy lacquer chips. Tap or hover one
and the whole page repaints its live `--lac` accent in real time (buttons,
links, dateline, the hero "lacquer" word, the readout). The hero word "lacquer"
fills with the chosen color as you scroll, like dipping a nail. Degrades to a
static, fully-colored gallery with no JS and under prefers-reduced-motion
(pour set to full, no transitions).

## Recon (verified)
- Services: classic + gel manicures, acrylic/gel overlays, hand-painted nail
  art (chrome, French, freehand), deluxe + express pedicures (massage chairs),
  eyebrow threading, waxing (face/body), add-on hand/foot massage.
- Hours: Mon–Fri 9 AM–7 PM, Sat 9 AM–6:30 PM, Sun closed.
- Payments: Apple Pay, Android Pay, all major cards. Walk-ins welcome.
  No published price list (quoted in-chair) — copy reflects that honestly.
- Reviews: ~3.6 stars, 67–180 reviews across Yelp/Birdeye; praised for clean,
  friendly, good art; knocked occasionally on appointment timing / staffing.
- Community: South Orange Village is affluent (median HH income ~$196k),
  educated (Seton Hall town), and meaningfully diverse (≈61% White, 17% Black,
  ~9.5% Hispanic, 6% Asian). Imagery uses a range of skin tones rather than a
  single community, matching the real mixed clientele.

## Operator / upsell intel
- NO online booking platform (no Booksy / Square / Fresha / Vagaro found). The
  business runs on phone + walk-ins only. ONLINE BOOKING is the clearest upsell.
- Present on Groupon, Yelp, Birdeye, BBB, Nextdoor listings; no verified own
  social handle found, so none is shown (verified-socials rule).
- Secondary upsell: a deposit/booking flow (Stripe) and review-generation, given
  the timing/staffing review themes.

## Arsenal Manifest
- Primary medium: photography (real nail/manicure macro + the studio) — why
  (category + clientele): a salon must read as the WORK; close-up sets sell the
  craft and a range of skin tones serves the real mixed village clientele.
- Video considered: yes — used: no. Reason: a calm editorial gallery on paper is
  the right register here; the interactive lacquer repaint is the live moment,
  so a hero video would compete with it rather than add. Photography + the
  instrument carry it.
- Media used (each appears once; graded with one warm wash for cohesion):
  - photo — Unsplash photo-1604654894610-df63bc536371 — hero garnet specimen
    (dark-glam burgundy nails on a knit sleeve), on-palette anchor.
  - photo — Unsplash photo-1571290274554-6a2eaa771e5f — tan-skin almond set
    (tone range for the diverse clientele).
  - photo — Unsplash photo-1607779097040-26e80aa78e66 — soft mauve gel specimen.
  - photo — Unsplash photo-1522337660859-02fbefca4702 — magenta close specimen.
  - photo — Unsplash photo-1610992015732-2449b76344bc — neutral nude specimen.
  - photo — Unsplash photo-1632345031435-8727f6897d53 — manicure in progress (file).
  - photo — Unsplash photo-1519014816548-bf5fe059798b — applying polish (the bench).
  - photo — Pexels 3997385 — choosing from a color-swatch fan (the Color band).
  - photo — Pexels 887352 — magenta hand-painted nail-art specimen.
  - photo — (existing real) pedicure.jpg — deluxe pedicure finish.
  - photo — (existing real) storefront.jpg — the actual 129 S Orange Ave shop.
- Motion / technique: live CSS-custom-property accent repaint (the
  Mary-Finesse live-repaint technique, restyled here as a lacquer "pour" with a
  chrome meniscus and scroll-driven clip-path fill, not a swatch wall); plus a
  drifting drag-pausable specimen rail and Lenis smooth scroll. Reveal is a
  visible-by-default IO rise. All restyled to this brand, no library default.
- Custom icons: bespoke inline-SVG lacquer-drop glyph (favicon + footer mark +
  section delimiter) and a hand-drawn phone glyph. License: original/redrawn.
- Fontshare pairing: Tanker (condensed display) + Author (warm serif body).
  Distinct from the prior build's Zodiak + Satoshi and not reused elsewhere.
- GPU-verified: n/a (no shader/WebGL/3D; pure CSS + DOM). Verified in headless
  Chromium: 0 console errors, mobile scrollWidth 390 at 390px, repaint confirmed.
