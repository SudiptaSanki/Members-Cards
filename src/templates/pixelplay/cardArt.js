import backUrl from './assets/card-back.webp';
import frontUrl from './assets/card-front.webp';
import sampleUrl from './assets/card-sample.webp';
import {
  CARD_W,
  CARD_H,
  EXPORT_SCALE,
  SANS_FONT,
  PHOTO_RECT,
  TEXTS,
  memberId,
} from './cardLayout';

export { CARD_W, CARD_H, PHOTO_RECT, TEXTS, SANS_FONT, memberId };
export const BACK_URL = backUrl;
export const FRONT_URL = frontUrl;
export const SAMPLE_URL = sampleUrl;

/** Dynamic text runs for a member, shared by preview and download. */
export function buildTexts(name, role) {
  const displayName = (name || '').trim() || 'YOUR NAME';
  const displayRole = (role || '').trim() || 'UI/UX DESIGNER';
  return {
    displayName,
    displayRole,
    runs: [
      {
        ...TEXTS.name,
        fontFamily: SANS_FONT,
        value: displayName,
        uppercase: true,
      },
      {
        ...TEXTS.role,
        fontFamily: SANS_FONT,
        value: displayRole,
        uppercase: true,
      },
      {
        ...TEXTS.memberId,
        fontFamily: SANS_FONT,
        value: memberId(displayName),
      },
    ],
  };
}

/** Full renderCardToBlob spec for a member's card. */
export function buildRenderSpec(photo, name, role) {
  const { runs } = buildTexts(name, role);
  return {
    designW: CARD_W,
    designH: CARD_H,
    scale: EXPORT_SCALE,
    backSrc: BACK_URL,
    frontSrc: FRONT_URL,
    photoSrc: photo,
    photoRect: PHOTO_RECT,
    texts: runs,
  };
}
