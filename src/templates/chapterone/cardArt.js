import backB64 from './assets/card-back.webp.b64?raw';
import frontB64 from './assets/card-front.webp.b64?raw';
import sampleB64 from './assets/card-sample.webp.b64?raw';
import {
  CARD_W,
  CARD_H,
  EXPORT_SCALE,
  SERIF_FONT,
  SANS_FONT,
  PHOTO_RECT,
  TEXTS,
  memberId,
} from './cardLayout';

export { CARD_W, CARD_H, PHOTO_RECT, TEXTS, SERIF_FONT, SANS_FONT, memberId };
/*
 * Artwork transport: the GitHub connector cannot write binary files
 * (create_or_update_file stores the string it is given, and
 * push_files accepts UTF-8 text only), so the WebP artwork is stored
 * in the repo as base64 text and decoded to a data URI here. The
 * bytes are exactly the verified WebP files.
 */
export const BACK_URL = `data:image/webp;base64,${backB64.trim()}`;
export const FRONT_URL = `data:image/webp;base64,${frontB64.trim()}`;
export const SAMPLE_URL = `data:image/webp;base64,${sampleB64.trim()}`;

/** Dynamic text runs for a member, shared by preview and download. */
export function buildTexts(name, role) {
  const displayName = (name || '').trim() || 'YOUR NAME';
  const displayRole = (role || '').trim() || 'DUNE — FRANK HERBERT';
  return {
    displayName,
    displayRole,
    runs: [
      {
        ...TEXTS.name,
        fontFamily: SERIF_FONT,
        value: displayName,
        uppercase: false,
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
