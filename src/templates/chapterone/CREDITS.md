# ChapterOne — artwork credits

The card artwork (`assets/card-back.webp.b64` / `card-front.webp.b64`)
is an original design drawn for this template (SVG source kept
beside it). The artwork is stored as base64 text and decoded to a
data URI at runtime (see `cardArt.js`): the GitHub connector cannot
write binary files, so the WebP bytes travel as text. One real
photograph is composited into the top band of the back layer:

- **"Row of Books in Shelf"** — photograph by **Pixabay**, via
  Pexels: https://www.pexels.com/photo/256541/
  Free to use under the Pexels licence
  (https://www.pexels.com/license/).
  Adapted for this card: cropped to a wide band, warmed slightly
  and given a touch more contrast. The adapted band is kept at
  `assets/source/bookshelf-band.jpg.b64` (base64 text — same
  transport reason as the artwork).

Everything else — wordmark, bookmark ribbon, bookplate frame,
divider, meta row, motto — is original artwork drawn for this
template. The sample card image (`assets/card-sample.webp.b64`)
uses a generated flat illustration avatar, not a real person's
photo.
