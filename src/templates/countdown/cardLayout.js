/*
 * Countdown ’27 — card layout spec (image-first method).
 *
 * The card is designed once, in a fixed 520×650 design space (4:5).
 * The frame artwork (assets/card-back.svg, card-front.svg) is drawn in
 * this space and rasterised at 3× (1560×1950). The on-screen preview
 * and the canvas download renderer both place the member photo and
 * the dynamic texts from THESE numbers, so preview ≡ download.
 *
 * Layout (CENTRED LANDSCAPE WINDOW — the first wide window on the
 * platform): a real fireworks photograph is a full-bleed band across
 * the TOP (y 0–210) with the wordmark over it; below it a midnight
 * navy body — the member photo sits in a WIDE landscape window
 * (x 40, y 250, 440×200, gold-framed by the front layer) and the
 * name, resolution and member Nº run CENTRED below it. Static
 * artwork text (wordmark, kicker, motto) lives in the artwork
 * itself. Only name, role and the member Nº are dynamic — they are
 * listed in TEXTS below.
 */

export const CARD_W = 520;
export const CARD_H = 650;
export const EXPORT_SCALE = 3;

export const SANS_FONT =
  "'Helvetica Neue', Arial, 'Liberation Sans', sans-serif";

/* Photo window (design units) — wide landscape, centred, gold frame
   drawn by the front layer. */
export const PHOTO_RECT = { x: 40, y: 250, w: 440, h: 200 };

/*
 * Dynamic text geometry. `baseline` is the alphabetic baseline in
 * design units; the preview SVG layer and the canvas renderer both
 * honour it, with the same fonts and letter-spacing. These runs are
 * centred (cx).
 */
export const TEXTS = {
  name: {
    cx: 260,
    baseline: 500,
    fontSize: 30,
    fontWeight: 800,
    color: '#FFFFFF',
    letterSpacing: 0.5,
    maxWidth: 440,
  },
  role: {
    cx: 260,
    baseline: 532,
    fontSize: 12,
    fontWeight: 700,
    color: '#E8B84B',
    letterSpacing: 2.5,
    maxWidth: 440,
  },
  memberId: {
    cx: 260,
    baseline: 560,
    fontSize: 11,
    fontWeight: 700,
    color: '#F7E8C8',
    letterSpacing: 2.0,
  },
};

export function memberId(name) {
  const clean = (name || 'GUEST').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  let sum = 0;
  for (let i = 0; i < clean.length; i += 1) sum += clean.charCodeAt(i) * (i + 3);
  const code = (sum % 9000) + 1000;
  return `Nº CD-${code}`;
}
