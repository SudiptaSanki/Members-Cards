# VeloClub — artwork credits

The card artwork (`assets/card-back.webp.b64` / `card-front.webp.b64`)
is an original design drawn for this template (SVG source kept
beside it). The artwork is stored as base64 text and decoded to a
data URI at runtime (see `cardArt.js`): the GitHub connector cannot
write binary files, so the WebP bytes travel as text. One real
photograph is composited into the bottom band of the back layer:

- **"Competitive cyclists in vibrant gear race through Alicante
  streets"** — photograph by **Ana Hidalgo Burgos**, via Pexels:
  https://www.pexels.com/photo/21588830/
  Licensed under the **Pexels License** (free to use, no attribution
  required; credited here anyway).
  Adapted for this card: cropped to a wide band (1560×510), contrast
  lifted slightly toward the card's race-poster palette.
  The adapted crop is kept at `assets/source/peloton-band.jpg.b64`
  (base64 text — same transport reason as the artwork).

Everything else — race sash, speed lines, wordmark, photo window,
divider, meta row — is original artwork drawn for this template.
The sample card image (`assets/card-sample.webp.b64`) uses the
project's flat geometric test photo, not a real person's photo.
