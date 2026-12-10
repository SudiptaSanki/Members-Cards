import {
  BACK_URL,
  FRONT_URL,
  PHOTO_RECT,
  CARD_W,
  CARD_H,
  buildTexts,
} from './cardArt';
import { fitTextFontSize } from '../../utils/renderCard';
import './CountdownFrame.css';

/*
 * Countdown — New Year celebration card: fireworks band on top, wide landscape photo window, centred name member card (image-first).
 *
 * The card is a stack of layers in a 520×650 design space:
 * generated artwork (back) → member photo → dynamic texts (SVG)
 * → generated artwork overlay (front). The download renderer in
 * the page draws the exact same stack onto a canvas at 3×, so the
 * preview and the downloaded PNG are the same card.
 *
 * New Year celebration card: fireworks band on top, wide landscape photo window, centred name.
 */

const pct = (v, total) => `${(v / total) * 100}%`;
const shown = (run) => (run.uppercase ? run.value.toUpperCase() : run.value);

export default function CountdownFrame({ userPhoto, name, role, onRemovePhoto }) {
  const { runs } = buildTexts(name, role);
  const [nameRun, roleRun, idRun] = runs;

  const nameSize = fitTextFontSize(shown(nameRun), nameRun);
  const roleSize = fitTextFontSize(shown(roleRun), roleRun);

  const photoStyle = {
    left: pct(PHOTO_RECT.x, CARD_W),
    top: pct(PHOTO_RECT.y, CARD_H),
    width: pct(PHOTO_RECT.w, CARD_W),
    height: pct(PHOTO_RECT.h, CARD_H),
  };
  const removeStyle = {
    left: pct(PHOTO_RECT.x + PHOTO_RECT.w - 32, CARD_W),
    top: pct(PHOTO_RECT.y + PHOTO_RECT.h - 32, CARD_H),
    width: pct(26, CARD_W),
    height: pct(26, CARD_H),
  };

  return (
    <div className="cd-frame-outer">
      <div className="cd-card">
        {/* Layer 1 — generated card artwork */}
        <img className="cd-layer" src={BACK_URL} alt="" draggable="false" />

        {/* Layer 2 — member photo in its window */}
        {userPhoto && (
          <img
            className="cd-photo"
            src={userPhoto}
            alt="Your uploaded photo"
            style={photoStyle}
            draggable="false"
          />
        )}

        {/* Layer 3 — dynamic texts (+ empty-photo placeholder) */}
        <svg
          className="cd-textlayer"
          viewBox={`0 0 ${CARD_W} ${CARD_H}`}
          aria-hidden="true"
        >
          <text
            x={nameRun.cx ?? nameRun.x ?? nameRun.right}
            y={nameRun.baseline}
            textAnchor={nameRun.cx != null ? 'middle' : nameRun.right != null ? 'end' : 'start'}
            fontFamily={nameRun.fontFamily}
            fontSize={nameSize}
            fontStyle={nameRun.fontStyle}
            fontWeight={nameRun.fontWeight}
            letterSpacing={nameRun.letterSpacing}
            fill={nameRun.color}
          >
            {shown(nameRun)}
          </text>
          <text
            x={roleRun.cx ?? roleRun.x ?? roleRun.right}
            y={roleRun.baseline}
            textAnchor={roleRun.cx != null ? 'middle' : roleRun.right != null ? 'end' : 'start'}
            fontFamily={roleRun.fontFamily}
            fontSize={roleSize}
            fontStyle={roleRun.fontStyle}
            fontWeight={roleRun.fontWeight}
            letterSpacing={roleRun.letterSpacing}
            fill={roleRun.color}
          >
            {shown(roleRun)}
          </text>
          <text
            x={idRun.cx ?? idRun.x ?? idRun.right}
            y={idRun.baseline}
            textAnchor={idRun.cx != null ? 'middle' : idRun.right != null ? 'end' : 'start'}
            fontFamily={idRun.fontFamily}
            fontSize={idRun.fontSize}
            fontStyle={idRun.fontStyle}
            fontWeight={idRun.fontWeight}
            letterSpacing={idRun.letterSpacing}
            fill={idRun.color}
          >
            {idRun.value}
          </text>

          {!userPhoto && (
            <g>
              <text
                x={PHOTO_RECT.x + PHOTO_RECT.w / 2}
                y={PHOTO_RECT.y + PHOTO_RECT.h / 2 - 6}
                textAnchor="middle"
                fontFamily={nameRun.fontFamily}
                fontSize="11"
                fontWeight="700"
                letterSpacing="1.5"
                fill="#F7E8C8"
                fillOpacity="0.55"
              >
                ADD YOUR PHOTO
              </text>
              <text
                x={PHOTO_RECT.x + PHOTO_RECT.w / 2}
                y={PHOTO_RECT.y + PHOTO_RECT.h / 2 + 16}
                textAnchor="middle"
                fontFamily={nameRun.fontFamily}
                fontSize="10"
                fill="#F7E8C8"
                fillOpacity="0.45"
              >
                landscape crop, any photo
              </text>
            </g>
          )}
        </svg>

        {/* Layer 4 — generated overlay artwork (coral frame, card border) */}
        <img className="cd-layer" src={FRONT_URL} alt="" draggable="false" />

        {/* UI only — never part of the card */}
        {userPhoto && onRemovePhoto && (
          <button
            type="button"
            className="cd-remove-photo-btn"
            style={removeStyle}
            onClick={onRemovePhoto}
            title="Remove photo"
            aria-label="Remove photo"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}
