/*
 * ChapterOne — card layout spec (image-first method).
 *
 * The card is designed once, in a fixed 520×650 design space (4:5).
 * The frame artwork (assets/card-back.svg, card-front.svg) is drawn in
 * this space and rasterised at 3× (1560×1950). The on-screen preview
 * and the canvas download renderer both place the member photo and
 * the dynamic texts from THESE numbers, so preview ≡ download.
 *
 * Static artwork text (wordmark, meta row, divider) lives in the
 * artwork itself. Only name, current read and the member ID are
 * dynamic — they are listed in TEXTS below.
 */

export const CARD_W = 520;
export const CARD_H = 650;
export const EXPORT_SCALE = 3;

export const SERIF_FONT = "Georgia, 'Times New Roman', 'Liberation Serif', serif";
export const SANS_FONT =
  "'Helvetica Neue', Arial, 'Liberation Sans', sans-serif";

/* Photo window (design units) */
export const PHOTO_RECT = { x: 180, y: 268, w: 160, h: 160 };

/*
 * Dynamic text geometry. `baseline` is the alphabetic baseline in
 * design units; the preview SVG layer and the canvas renderer both
 * honour it, with the same fonts and letter-spacing.
 */
export const TEXTS = {
  name: {
    cx: 260,
    baseline: 478,
    fontSize: 30,
    fontWeight: 700,
    color: '#2A2118',
    letterSpacing: 0.5,
    maxWidth: 472,
  },
  role: {
    cx: 260,
    baseline: 508,
    fontSize: 12.5,
    fontWeight: 700,
    color: '#8A6D1B',
    letterSpacing: 2.4,
    maxWidth: 472,
  },
  memberId: {
    right: 496,
    baseline: 586,
    fontSize: 11,
    fontWeight: 700,
    color: '#2A2118',
    letterSpacing: 1.8,
  },
};

export function memberId(name) {
  const clean = (name || 'GUEST').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  let sum = 0;
  for (let i = 0; i < clean.length; i += 1) sum += clean.charCodeAt(i) * (i + 3);
  const code = (sum % 9000) + 1000;
  return `CH-${code}`;
}
