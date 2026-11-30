import GdgTmslMemberCard from './gdg-tmsl/GdgTmslMemberCard';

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
