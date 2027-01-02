# MembersCards

Member card templates for events and communities. A host picks a template, shares its link, and members open it, add their photo, download their card and post it.

Live site: https://memberscards.vercel.app/

If the platform is useful to your community, star it on GitHub — it helps other hosts find it.

The first template on the platform is the GDG TMSL member card. It started as a single page built for Google Developer Groups On Campus, Techno Main Salt Lake, and it is still here in full — same design, same assets — now living at its own address as Template #1.

## How it works

```mermaid
flowchart LR
    A[Visitor opens a template link] --> B[Card page for that event]
    B --> C[Upload or take a photo]
    C --> D[Crop to the card frame]
    D --> E[Download the card as PNG]
    E --> F[Post it on LinkedIn, Instagram, X]
```

Every template has its own page, its own design and its own link, so a host can reshare one link and every member makes their own card from it.

## Routes

| Route | What it is |
| --- | --- |
| `/` | Template gallery — every card template on the platform |
| `/GDG-TMSL/membercard` | GDG TMSL member card (Template #1) |
| `/FOF/LEOxFOF-Kolkata` | FOF Kolkata × GDG TMSL × LEO Make-a-Thon attendee card (Template #2) |
| `/HackNight/participant-card` | HackNight '26 participant card |
| `/WanderLens/member-card` | WanderLens photo-walk member card |
| `/PixelPlay/member-card` | PixelPlay UI/UX design community member card |
| `/SoundCircle/member-card` | SoundCircle open-mic & jam community member card |
| `/ChapterOne/member-card` | Chapter One book club member card |
| `/VeloClub/member-card` | VeloClub cycling club member card |
| `/CheckMate/member-card` | CheckMate chess club member card |
| `/GearWorks/member-card` | GearWorks robotics club member card |
| `/Dance/member-card` | Dance society member card |
| `/EmberTable/member-card` | EmberTable cooking & supper club member card |
| `/StarField/member-card` | StarField astronomy club member card |
| `/LaunchPad/member-card` | LaunchPad startup founders community member card |
| `/CurtainCall/member-card` | CurtainCall theatre & drama society member card |
| `/Esports/member-card` | Esports gaming community member card |
| `/FrostFest/member-card` | FrostFest ’26 winter fest & celebration member card |
| `/ReelHouse/member-card` | ReelHouse film & cinema society member card |
| `/JingleCrew/member-card` | JingleCrew ’26 Christmas crew & carol community member card |
| `/DawnDash/member-card` | DawnDash sunrise running club member card |
| `/StillSpace/member-card` | StillSpace yoga & mindfulness circle member card |
| `/Sketchbook/member-card` | Sketchbook art & sketching society member card |
| `/SproutSociety/member-card` | Sprout Society plant & garden society member card |
| `/Countdown/member-card` | Countdown ’27 New Year celebration member card |
| `/TrailHead/member-card` | TrailHead hiking & trekking club member card |
| `/Saltline/member-card` | Saltline sailing & surf club member card |
| `/PaperFold/member-card` | PaperFold origami society member card |
| `/KilnHouse/member-card` | KilnHouse pottery studio member card |

Template routes follow one pattern: `/<event>/<template>`.

## Templates

| Template | Event | Route | Card |
| --- | --- | --- | --- |
| Member Card | GDG TMSL — Google Developer Groups On Campus, Techno Main Salt Lake | `/GDG-TMSL/membercard` | Portrait, sized for LinkedIn and Instagram posts |
| Attendee Card | Friends of Figma Kolkata × GDG TMSL × LEO — Make-a-Thon | `/FOF/LEOxFOF-Kolkata` | Portrait (4:5), sized for LinkedIn and Instagram posts |
| Participant Card | HackNight '26 — a 24-hour hackathon | `/HackNight/participant-card` | Portrait (4:5), sized for LinkedIn and Instagram posts |
| Member Card | WanderLens Photo Walks — a photography community | `/WanderLens/member-card` | Portrait (4:5), sized for LinkedIn and Instagram posts |
| Member Card | PixelPlay — a UI/UX design community | `/PixelPlay/member-card` | Portrait (4:5), sized for LinkedIn and Instagram posts |
| Member Card | SoundCircle — an open-mic & jam community | `/SoundCircle/member-card` | Portrait (4:5), sized for LinkedIn and Instagram posts |
| Member Card | Chapter One — a book club & reading community | `/ChapterOne/member-card` | Portrait (4:5), sized for LinkedIn and Instagram posts |
| Member Card | VeloClub — a cycling club | `/VeloClub/member-card` | Portrait (4:5), sized for LinkedIn and Instagram posts |
| Member Card | CheckMate — a chess club | `/CheckMate/member-card` | Portrait (4:5), sized for LinkedIn and Instagram posts |
| Member Card | GearWorks — a robotics club | `/GearWorks/member-card` | Portrait (4:5), sized for LinkedIn and Instagram posts |
| Member Card | Dance — a dance society | `/Dance/member-card` | Portrait (4:5), sized for LinkedIn and Instagram posts |
| Member Card | EmberTable — a cooking & supper club | `/EmberTable/member-card` | Portrait (4:5), sized for LinkedIn and Instagram posts |
| Member Card | StarField — an astronomy club | `/StarField/member-card` | Portrait (4:5), sized for LinkedIn and Instagram posts |
| Member Card | LaunchPad — a startup founders community | `/LaunchPad/member-card` | Portrait (4:5), sized for LinkedIn and Instagram posts |
| Member Card | CurtainCall — a theatre & drama society | `/CurtainCall/member-card` | Portrait (4:5), sized for LinkedIn and Instagram posts |
| Member Card | Esports — a gaming community | `/Esports/member-card` | Portrait (4:5), sized for LinkedIn and Instagram posts |
| Member Card | FrostFest ’26 — a winter fest & celebration | `/FrostFest/member-card` | Portrait (4:5), sized for LinkedIn and Instagram posts |
| Member Card | ReelHouse — a film & cinema society | `/ReelHouse/member-card` | Portrait (4:5), sized for LinkedIn and Instagram posts |
| Member Card | JingleCrew ’26 — a Christmas crew & carol community | `/JingleCrew/member-card` | Portrait (4:5), sized for LinkedIn and Instagram posts |
| Member Card | DawnDash — a sunrise running club | `/DawnDash/member-card` | Portrait (4:5), sized for LinkedIn and Instagram posts |
| Member Card | StillSpace — a yoga & mindfulness circle | `/StillSpace/member-card` | Portrait (4:5), sized for LinkedIn and Instagram posts |
| Member Card | Sketchbook — an art & sketching society | `/Sketchbook/member-card` | Portrait (4:5), sized for LinkedIn and Instagram posts |
| Member Card | Sprout Society — a plant & garden society | `/SproutSociety/member-card` | Portrait (4:5), sized for LinkedIn and Instagram posts |
| Member Card | Countdown ’27 — a New Year celebration | `/Countdown/member-card` | Portrait (4:5), sized for LinkedIn and Instagram posts |
| Member Card | TrailHead — a hiking & trekking club | `/TrailHead/member-card` | Portrait (4:5), sized for LinkedIn and Instagram posts |
| Member Card | Saltline — a sailing & surf club | `/Saltline/member-card` | Portrait (4:5), sized for LinkedIn and Instagram posts |
| Member Card | PaperFold — an origami society | `/PaperFold/member-card` | Portrait (4:5), sized for LinkedIn and Instagram posts |
| Member Card | KilnHouse — a pottery studio | `/KilnHouse/member-card` | Portrait (4:5), sized for LinkedIn and Instagram posts |

More templates are added over time. Each one is independent: its own route, favicon, title and design.

## Architecture

The app is a Vite + React single-page app. A small registry drives everything:

```mermaid
flowchart TD
    R[src/templates/registry.js] --> A[App shell — routing]
    A --> G[Gallery home at /]
    A --> T[Template page at its route]
    A --> H[applyHead — title, favicon, theme colour per route]
```

- `src/templates/registry.js` is the single source of truth. One entry per template: id, event name, route, page title, favicon, theme colour, gallery artwork and the component that renders the card page.
- The App shell matches the current URL against the registry. A match renders that template; `/` renders the gallery.
- On every route change, the page head is set from the template's entry, so the browser tab, the shared link preview name and the favicon always belong to the event whose card you are on.

### Identity rules

- The platform has its own favicon slot: `public/memberscards-icon.svg`. It is used on the gallery and as the fallback everywhere.
- A template's favicon belongs to that event only. The GDG icon, for example, appears on GDG TMSL routes and nowhere else.
- A template that does not set a favicon or title falls back to the platform identity — it never inherits another event's.

## Add a new template

1. Create a folder for the card page component, for example `src/templates/<event-slug>/<TemplateName>.jsx`, with any CSS and assets it needs under `public/`.
2. Add one entry to `TEMPLATES` in `src/templates/registry.js`:

```js
{
  id: 'my-event-membercard',
  event: 'My Event',
  eventFull: 'My Event — full community name',
  name: 'Member Card',
  path: '/my-event/membercard',
  title: 'My Event | Member Card Generator',
  description: 'Generate your My Event member showcase card.',
  favicon: '/my-event-icon.png',
  faviconType: 'image/png',
  themeColor: '#4285F4',
  cover: '/logos/my-event-pattern.png',
  logo: '/logos/my-event-logo.png',
  ratio: 'Portrait card · made for LinkedIn & Instagram posts',
  component: MyEventMemberCard,
}
```

3. Run the app and check the gallery card, the template route, the favicon and the title on desktop and phone widths.
4. Open a pull request (see Contributing).

No other file needs to change. The gallery, the routing and the page head all read from the registry.

## Run locally

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
npm run preview  # serve the production build
```

Deployment is on Vercel. `vercel.json` rewrites every route to `index.html` so shared template links open directly; static files in `public/` are served as files.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/App.jsx` | App shell and routing |
| `src/templates/registry.js` | Template registry — the single source of truth |
| `src/templates/gdg-tmsl/` | Template #1: the GDG TMSL member card |
| `src/templates/fof-kolkata/` | Template #2: the FOF Kolkata × LEO Make-a-Thon attendee card |
| `src/pages/GalleryHome.jsx` | Platform home — the template gallery |
| `src/utils/applyHead.js` | Per-route title, favicon and theme colour |
| `src/components/` | Shared card components (frame, cropper, decorations) |
| `public/` | Favicons, logos and card artwork, served as static files |
| `vercel.json` | SPA rewrites for template deep links |

## Contributing

Contributions are welcome — new templates, fixes and improvements to the shared card machinery.

Ground rules:

- Work on a branch and open a pull request. Nothing is pushed straight to `main`.
- One pull request per change: one template, one fix, one feature.
- Do not redesign or delete an existing template. A template is its event's design; improvements to it belong to a discussion with its maintainers first.
- New templates follow the registry pattern above and bring their own favicon and assets. Do not reuse another event's branding or icon.
- Before opening a pull request, run `npm run build` and check your change on desktop and phone widths (390 px is a good test), including the gallery and any route you touched.
- Keep pull request descriptions plain: what changed, why, and how you checked it.

## Tech stack

| Part | Choice |
| --- | --- |
| Framework | React 19 |
| Build tool | Vite 8 |
| Card export | Shared canvas renderer for new templates (PNG at 3x, preview and download drawn from the same artwork); html2canvas only in the two original templates (GDG TMSL, FOF Kolkata) |
| Photo cropping | react-easy-crop |
| Hosting | Vercel |
