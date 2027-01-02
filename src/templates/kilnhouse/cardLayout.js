/*
 * KilnHouse — card layout spec (image-first method).
 * 520x650 design space (4:5), artwork rasterised at 3x.
 * Layout (SPLIT COLUMN — first on the platform): a real pottery
 * photograph runs as a full-height column down the LEFT (x 0-196);
 * the cream right panel carries the stacked wordmark, the member
 * photo in a kiln-door arch window (rect x 248, y 196, 220x220,
 * corners masked by the front layer), then name, studio role and
 * member No centred on the panel (cx 358), glaze dots at the foot.
 */

export const CARD_W = 520;
export const CARD_H = 650;
export const EXPORT_SCALE = 3;

export const SERIF_FONT = "Georgia, 'Times New Roman', serif";
export const SANS_FONT =
  "'Helvetica Neue', Arial, 'Liberation Sans', sans-serif";

/* Photo window (design units). */
export const PHOTO_RECT = { x: 248, y: 196, w: 220, h: 220 };

/* Dynamic text geometry — shared by preview SVG and canvas download. */
export const TEXTS = {
  name: { cx: 358, baseline: 472, fontSize: 25, fontWeight: 700, fontFamily: SERIF_FONT, color: '#3B2416', letterSpacing: 0.5, maxWidth: 292 },
  role: { cx: 358, baseline: 498, fontSize: 11, fontWeight: 700, fontFamily: SANS_FONT, color: '#B4552D', letterSpacing: 2.2, maxWidth: 292 },
  memberId: { cx: 358, baseline: 524, fontSize: 11, fontWeight: 700, fontFamily: SANS_FONT, color: '#8A6F57', letterSpacing: 2.0 },
};

export function memberId(name) {
  const clean = (name || 'GUEST').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  let sum = 0;
  for (let i = 0; i < clean.length; i += 1) sum += clean.charCodeAt(i) * (i + 3);
  const code = (sum % 9000) + 1000;
  return `Nº KH-${code}`;
}
