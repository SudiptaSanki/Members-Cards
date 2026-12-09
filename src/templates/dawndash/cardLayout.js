/*
 * DawnDash — card layout spec (image-first method).
 *
 * The card is designed once, in a fixed 520×650 design space (4:5).
 * The frame artwork (assets/card-back.svg, card-front.svg) is drawn in
 * this space and rasterised at 3× (1560×1950). The on-screen preview
 * and the canvas download renderer both place the member photo and
 * the dynamic texts from THESE numbers, so preview ≡ download.
 *
 * Layout (HORIZONTAL — unlike every centred template so far): a real
 * sunrise-runner photograph is a full-bleed band across the TOP
 * (y 0–210) with the wordmark over it; below it a dawn-indigo body —
 * the member photo sits in a SQUARE window on the LEFT (x 40, y 250,
 * 190×190, coral-framed by the front layer) and the name, distance
 * and member Nº run LEFT-ALIGNED to its right. A coral sunrise arc
 * with track-lane stripes fills the lower body. Static artwork text
 * (wordmark, kicker, motto) lives in the artwork itself. Only name,
 * role and the member Nº are dynamic — they are listed in TEXTS below.
 */

export const CARD_W = 520;
export const CARD_H = 650;
export const EXPORT_SCALE = 3;

export const SANS_FONT =
  "'Helvetica Neue', Arial, 'Liberation Sans', sans-serif";

/* Photo window (design units) — square on the left, coral frame
   drawn by the front layer. */
export const PHOTO_RECT = { x: 40, y: 250, w: 190, h: 190 };

/*
 * Dynamic text geometry. `baseline` is the alphabetic baseline in
 * design units; the preview SVG layer and the canvas renderer both
 * honour it, with the same fonts and letter-spacing. These runs are
 * left-aligned (x) instead of centred (cx).
 */
export const TEXTS = {
  name: {
    x: 250,
    baseline: 312,
    fontSize: 30,
    fontStyle: 'italic',
    fontWeight: 800,
    color: '#FFFFFF',
    letterSpacing: 0.5,
    maxWidth: 235,
  },
  role: {
    x: 250,
    baseline: 348,
    fontSize: 12,
    fontWeight: 700,
    color: '#FF8A6B',
    letterSpacing: 2.5,
    maxWidth: 235,
  },
  memberId: {
    x: 250,
    baseline: 380,
    fontSize: 11,
    fontWeight: 700,
    color: '#F6E8D8',
    letterSpacing: 2.0,
  },
};

export function memberId(name) {
  const clean = (name || 'GUEST').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  let sum = 0;
  for (let i = 0; i < clean.length; i += 1) sum += clean.charCodeAt(i) * (i + 3);
  const code = (sum % 9000) + 1000;
  return `Nº DD-${code}`;
}
