/*
 * ReelHouse — card layout spec (image-first method).
 *
 * The card is designed once, in a fixed 520×650 design space (4:5).
 * The frame artwork (assets/card-back.svg, card-front.svg) is drawn in
 * this space and rasterised at 3× (1560×1950). The on-screen preview
 * and the canvas download renderer both place the member photo and
 * the dynamic texts from THESE numbers, so preview ≡ download.
 *
 * Layout: a real cinema photograph is a full-bleed band across
 * the TOP (y 0–200) with the marquee wordmark over it; below it a
 * warm near-black body — the member photo sits in a film-strip
 * frame at the LEFT (x 36, y 290, 190×190) and the name, genre and
 * member Nº run LEFT-ALIGNED in a text block to its right, under a
 * static "NOW SHOWING" kicker. A ticket stub closes the card at the
 * bottom (y 560–626). Static artwork text (wordmark, kicker, quote,
 * ticket) lives in the artwork itself. Only name, genre and the
 * member Nº are dynamic — they are listed in TEXTS below.
 */

export const CARD_W = 520;
export const CARD_H = 650;
export const EXPORT_SCALE = 3;

export const SANS_FONT =
  "'Helvetica Neue', Arial, 'Liberation Sans', sans-serif";

/* Photo window (design units) — the front layer masks this square's
   corners into a rounded rect (r 8) at (36, 290), 190×190, and
   frames it like a strip of film. */
export const PHOTO_RECT = { x: 36, y: 290, w: 190, h: 190 };

/*
 * Dynamic text geometry. `baseline` is the alphabetic baseline in
 * design units; the preview SVG layer and the canvas renderer both
 * honour it, with the same fonts and letter-spacing.
 */
export const TEXTS = {
  name: {
    x: 246,
    baseline: 350,
    fontSize: 24,
    fontWeight: 800,
    color: '#FFF6E8',
    letterSpacing: 0.5,
    maxWidth: 238,
  },
  role: {
    x: 246,
    baseline: 382,
    fontSize: 12,
    fontWeight: 700,
    color: '#F5A623',
    letterSpacing: 2.5,
    maxWidth: 238,
  },
  memberId: {
    x: 246,
    baseline: 414,
    fontSize: 11,
    fontWeight: 700,
    color: '#E8C9A0',
    letterSpacing: 2.0,
  },
};

export function memberId(name) {
  const clean = (name || 'GUEST').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  let sum = 0;
  for (let i = 0; i < clean.length; i += 1) sum += clean.charCodeAt(i) * (i + 3);
  const code = (sum % 9000) + 1000;
  return `Nº RH-${code}`;
}
