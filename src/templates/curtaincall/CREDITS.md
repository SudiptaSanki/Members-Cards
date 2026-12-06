# CurtainCall — artwork credits

The card artwork (`assets/card-back.webp.b64` / `card-front.webp.b64`)
is an original design drawn for this template (SVG source kept
beside it). The artwork is stored as base64 text and decoded to a
data URI at runtime (see `cardArt.js`): the GitHub connector cannot
write binary files, so the WebP bytes travel as text. One real
photograph is composited into the top band of the back layer:

- **"A dramatic scene of red curtains in a theater with empty seats,
  ready for a performance"** — photograph by **Ann Hannes**, via
  Pexels:
  https://www.pexels.com/photo/12616962/
  Licensed under the **Pexels License** (free to use, no attribution
  required; credited here anyway).
  Adapted for this card: cropped to a wide band (1560×600) around
  the bright curtain with its spotlight pools; dark top and seats
  excluded, contrast lifted slightly. The adapted crop is kept at
  `assets/source/curtain-band.jpg.b64` (base64 text — same transport
  reason as the artwork).

Everything else — wordmark, arch window, footlight dots — is
original artwork drawn for this template.
The sample card image (`assets/card-sample.webp.b64`) uses the
project's flat geometric test photo, not a real person's photo.
