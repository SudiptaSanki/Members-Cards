# Esports — artwork credits

The card artwork (`assets/card-back.webp.b64` / `card-front.webp.b64`)
is an original design drawn for this template (SVG source kept
beside it). The artwork is stored as base64 text and decoded to a
data URI at runtime (see `cardArt.js`): the GitHub connector cannot
write binary files, so the WebP bytes travel as text. One real
photograph is composited into the top band of the back layer:

- **"Gamers in an esports tournament playing on high-end gaming
  setups with monitors, keyboards, and headphones"** — photograph by
  **Vladimir Srajber**, via Pexels:
  https://www.pexels.com/photo/men-in-gaming-tournament-19228385/
  Licensed under the **Pexels License** (free to use, no attribution
  required; credited here anyway).
  Adapted for this card: cropped to a wide band (1560×630) around
  the monitors and the headset gamer with the RGB glow, contrast
  lifted slightly. The adapted crop is kept at
  `assets/source/arena-band.jpg.b64` (base64 text — same transport
  reason as the artwork).

Everything else — wordmark, divider, kicker, meta rows — is original
artwork drawn for this template.
The sample card image (`assets/card-sample.webp.b64`) uses the
project's flat geometric test photo, not a real person's photo.
