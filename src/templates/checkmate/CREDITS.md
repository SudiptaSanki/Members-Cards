# CheckMate — artwork credits

The card artwork (`assets/card-back.webp.b64` / `card-front.webp.b64`)
is an original design drawn for this template (SVG source kept
beside it). The artwork is stored as base64 text and decoded to a
data URI at runtime (see `cardArt.js`): the GitHub connector cannot
write binary files, so the WebP bytes travel as text. One real
photograph is composited into the top band of the back layer:

- **"Chess pieces on the chess board"** — photograph by **Vlada
  Karpovich**, via Pexels:
  https://www.pexels.com/photo/chess-pieces-on-the-chess-board-6114952/
  Licensed under the **Pexels License** (free to use, no attribution
  required; credited here anyway).
  Adapted for this card: cropped to a wide band (1560×600), biased
  toward the pieces in the lower half of the frame.
  The adapted crop is kept at `assets/source/chess-band.jpg.b64`
  (base64 text — same transport reason as the artwork).

Everything else — mini chessboard mark, wordmark, photo window,
checker strip, meta row — is original artwork drawn for this
template. The sample card image (`assets/card-sample.webp.b64`)
uses the project's flat geometric test photo, not a real person's
photo.
