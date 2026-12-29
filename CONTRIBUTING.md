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

## Pull request checklist

- [ ] Lint passes (`npm run lint`)
- [ ] Production build passes (`npm run build`)
- [ ] Checked at desktop and phone widths (around 390px and 360px)
- [ ] Keyboard check: every interactive element reachable by Tab
      with a visible focus ring
- [ ] Preview and downloaded card match — what members see is
      what they download
- [ ] New assets are licensed for use, with source noted
- [ ] GDG TMSL and FOF Kolkata templates untouched
- [ ] Gallery still lists every template and search still works

## Accessibility basics

- Interactive elements need a visible `:focus-visible` style.
- Images that carry meaning need alt text; decorative images
  get empty alt text.
- Do not rely on colour alone to convey state.
- Respect `prefers-reduced-motion` for any animation you add.
