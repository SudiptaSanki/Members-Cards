# PixelPlay — artwork credits

The card artwork (`assets/card-back.webp.b64` / `card-front.webp.b64`)
is an original design generated for this template (SVG source kept
beside it). The artwork is stored as base64 text and decoded to a
data URI at runtime (see `cardArt.js`): the GitHub connector cannot
write binary files, so the WebP bytes travel as text. One real
photograph is composited into the bottom band of the back layer:

- **"Close-up of hands selecting Pantone color swatches in a
  creative setting"** — photograph by **Noemí Jiménez**, via Pexels:
  https://www.pexels.com/photo/16698508/
  Licensed under the **Pexels License** (free to use, no attribution
  required; credited here anyway).
  Adapted for this card: cropped to a wide band (1600×510), colour
  and contrast lifted slightly toward the card's paper palette.
  The adapted crop is kept at `assets/source/swatches-band.jpg.b64`
  (base64 text — same transport reason as the artwork).

Everything else — Bauhaus shapes, wordmark, photo window, divider,
meta row — is original artwork drawn for this template. The sample
card image (`assets/card-sample.webp.b64`) uses a generated flat
illustration avatar, not a real person's photo.
