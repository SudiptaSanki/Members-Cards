# Contributing to MembersCards

Thanks for helping grow the template gallery. This guide keeps
contributions consistent and protects the live cards communities
already rely on.

## Ground rules

- **Never modify the live GDG TMSL or FOF Kolkata templates.**
  They are in real use; their design, assets and routes stay as-is.
- Code changes go in this repository. Image assets for new
  templates go in the companion assets repository under
  `memberscards/<template-slug>/`.
- Use only assets you have the right to use: your own work, or
  open-source / free-to-use licensed material. Note the source
  and licence in your pull request.
- Every template keeps its own page, design and link
  (`/<event>/<template>`). Do not reskin an existing template
  and call it new.

## Local setup

```bash
npm install
npm run dev      # local dev server
npm run lint     # oxlint
npm run build    # production build — must pass before review
```

## Workflow

1. Branch from `main` with a descriptive name
   (for example `template-<slug>` or `fix-<thing>`).
2. Make one reviewable change per pull request.
3. Run lint and build; fix everything they flag.
4. Open the pull request against `main` and describe what
   changed and how you verified it.
5. A maintainer merges. Do not merge your own pull request
   unless you are the maintainer.

## Adding a new template

1. **Check first.** Look through `src/templates/registry.js` and the
   open pull requests so the new template does not duplicate an
   existing one or one already in flight. Pick a short lowercase
   folder slug (e.g. `sproutsociety`) and a matching registry id
   (`<slug>-membercard`).

2. **Create the template folder** at `src/templates/<slug>/`
   containing:
   - `<Name>MemberCard.jsx` and its CSS — the card editor component.
   - Any frame/layout helpers the card needs
     (e.g. `<Name>Frame.jsx`).
   - `assets/` — the sample cover travels as
     `assets/card-sample.webp.b64`, imported with `?raw` in the
     registry and wrapped as a `data:image/webp;base64,...` URI.
     Source image assets also go in the companion assets repository
     under `memberscards/<template-slug>/` (see Ground rules).
   - `CREDITS.md` — source and licence for every photograph or
     third-party asset. Use only free-licence photos
     (e.g. Pexels/Unsplash/CC) and credit them here even when
     attribution is not required.

3. **Register it** in `src/templates/registry.js`:
   - Import the component and the sample-cover `.b64` file (`?raw`).
   - Define the favicon and logo as inline SVG data URIs in the
     registry, following the existing entries.
   - Add one entry to `TEMPLATES` with: `id`, `event`, `eventFull`,
     `name`, `path`, `title`, `description`, `favicon`,
     `faviconType`, `themeColor`, `cover`, `logo`, `livePreview`,
     `ratio`, and `component`.

4. **Route and link conventions.** `path` is
   `/<EventName>/member-card` in PascalCase
   (e.g. `/SproutSociety/member-card`) and is the canonical link
   shared from the gallery. Matching is case-insensitive
   (`findTemplate`), but always share the canonical casing. The
   gallery and routes are generated from the registry — no separate
   route table to update.

5. **Verify before opening the PR:**
   - `npm run lint` and `npm run build` both pass.
   - Open the template at its `path`, fill in sample details and a
     photo, and check the live preview matches the downloaded card.
   - Check the card and gallery tile at a narrow (~390px) width.
   - Confirm the gallery shows the new cover, title and description
     correctly.
   - If `main` moved while you worked, merge it into your branch and
     keep both registry entries if both sides added templates.

## Pull request checklist

- [ ] Lint passes (`npm run lint`)
- [ ] Production build passes (`npm run build`)
- [ ] Checked at desktop and phone widths (around 390px and 360px)
- [ ] Keyboard check: every interactive element reachable by Tab
      with a visible focus ring
- [ ] Preview and downloaded card match — what members see is
      what they download
- [ ] New assets are licensed for use, with source noted
- [ ] New templates follow "Adding a new template" above,
      including the registry entry and `CREDITS.md`
- [ ] GDG TMSL and FOF Kolkata templates untouched
- [ ] Gallery still lists every template and search still works

## Accessibility basics

- Interactive elements need a visible `:focus-visible` style.
- Images that carry meaning need alt text; decorative images
  get empty alt text.
- Do not rely on colour alone to convey state.
- Respect `prefers-reduced-motion` for any animation you add.

