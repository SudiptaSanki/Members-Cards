/*
 * CurtainCall — card layout spec (image-first method).
 *
 * The card is designed once, in a fixed 520×650 design space (4:5).
 * The frame artwork (assets/card-back.svg, card-front.svg) is drawn in
 * this space and rasterised at 3× (1560×1950). The on-screen preview
 * and the canvas download renderer both place the member photo and
 * the dynamic texts from THESE numbers, so preview ≡ download.
 *
 * Layout: a real red-curtain photograph is a full-bleed band across
 * the TOP (y 0–200) with the wordmark over it; below it a burgundy
 * stage — the member photo sits in an ARCH window (a square whose
 * top corners the front layer masks into a semicircular arch),
 * name, role and member Nº centred beneath in serif, footlight
 * dots along the bottom. Static artwork text (wordmark, meta row)
 * lives in the artwork itself. Only name, role and the member Nº
 * are dynamic — they are listed in TEXTS below.
 */

export const CARD_W = 520;
export const CARD_H = 650;
export const EXPORT_SCALE = 3;

export const SERIF_FONT = "Georgia, 'Times New Roman', serif";

/* Photo window (design units) — the front layer masks this square
   into an arch: semicircle top, radius 100, centred at (260, 350). */
export const PHOTO_RECT = { x: 160, y: 250, w: 200, h: 200 };

/*
 * Dynamic text geometry. `baseline` is the alphabetic baseline in
 * design units; the preview SVG layer and the canvas renderer both
 * honour it, with the same fonts and letter-spacing.
 */
export const TEXTS = {
  name: {
    cx: 260,
    baseline: 532,
    fontSize: 30,
    fontWeight: 700,
    color: '#F7EFE3',
    letterSpacing: 1.0,
    maxWidth: 460,
  },
  role: {
    cx: 260,
    baseline: 564,
    fontSize: 13,
    fontWeight: 400,
    fontStyle: 'italic',
    color: '#D9A441',
    letterSpacing: 2.5,
    maxWidth: 460,
  },
  memberId: {
    cx: 260,
    baseline: 598,
    fontSize: 11,
    fontWeight: 700,
    color: '#D9A441',
    letterSpacing: 2.0,
  },
};

export function memberId(name) {
  const clean = (name || 'GUEST').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  let sum = 0;
  for (let i = 0; i < clean.length; i += 1) sum += clean.charCodeAt(i) * (i + 3);
  const code = (sum % 9000) + 1000;
  return `Nº CC-${code}`;
}
