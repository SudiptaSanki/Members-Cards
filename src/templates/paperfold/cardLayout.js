/*
 * PaperFold — card layout spec (image-first method).
 * 520x650 design space (4:5), artwork rasterised at 3x.
 * Layout (DIAMOND WINDOW — first on the platform): a real origami
 * crane photograph runs as a band across the TOP (y 0-270) with
 * the wordmark and vermilion stamp on its pale field; the member
 * photo sits in a diamond window (square rect x 150, y 296,
 * 220x220, corners masked by the front layer's fold ring) on a
 * paper body with faint crease lines, name, fold title and
 * member No centred below.
 */

export const CARD_W = 520;
export const CARD_H = 650;
export const EXPORT_SCALE = 3;

export const SERIF_FONT = "Georgia, 'Times New Roman', serif";
export const SANS_FONT =
  "'Helvetica Neue', Arial, 'Liberation Sans', sans-serif";

/* Photo window (design units). */
export const PHOTO_RECT = { x: 150, y: 296, w: 220, h: 220 };

/* Dynamic text geometry — shared by preview SVG and canvas download. */
export const TEXTS = {
  name: { cx: 260, baseline: 560, fontSize: 26, fontWeight: 700, fontFamily: SERIF_FONT, color: '#20262A', letterSpacing: 0.5, maxWidth: 440 },
  role: { cx: 260, baseline: 586, fontSize: 11, fontWeight: 700, fontFamily: SANS_FONT, color: '#D64533', letterSpacing: 2.4, maxWidth: 440 },
  memberId: { cx: 260, baseline: 612, fontSize: 11, fontWeight: 700, fontFamily: SANS_FONT, color: '#6B767C', letterSpacing: 2.0 },
};

export function memberId(name) {
  const clean = (name || 'GUEST').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  let sum = 0;
  for (let i = 0; i < clean.length; i += 1) sum += clean.charCodeAt(i) * (i + 3);
  const code = (sum % 9000) + 1000;
  return `Nº PF-${code}`;
}
