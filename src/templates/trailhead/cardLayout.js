/*
 * TrailHead — card layout spec (image-first method).
 *
 * The card is designed once, in a fixed 520×650 design space (4:5).
 * The frame artwork (assets/card-back.svg, card-front.svg) is drawn in
 * this space and rasterised at 3× (1560×1950). The on-screen preview
 * and the canvas download renderer both place the member photo and
 * the dynamic texts from THESE numbers, so preview ≡ download.
 *
 * Layout (FULL-BLEED — the first on the platform): a real mountain
 * sunrise photograph fills the WHOLE card, with the wordmark over
 * the sky; a deep pine panel covers the bottom (y 380–650) and
 * carries the member photo as a CIRCLE summit badge (cx 260,
 * cy 470, r 70, amber-ringed by the front layer), the name, trail
 * and member Nº centred below it, and a dashed trail route with
 * waypoint dots down the panel's left edge. Static artwork text
 * (wordmark, kicker) lives in the artwork itself. Only name, role
 * and the member Nº are dynamic — they are listed in TEXTS below.
 */

export const CARD_W = 520;
export const CARD_H = 650;
export const EXPORT_SCALE = 3;

export const SANS_FONT =
  "'Helvetica Neue', Arial, 'Liberation Sans', sans-serif";

/* Photo window (design units) — circle summit badge, centred on the
   panel; the front layer masks the square photo into the circle. */
export const PHOTO_RECT = { x: 190, y: 400, w: 140, h: 140 };

/*
 * Dynamic text geometry. `baseline` is the alphabetic baseline in
 * design units; the preview SVG layer and the canvas renderer both
 * honour it, with the same fonts and letter-spacing. These runs are
 * centred (cx).
 */
export const TEXTS = {
  name: {
    cx: 260,
    baseline: 578,
    fontSize: 26,
    fontWeight: 800,
    color: '#FFFFFF',
    letterSpacing: 0.5,
    maxWidth: 440,
  },
  role: {
    cx: 260,
    baseline: 606,
    fontSize: 12,
    fontWeight: 700,
    color: '#E8873A',
    letterSpacing: 2.5,
    maxWidth: 440,
  },
  memberId: {
    cx: 260,
    baseline: 630,
    fontSize: 11,
    fontWeight: 700,
    color: '#F2EAD8',
    letterSpacing: 2.0,
  },
};

export function memberId(name) {
  const clean = (name || 'GUEST').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  let sum = 0;
  for (let i = 0; i < clean.length; i += 1) sum += clean.charCodeAt(i) * (i + 3);
  const code = (sum % 9000) + 1000;
  return `Nº TH-${code}`;
}
