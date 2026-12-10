/*
 * Sketchbook — card layout spec (image-first method).
 *
 * The card is designed once, in a fixed 520×650 design space (4:5).
 * The frame artwork (assets/card-back.svg, card-front.svg) is drawn in
 * this space and rasterised at 3× (1560×1950). The on-screen preview
 * and the canvas download renderer both place the member photo and
 * the dynamic texts from THESE numbers, so preview ≡ download.
 *
 * Layout (POLAROID — the first on the platform): a real sketching
 * photograph is a strip across the BOTTOM (y 566–650); above it a
 * paper body — the member photo sits in a TAPED POLAROID window
 * (white card x 110, y 96, 300×340; photo x 130, y 116, 260×260,
 * tape strips drawn by the front layer) with a hand-drawn
 * wordmark, squiggle underline and margin doodles, and the name,
 * medium and member Nº run CENTRED below it. Static artwork text
 * (wordmark, kicker, polaroid caption) lives in the artwork
 * itself. Only name, role and the member Nº are dynamic — they
 * are listed in TEXTS below.
 */

export const CARD_W = 520;
export const CARD_H = 650;
export const EXPORT_SCALE = 3;

export const SERIF_FONT = "Georgia, 'Times New Roman', serif";
export const SANS_FONT =
  "'Helvetica Neue', Arial, 'Liberation Sans', sans-serif";

/* Photo window (design units) — square inside the taped polaroid. */
export const PHOTO_RECT = { x: 130, y: 116, w: 260, h: 260 };

/*
 * Dynamic text geometry. `baseline` is the alphabetic baseline in
 * design units; the preview SVG layer and the canvas renderer both
 * honour it, with the same fonts and letter-spacing. These runs are
 * centred (cx). The name is set in Georgia serif; role and member
 * Nº in sans.
 */
export const TEXTS = {
  name: {
    cx: 260,
    baseline: 486,
    fontSize: 27,
    fontWeight: 700,
    fontFamily: SERIF_FONT,
    color: '#23201B',
    letterSpacing: 0.5,
    maxWidth: 440,
  },
  role: {
    cx: 260,
    baseline: 512,
    fontSize: 12,
    fontWeight: 700,
    fontFamily: SANS_FONT,
    color: '#C8442C',
    letterSpacing: 2.5,
    maxWidth: 440,
  },
  memberId: {
    cx: 260,
    baseline: 538,
    fontSize: 11,
    fontWeight: 700,
    fontFamily: SANS_FONT,
    color: '#6B6558',
    letterSpacing: 2.0,
  },
};

export function memberId(name) {
  const clean = (name || 'GUEST').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  let sum = 0;
  for (let i = 0; i < clean.length; i += 1) sum += clean.charCodeAt(i) * (i + 3);
  const code = (sum % 9000) + 1000;
  return `Nº SK-${code}`;
}
