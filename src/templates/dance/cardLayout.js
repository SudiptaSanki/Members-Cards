/*
 * Dance — card layout spec (image-first method).
 *
 * The card is designed once, in a fixed 520×650 design space (4:5).
 * The frame artwork (assets/card-back.svg, card-front.svg) is drawn in
 * this space and rasterised at 3× (1560×1950). The on-screen preview
 * and the canvas download renderer both place the member photo and
 * the dynamic texts from THESE numbers, so preview ≡ download.
 *
 * Layout: a real dance-stage photograph is a full-bleed band across
 * the TOP (y 0–210) with the wordmark over it; below it a warm cream
 * stage — the member photo sits in a rounded square at the LEFT
 * (x 36, y 290, 180×180) with a rose frame, and the name, dance
 * style and member Nº run LEFT-ALIGNED in a text block to its right.
 * Static artwork text (wordmark, meta rows) lives in the artwork
 * itself. Only name, dance style and the member Nº are dynamic —
 * they are listed in TEXTS below.
 */

export const CARD_W = 520;
export const CARD_H = 650;
export const EXPORT_SCALE = 3;

export const SANS_FONT =
  "'Helvetica Neue', Arial, 'Liberation Sans', sans-serif";

/* Photo window (design units) — the front layer masks this square's
   corners into a rounded rect (r 16) at (36, 290), 180×180. */
export const PHOTO_RECT = { x: 36, y: 290, w: 180, h: 180 };

/*
 * Dynamic text geometry. `baseline` is the alphabetic baseline in
 * design units; the preview SVG layer and the canvas renderer both
 * honour it, with the same fonts and letter-spacing.
 */
export const TEXTS = {
  name: {
    x: 236,
    baseline: 342,
    fontSize: 26,
    fontWeight: 800,
    color: '#2A0A18',
    letterSpacing: 0.5,
    maxWidth: 248,
  },
  role: {
    x: 236,
    baseline: 374,
    fontSize: 12,
    fontWeight: 700,
    color: '#E83E6B',
    letterSpacing: 2.5,
    maxWidth: 248,
  },
  memberId: {
    x: 236,
    baseline: 406,
    fontSize: 11,
    fontWeight: 700,
    color: '#9A6B0F',
    letterSpacing: 2.0,
  },
};

export function memberId(name) {
  const clean = (name || 'GUEST').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  let sum = 0;
  for (let i = 0; i < clean.length; i += 1) sum += clean.charCodeAt(i) * (i + 3);
  const code = (sum % 9000) + 1000;
  return `Nº DA-${code}`;
}
