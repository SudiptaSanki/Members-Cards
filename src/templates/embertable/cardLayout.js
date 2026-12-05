/*
 * EmberTable — card layout spec (image-first method).
 *
 * The card is designed once, in a fixed 520×650 design space (4:5).
 * The frame artwork (assets/card-back.svg, card-front.svg) is drawn in
 * this space and rasterised at 3× (1560×1950). The on-screen preview
 * and the canvas download renderer both place the member photo and
 * the dynamic texts from THESE numbers, so preview ≡ download.
 *
 * Layout: a real flames photograph is a full-bleed band across the
 * TOP (y 0–210); below it a cream menu card — wordmark, rule, then a
 * two-column block: member photo left, name + speciality right.
 * Static artwork text (wordmark, meta row) lives in the artwork
 * itself. Only name, speciality and the member Nº are dynamic.
 */

export const CARD_W = 520;
export const CARD_H = 650;
export const EXPORT_SCALE = 3;

export const SERIF_FONT = "Georgia, 'Times New Roman', serif";
export const SANS_FONT =
  "'Helvetica Neue', Arial, 'Liberation Sans', sans-serif";

/* Photo window (design units) */
export const PHOTO_RECT = { x: 36, y: 330, w: 150, h: 150 };

/*
 * Dynamic text geometry. `baseline` is the alphabetic baseline in
 * design units; the preview SVG layer and the canvas renderer both
 * honour it, with the same fonts and letter-spacing.
 */
export const TEXTS = {
  name: {
    x: 210,
    baseline: 378,
    fontSize: 30,
    fontWeight: 700,
    color: '#241B16',
    letterSpacing: 0.5,
    maxWidth: 286,
  },
  role: {
    x: 210,
    baseline: 410,
    fontSize: 12,
    fontWeight: 700,
    color: '#D9502E',
    letterSpacing: 2.2,
    maxWidth: 286,
  },
  memberId: {
    right: 496,
    baseline: 600,
    fontSize: 11,
    fontWeight: 700,
    color: '#241B16',
    letterSpacing: 1.8,
  },
};

export function memberId(name) {
  const clean = (name || 'GUEST').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  let sum = 0;
  for (let i = 0; i < clean.length; i += 1) sum += clean.charCodeAt(i) * (i + 3);
  const code = (sum % 9000) + 1000;
  return `Nº ET-${code}`;
}
