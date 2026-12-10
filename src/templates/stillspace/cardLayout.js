/*
 * StillSpace — card layout spec (image-first method).
 *
 * The card is designed once, in a fixed 520×650 design space (4:5).
 * The frame artwork (assets/card-back.svg, card-front.svg) is drawn in
 * this space and rasterised at 3× (1560×1950). The on-screen preview
 * and the canvas download renderer both place the member photo and
 * the dynamic texts from THESE numbers, so preview ≡ download.
 *
 * Layout (ARCH WINDOW — the first on the platform): a real yoga
 * photograph is a calm band across the TOP (y 0–180) with the
 * wordmark below it in the warm-sand body; the member photo sits
 * in a TALL ARCH window (x 170, y 268, 180×240, sage-outlined by
 * the front layer, which masks the square photo into the arch)
 * and the name, practice and member Nº run CENTRED below it.
 * Static artwork text (wordmark, kicker, motto) lives in the
 * artwork itself. Only name, role and the member Nº are dynamic —
 * they are listed in TEXTS below.
 */

export const CARD_W = 520;
export const CARD_H = 650;
export const EXPORT_SCALE = 3;

export const SERIF_FONT = "Georgia, 'Times New Roman', serif";
export const SANS_FONT =
  "'Helvetica Neue', Arial, 'Liberation Sans', sans-serif";

/* Photo window (design units) — tall arch, centred; the front layer
   masks the square photo into the arch shape. */
export const PHOTO_RECT = { x: 170, y: 268, w: 180, h: 240 };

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
    baseline: 548,
    fontSize: 27,
    fontWeight: 700,
    fontFamily: SERIF_FONT,
    color: '#33402F',
    letterSpacing: 0.5,
    maxWidth: 440,
  },
  role: {
    cx: 260,
    baseline: 574,
    fontSize: 12,
    fontWeight: 700,
    fontFamily: SANS_FONT,
    color: '#C97B4A',
    letterSpacing: 2.5,
    maxWidth: 440,
  },
  memberId: {
    cx: 260,
    baseline: 598,
    fontSize: 11,
    fontWeight: 700,
    fontFamily: SANS_FONT,
    color: '#6B7F5E',
    letterSpacing: 2.0,
  },
};

export function memberId(name) {
  const clean = (name || 'GUEST').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  let sum = 0;
  for (let i = 0; i < clean.length; i += 1) sum += clean.charCodeAt(i) * (i + 3);
  const code = (sum % 9000) + 1000;
  return `Nº SS-${code}`;
}
