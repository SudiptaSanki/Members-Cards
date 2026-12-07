/*
 * FrostFest — card layout spec (image-first method).
 *
 * The card is designed once, in a fixed 520×650 design space (4:5).
 * The frame artwork (assets/card-back.svg, card-front.svg) is drawn in
 * this space and rasterised at 3× (1560×1950). The on-screen preview
 * and the canvas download renderer both place the member photo and
 * the dynamic texts from THESE numbers, so preview ≡ download.
 *
 * Layout: a real snowy-street photograph is a full-bleed band across
 * the TOP (y 0–210) with the wordmark over it; below it a deep
 * evergreen body — the member photo sits in an ARCH window at the
 * TOP-CENTRE (x 160, y 250, 200×200, arch-masked by the front layer)
 * and the name, crew and member Nº run CENTRED below it. Static
 * artwork text (wordmark, kicker, motto) lives in the artwork itself.
 * Only name, crew and the member Nº are dynamic — they are listed
 * in TEXTS below.
 */

export const CARD_W = 520;
export const CARD_H = 650;
export const EXPORT_SCALE = 3;

export const SANS_FONT =
  "'Helvetica Neue', Arial, 'Liberation Sans', sans-serif";

/* Photo window (design units) — the front layer masks this square's
   top corners into an arch (semicircle r 100) at (160, 250), 200×200. */
export const PHOTO_RECT = { x: 160, y: 250, w: 200, h: 200 };

/*
 * Dynamic text geometry. `baseline` is the alphabetic baseline in
 * design units; the preview SVG layer and the canvas renderer both
 * honour it, with the same fonts and letter-spacing.
 */
export const TEXTS = {
  name: {
    cx: 260,
    baseline: 512,
    fontSize: 26,
    fontWeight: 800,
    color: '#FFF8EC',
    letterSpacing: 0.5,
    maxWidth: 440,
  },
  role: {
    cx: 260,
    baseline: 544,
    fontSize: 12,
    fontWeight: 700,
    color: '#E8B84B',
    letterSpacing: 2.5,
    maxWidth: 440,
  },
  memberId: {
    cx: 260,
    baseline: 578,
    fontSize: 11,
    fontWeight: 700,
    color: '#BFE3CF',
    letterSpacing: 2.0,
  },
};

export function memberId(name) {
  const clean = (name || 'GUEST').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  let sum = 0;
  for (let i = 0; i < clean.length; i += 1) sum += clean.charCodeAt(i) * (i + 3);
  const code = (sum % 9000) + 1000;
  return `Nº FF-${code}`;
}
