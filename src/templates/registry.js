import GdgTmslMemberCard from './gdg-tmsl/GdgTmslMemberCard';
import FofKolkataAttendeeCard from './fof-kolkata/FofKolkataAttendeeCard';

const FOF_FAVICON =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M50 4C50 4 53 35 85 50C85 50 53 65 50 96C50 96 47 65 15 50C15 50 47 35 50 4Z" fill="#E4EE86" stroke="#5C1B1B" stroke-width="8" stroke-linejoin="round"/></svg>',
  );

const FOF_COVER =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200"><defs><pattern id="c" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#E4EE86"/><rect width="20" height="20" fill="#F3A7C8"/><rect x="20" y="20" width="20" height="20" fill="#F3A7C8"/></pattern></defs><rect width="320" height="200" fill="url(#c)"/><rect x="24" y="20" width="272" height="160" rx="14" fill="#FBF8F2" stroke="#5C1B1B" stroke-width="3"/></svg>',
  );

/*
 * MembersCards template registry.
 *
 * Every card template on the platform is one entry in TEMPLATES:
 * its public path, branding (title, favicon, theme colour), gallery
 * artwork and the component that renders the card page.
 *
 * Adding a template = adding one entry here + its component folder.
 * Nothing else in the app needs to change.
 */

export const PLATFORM = {
  name: 'MembersCards',
  title: 'MembersCards — Member Card Templates for Events & Communities',
  description:
    'Pick a member card template, add your photo, download and share. Card templates for GDG chapters, clubs, fests and fan communities.',
  favicon: '/memberscards-icon.svg',
  faviconType: 'image/svg+xml',
  themeColor: '#2F6BFF',
};

export const TEMPLATES = [
  {
    id: 'gdg-tmsl-membercard',
    event: 'GDG TMSL',
    eventFull: 'Google Developer Groups On Campus — Techno Main Salt Lake',
    name: 'Member Card',
    path: '/GDG-TMSL/membercard',
    title: 'GDG TMSL | Member Card Generator',
    description:
      'Generate your official GDG TMSL Member Showcase Card. Eastern India No. 1 GDG.',
    favicon: '/GDG_Fav_Icon.png',
    faviconType: 'image/png',
    themeColor: '#4285F4',
    cover: '/logos/Pattern.png',
    logo: '/logos/GDG_On_Campus_TMSL.png',
    livePreview: true,
    ratio: 'Portrait card · made for LinkedIn & Instagram posts',
    component: GdgTmslMemberCard,
  },
  {
    id: 'fof-kolkata-makeathon',
    event: 'FOF Kolkata × LEO',
    eventFull: 'Friends of Figma Kolkata × GDG TMSL × LEO — Make-a-Thon',
    name: 'Attendee Card',
    path: '/FOF/LEOxFOF-Kolkata',
    title: 'Make-a-Thon | Get Your Attendee Card',
    description:
      'Create your personalized Make-a-Thon attendee card. Upload your photo, get your event frame, and download it in high quality!',
    favicon: FOF_FAVICON,
    faviconType: 'image/svg+xml',
    themeColor: '#5C1B1B',
    cover: FOF_COVER,
    logo: 'https://raw.githubusercontent.com/Alex-DevDrift/Assets/main/LEOxFOFKol/FOF%20KOL.png',
    livePreview: true,
    ratio: 'Portrait card (4:5) · made for LinkedIn & Instagram posts',
    component: FofKolkataAttendeeCard,
  },
];

/* Paths match case-insensitively so shared links keep working
   however the host typed them; the registry path stays canonical. */
export function findTemplate(pathname) {
  const clean = (pathname || '/').replace(/\/+$/, '') || '/';
  return (
    TEMPLATES.find((t) => t.path.toLowerCase() === clean.toLowerCase()) ||
    null
  );
}
