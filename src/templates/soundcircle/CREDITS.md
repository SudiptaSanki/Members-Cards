# SoundCircle — artwork credits

The card artwork (`assets/card-back.webp.b64` / `card-front.webp.b64`)
is an original design generated for this template (SVG source kept
beside it). The artwork is stored as base64 text and decoded to a
data URI at runtime (see `cardArt.js`): the GitHub connector cannot
write binary files, so the WebP bytes travel as text. One real
photograph is composited into the full-bleed background of the back
layer:

- **"A large crowd enjoys a music concert illuminated by colorful
  lights and a stunning stage display"** — photograph by
  **Shixart1985**, via Wikimedia Commons:
  https://commons.wikimedia.org/wiki/File:A_large_crowd_enjoys_a_music_concert_illuminated_by_colorful_lights_and_a_stunning_stage_display.jpg
  Licensed under **CC BY 2.0**
  (https://creativecommons.org/licenses/by/2.0/).
  Adapted for this card: cropped to portrait, graded to a violet
  duotone toward the card's night palette, and darkened for text
  legibility. The adapted crop is kept at
  `assets/source/concert-duotone.jpg.b64` (base64 text — same
  transport reason as the artwork).

Everything else — wordmark, waveform, vinyl disc and record,
divider, meta row — is original artwork drawn for this template.
The sample card image (`assets/card-sample.webp.b64`) uses a generated
flat illustration avatar, not a real person's photo.
