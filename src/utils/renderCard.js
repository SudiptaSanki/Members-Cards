import { createImage } from './cropImage';

/*
 * Image-first card renderer.
 *
 * A card is a stack of layers in a fixed design space:
 *   1. back artwork image   (the generated card design)
 *   2. member photo         (drawn into the photo window)
 *   3. dynamic texts        (name / team / … from the layout spec)
 *   4. front artwork image  (transparent overlay: frames, textures)
 *
 * The template preview composes the SAME layers in the DOM, and this
 * renderer draws them onto a <canvas> at full export resolution —
 * so the downloaded PNG is the card you see, pixel for pixel.
 * (No html2canvas / DOM capture anywhere in this path.)
 */

let measureCtx = null;
function getMeasureCtx() {
  if (!measureCtx) {
    measureCtx = document.createElement('canvas').getContext('2d');
  }
  return measureCtx;
}

export function fontString({ fontWeight = 400, fontStyle = '', fontSize, fontFamily }) {
  return `${fontStyle ? `${fontStyle} ` : ''}${fontWeight} ${fontSize}px ${fontFamily}`;
}

/** Width of a text run including letter-spacing (spacing trails every glyph, as in CSS/SVG). */
export function measureRun(ctx, text, spec, fontSize = spec.fontSize) {
  ctx.font = fontString({ ...spec, fontSize });
  const ls = spec.letterSpacing || 0;
  return ctx.measureText(text).width + ls * text.length;
}

/** Shrink a font size until the run fits maxWidth (never grows). Returns the size to use. */
export function fitFontSize(ctx, text, spec) {
  if (!spec.maxWidth) return spec.fontSize;
  let size = spec.fontSize;
  while (size > spec.fontSize * 0.55 && measureRun(ctx, text, spec, size) > spec.maxWidth) {
    size -= 1;
  }
  return size;
}

/** fitFontSize against the shared offscreen measurement context (preview-side use). */
export function fitTextFontSize(text, spec) {
  return fitFontSize(getMeasureCtx(), text, spec);
}

/** measureRun against the shared offscreen measurement context (preview-side use). */
export function measureTextRun(text, spec, fontSize = spec.fontSize) {
  return measureRun(getMeasureCtx(), text, spec, fontSize);
}

/**
 * Draw one dynamic text run on a canvas context already scaled to
 * export resolution. `spec` is in design units; `scale` converts.
 * spec: { value, x | cx | right, baseline, fontSize, fontWeight,
 *         fontStyle, fontFamily, color, letterSpacing, maxWidth,
 *         cursor, cursorSpec }
 */
export function drawCardText(ctx, spec, scale) {
  const value = spec.uppercase ? spec.value.toUpperCase() : spec.value;
  const fontSize = fitFontSize(ctx, value, spec);
  const ls = spec.letterSpacing || 0;

  ctx.save();
  ctx.font = fontString({ ...spec, fontSize: fontSize * scale });
  ctx.fillStyle = spec.color;
  ctx.textBaseline = 'alphabetic';
  /* Measure with letter-spacing OFF: measureText would include it,
     and measureRun adds it explicitly — both together double-count. */
  if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
  const width = measureRun(ctx, value, { ...spec, letterSpacing: ls * scale }, fontSize * scale);
  if ('letterSpacing' in ctx) ctx.letterSpacing = `${ls * scale}px`;
  let startX;
  if (spec.cx != null) {
    /* Centre the full advance box (letter-spacing trails the last
       glyph in canvas and SVG alike, so both centre identically). */
    ctx.textAlign = 'left';
    startX = spec.cx * scale - width / 2;
  } else if (spec.right != null) {
    ctx.textAlign = 'left';
    startX = spec.right * scale - width;
  } else {
    ctx.textAlign = 'left';
    startX = spec.x * scale;
  }
  ctx.fillText(value, startX, spec.baseline * scale);

  if (spec.cursor && spec.cursorSpec) {
    const c = spec.cursorSpec;
    ctx.fillStyle = c.color;
    ctx.fillRect(
      startX + width + c.gap * scale,
      (spec.baseline - c.lift) * scale,
      c.w * scale,
      c.h * scale,
    );
  }
  ctx.restore();
  return { fontSize, width: width / scale, startX: startX / scale };
}

/**
 * Render a full card to a PNG Blob.
 * spec: { designW, designH, scale, backSrc, frontSrc,
 *         photoSrc (nullable), photoRect {x,y,w,h} in design units,
 *         texts: [drawCardText specs] }
 */
export async function renderCardToBlob(spec) {
  const scale = spec.scale;
  const canvas = document.createElement('canvas');
  canvas.width = spec.designW * scale;
  canvas.height = spec.designH * scale;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const back = await createImage(spec.backSrc);
  ctx.drawImage(back, 0, 0, canvas.width, canvas.height);

  if (spec.photoSrc) {
    const photo = await createImage(spec.photoSrc);
    const r = spec.photoRect;
    /* Cover-fit, like the preview's object-fit: cover — crop the
       source to the window's aspect (centred) instead of squashing
       it. For the square windows every existing template uses, the
       aspects already match, so this draws exactly what the old
       stretch drew; for a non-square window (e.g. Countdown's wide
       landscape window) it is what keeps preview ≡ download. */
    const srcAspect = photo.naturalWidth / photo.naturalHeight;
    const dstAspect = r.w / r.h;
    let sw = photo.naturalWidth;
    let sh = photo.naturalHeight;
    let sx = 0;
    let sy = 0;
    if (srcAspect > dstAspect) {
      sw = photo.naturalHeight * dstAspect;
      sx = (photo.naturalWidth - sw) / 2;
    } else if (srcAspect < dstAspect) {
      sh = photo.naturalWidth / dstAspect;
      sy = (photo.naturalHeight - sh) / 2;
    }
    ctx.drawImage(
      photo,
      sx,
      sy,
      sw,
      sh,
      r.x * scale,
      r.y * scale,
      r.w * scale,
      r.h * scale,
    );
  }

  for (const text of spec.texts) {
    drawCardText(ctx, text, scale);
  }

  if (spec.frontSrc) {
    const front = await createImage(spec.frontSrc);
    ctx.drawImage(front, 0, 0, canvas.width, canvas.height);
  }

  return new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
}

/** Trigger the browser download for a rendered blob. */
export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = filename;
  link.href = url;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
