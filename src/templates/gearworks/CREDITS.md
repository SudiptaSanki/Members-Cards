# GearWorks — artwork credits

The card artwork (`assets/card-back.webp.b64` / `card-front.webp.b64`)
is an original design drawn for this template (SVG source kept
beside it). The artwork is stored as base64 text and decoded to a
data URI at runtime (see `cardArt.js`): the GitHub connector cannot
write binary files, so the WebP bytes travel as text. One real
photograph is composited into the full-bleed background of the back
layer:

- **"Close-up of Modern Robotic Equipment"** — photograph by
  **KJ Brix**, via Pexels:
  https://www.pexels.com/photo/16544056/
  Free to use under the Pexels licence
  (https://www.pexels.com/license/).
  Adapted for this card: cropped to portrait, graded to a navy
  blueprint duotone, and darkened for text legibility. The adapted
  crop is kept at `assets/source/robot-duotone.jpg.b64` (base64
  text — same transport reason as the artwork).

Everything else — wordmark, blueprint grid, registration marks,
gear outline, divider, dimension line, meta row — is original
artwork drawn for this template. The sample card image
(`assets/card-sample.webp.b64`) uses a generated flat illustration
avatar, not a real person's photo.
