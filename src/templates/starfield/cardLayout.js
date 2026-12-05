/*
 * StarField — card layout spec (image-first method).
 *
 * The card is designed once, in a fixed 520×650 design space (4:5).
 * The frame artwork (assets/card-back.svg, card-front.svg) is drawn in
 * this space and rasterised at 3× (1560×1950). The on-screen preview
 * and the canvas download renderer both place the member photo and
 * the dynamic texts from THESE numbers, so preview ≡ download.
 *
 * Layout: a real Milky Way photograph is a full-bleed band across
 * the TOP (y 0–240) with the wordmark over it; below it a midnight
 * star chart — the member photo sits in a circular telescope-lens
 * window (the front layer masks the square photo into the circle),
 * name, focus and member Nº centred beneath, constellation marks
 * flanking the lens. Static artwork text (wordmark, meta row) lives
 * in the artwork itself. Only name, focus and the member Nº are
 * dynamic — they are listed in TEXTS below.
 */

export const CARD_W = 520;
export const CARD_H = 650;
export const EXPORT_SCALE = 3;

export const SANS_FONT =
  "'Helvetica Neue', Arial, 'Liberation Sans', sans-serif";

/* Photo window (design units) — the front layer masks this square
   into a circle centred at (260, 390), radius 95. */
export const PHOTO_RECT = { x: 165, y: 295, w: 190, h: 190 };

/*
 * Dynamic text geometry. `baseline` is the alphabetic baseline in
 * design units; the preview SVG layer and the canvas renderer both
 * honour it, with the same fonts and letter-spacing.
 */
export const TEXTS = {
  name: {
    cx: 260,
    baseline: 545,
    fontSize: 30,
    fontWeight: 700,
    color: '#EDEFF7',
    letterSpacing: 1.0,
    maxWidth: 472,
  },
  role: {
    cx: 260,
    baseline: 575,
    fontSize: 12,
    fontWeight: 700,
    color: '#E8B84B',
    letterSpacing: 3.0,
    maxWidth: 472,
  },
  memberId: {
    cx: 260,
    baseline: 610,
    fontSize: 11,
    fontWeight: 700,
    color: '#E8B84B',
    letterSpacing: 2.0,
  },
};

export function memberId(name) {
  const clean = (name || 'GUEST').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  let sum = 0;
  for (let i = 0; i < clean.length; i += 1) sum += clean.charCodeAt(i) * (i + 3);
  const code = (sum % 9000) + 1000;
  return `Nº SF-${code}`;
}
