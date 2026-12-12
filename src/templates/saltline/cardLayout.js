/*
 * Saltline — card layout spec (image-first method).
 * 520x650 design space (4:5), artwork rasterised at 3x.
 * Layout (PORTHOLE — first on the platform): a real sailboat
 * photograph runs as a band across the TOP (y 0-196) under the
 * wordmark; the member photo sits in a circular porthole window
 * (square rect x 150, y 226, 220x220, corners masked by the front
 * layer's rope ring) on a sand body, with name, crew role and
 * member No centred below and wave rules at the foot.
 */

export const CARD_W = 520;
export const CARD_H = 650;
export const EXPORT_SCALE = 3;

export const SERIF_FONT = "Georgia, 'Times New Roman', serif";
export const SANS_FONT =
  "'Helvetica Neue', Arial, 'Liberation Sans', sans-serif";

/* Photo window (design units). */
export const PHOTO_RECT = { x: 150, y: 226, w: 220, h: 220 };

/* Dynamic text geometry — shared by preview SVG and canvas download. */
export const TEXTS = {
  name: { cx: 260, baseline: 502, fontSize: 27, fontWeight: 700, fontFamily: SERIF_FONT, color: '#0B2A3C', letterSpacing: 0.5, maxWidth: 440 },
  role: { cx: 260, baseline: 528, fontSize: 12, fontWeight: 700, fontFamily: SANS_FONT, color: '#E04E2E', letterSpacing: 2.5, maxWidth: 440 },
  memberId: { cx: 260, baseline: 554, fontSize: 11, fontWeight: 700, fontFamily: SANS_FONT, color: '#5A6E7A', letterSpacing: 2.0 },
};

export function memberId(name) {
  const clean = (name || 'GUEST').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  let sum = 0;
  for (let i = 0; i < clean.length; i += 1) sum += clean.charCodeAt(i) * (i + 3);
  const code = (sum % 9000) + 1000;
  return `Nº SL-${code}`;
}
