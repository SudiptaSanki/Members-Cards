/*
 * Sprout Society — card layout spec (image-first method).
 * 520x650 design space (4:5), artwork rasterised at 3x.
 * Layout (GREENHOUSE ARCH): a real monstera photograph runs as a
 * vertical strip down the RIGHT edge (x 404-520); on the cream
 * body the member photo sits in an arched greenhouse window
 * (square rect x 64, y 178, 252x252, top corners masked to an
 * arch by the front layer), wordmark top-left, and name, plant
 * corner and member No left-aligned below the arch.
 */

export const CARD_W = 520;
export const CARD_H = 650;
export const EXPORT_SCALE = 3;

export const SERIF_FONT = "Georgia, 'Times New Roman', serif";
export const SANS_FONT =
  "'Helvetica Neue', Arial, 'Liberation Sans', sans-serif";

/* Photo window (design units). */
export const PHOTO_RECT = { x: 64, y: 178, w: 252, h: 252 };

/* Dynamic text geometry — shared by preview SVG and canvas download. */
export const TEXTS = {
  name: { x: 64, baseline: 492, fontSize: 26, fontWeight: 700, fontFamily: SERIF_FONT, color: '#1E4634', letterSpacing: 0.5, maxWidth: 320 },
  role: { x: 64, baseline: 518, fontSize: 11.5, fontWeight: 700, fontFamily: SANS_FONT, color: '#B85A35', letterSpacing: 2.2, maxWidth: 320 },
  memberId: { x: 64, baseline: 544, fontSize: 11, fontWeight: 700, fontFamily: SANS_FONT, color: '#6E7F6A', letterSpacing: 2.0 },
};

export function memberId(name) {
  const clean = (name || 'GUEST').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  let sum = 0;
  for (let i = 0; i < clean.length; i += 1) sum += clean.charCodeAt(i) * (i + 3);
  const code = (sum % 9000) + 1000;
  return `Nº SP-${code}`;
}
