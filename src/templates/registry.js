import DanceMemberCard from './dance/DanceMemberCard';
import DANCE_SAMPLE_B64 from './dance/assets/card-sample.webp.b64?raw';
/* Cover is the sample card as a data URI (see cardArt.js for why
   the artwork travels as base64 text). */
const DANCE_SAMPLE = `data:image/webp;base64,${DANCE_SAMPLE_B64.trim()}`;

import SketchbookMemberCard from './sketchbook/SketchbookMemberCard';
import SKETCHBOOK_SAMPLE_B64 from './sketchbook/assets/card-sample.webp.b64?raw';
/* Cover is the sample card as a data URI (see cardArt.js for why
   the artwork travels as base64 text). */
const SKETCHBOOK_SAMPLE = `data:image/webp;base64,${SKETCHBOOK_SAMPLE_B64.trim()}`;

const DANCE_FAVICON =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#1C0A18"/><circle cx="50" cy="50" r="30" fill="none" stroke="#E83E6B" stroke-width="6"/><text x="50" y="66" font-family="Arial, sans-serif" font-size="40" font-weight="bold" fill="#FFF6EC" text-anchor="middle">D</text></svg>',
  );

const DANCE_LOGO =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#1C0A18"/><circle cx="50" cy="50" r="30" fill="none" stroke="#E83E6B" stroke-width="6"/><text x="50" y="66" font-family="Arial, sans-serif" font-size="40" font-weight="bold" fill="#FFF6EC" text-anchor="middle">D</text></svg>',
  );

const SKETCHBOOK_FAVICON =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#FBF6EC"/><rect x="5" y="5" width="90" height="90" rx="14" fill="none" stroke="#23201B" stroke-width="3"/><text x="50" y="68" font-family="Georgia, serif" font-size="52" fill="#23201B" text-anchor="middle">S</text><path d="M28,78 L72,78" stroke="#C8442C" stroke-width="4"/></svg>',
  );

const SKETCHBOOK_LOGO =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#FBF6EC"/><rect x="5" y="5" width="90" height="90" rx="14" fill="none" stroke="#23201B" stroke-width="3"/><text x="50" y="68" font-family="Georgia, serif" font-size="52" fill="#23201B" text-anchor="middle">S</text><path d="M28,78 L72,78" stroke="#C8442C" stroke-width="4"/></svg>',
  );

import SaltlineMemberCard from './saltline/SaltlineMemberCard';
import SALTLINE_SAMPLE_B64 from './saltline/assets/card-sample.webp.b64?raw';
const SALTLINE_SAMPLE = `data:image/webp;base64,${SALTLINE_SAMPLE_B64.trim()}`;

const SALTLINE_FAVICON =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#0B2A3C"/><circle cx="50" cy="42" r="24" fill="none" stroke="#FF6B4A" stroke-width="6"/><path d="M14,78 q12,-10 24,0 t24,0 t24,0" fill="none" stroke="#14919B" stroke-width="6" stroke-linecap="round"/></svg>',
  );

const SALTLINE_LOGO =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#0B2A3C"/><circle cx="50" cy="42" r="24" fill="none" stroke="#FF6B4A" stroke-width="6"/><path d="M14,78 q12,-10 24,0 t24,0 t24,0" fill="none" stroke="#14919B" stroke-width="6" stroke-linecap="round"/></svg>',
  );

import PaperFoldMemberCard from './paperfold/PaperFoldMemberCard';
import PAPERFOLD_SAMPLE_B64 from './paperfold/assets/card-sample.webp.b64?raw';
const PAPERFOLD_SAMPLE = `data:image/webp;base64,${PAPERFOLD_SAMPLE_B64.trim()}`;

const PAPERFOLD_FAVICON =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#EEF1F1"/><path d="M50,14 L86,50 L50,86 L14,50 Z" fill="none" stroke="#20262A" stroke-width="6"/><circle cx="50" cy="50" r="7" fill="#D64533"/></svg>',
  );

const PAPERFOLD_LOGO =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#EEF1F1"/><path d="M50,14 L86,50 L50,86 L14,50 Z" fill="none" stroke="#20262A" stroke-width="6"/><circle cx="50" cy="50" r="7" fill="#D64533"/></svg>',
  );

import KilnHouseMemberCard from './kilnhouse/KilnHouseMemberCard';
import KILNHOUSE_SAMPLE_B64 from './kilnhouse/assets/card-sample.webp.b64?raw';
const KILNHOUSE_SAMPLE = `data:image/webp;base64,${KILNHOUSE_SAMPLE_B64.trim()}`;

const KILNHOUSE_FAVICON =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#F7EFE3"/><path d="M28,82 L28,46 A22,22 0 0 1 72,46 L72,82 Z" fill="none" stroke="#B4552D" stroke-width="6"/><circle cx="50" cy="64" r="7" fill="#3B2416"/></svg>',
  );

const KILNHOUSE_LOGO =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#F7EFE3"/><path d="M28,82 L28,46 A22,22 0 0 1 72,46 L72,82 Z" fill="none" stroke="#B4552D" stroke-width="6"/><circle cx="50" cy="64" r="7" fill="#3B2416"/></svg>',
  );

import GdgTmslMemberCard from './gdg-tmsl/GdgTmslMemberCard';
import FofKolkataAttendeeCard from './fof-kolkata/FofKolkataAttendeeCard';
import HackNightParticipantCard from './hacknight/HackNightParticipantCard';
import WanderLensMemberCard from './wanderlens/WanderLensMemberCard';
import SoundCircleMemberCard from './soundcircle/SoundCircleMemberCard';
import SOUNDCIRCLE_SAMPLE_B64 from './soundcircle/assets/card-sample.webp.b64?raw';
/* Cover is the sample card as a data URI (see cardArt.js for why
   the artwork travels as base64 text). */
const SOUNDCIRCLE_SAMPLE = `data:image/webp;base64,${SOUNDCIRCLE_SAMPLE_B64.trim()}`;

const SOUNDCIRCLE_FAVICON =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#1B1035"/><circle cx="50" cy="50" r="30" fill="none" stroke="#FFF6E8" stroke-width="6"/><circle cx="50" cy="50" r="12" fill="#FF4D8D"/><circle cx="50" cy="50" r="3" fill="#FFF6E8"/></svg>',
  );

const SOUNDCIRCLE_LOGO =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#1B1035"/><circle cx="50" cy="50" r="30" fill="none" stroke="#FFF6E8" stroke-width="6"/><circle cx="50" cy="50" r="12" fill="#FF4D8D"/><circle cx="50" cy="50" r="3" fill="#FFF6E8"/></svg>',
  );

import PixelPlayMemberCard from './pixelplay/PixelPlayMemberCard';
import PIXELPLAY_SAMPLE_B64 from './pixelplay/assets/card-sample.webp.b64?raw';
/* Cover is the sample card as a data URI (see cardArt.js for why
   the artwork travels as base64 text). */
const PIXELPLAY_SAMPLE = `data:image/webp;base64,${PIXELPLAY_SAMPLE_B64.trim()}`;

const PIXELPLAY_FAVICON =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="14" fill="#F4EFE4"/><circle cx="28" cy="28" r="22" fill="#E8442E"/><circle cx="74" cy="72" r="18" fill="#2456E6"/><rect x="62" y="12" width="24" height="24" fill="#F2B705"/></svg>',
  );

const PIXELPLAY_LOGO =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="14" fill="#F4EFE4"/><circle cx="28" cy="28" r="22" fill="#E8442E"/><circle cx="74" cy="72" r="18" fill="#2456E6"/><rect x="62" y="12" width="24" height="24" fill="#F2B705"/></svg>',
  );

import ChapterOneMemberCard from './chapterone/ChapterOneMemberCard';
import CHAPTERONE_SAMPLE_B64 from './chapterone/assets/card-sample.webp.b64?raw';
/* Cover is the sample card as a data URI (see cardArt.js for why
   the artwork travels as base64 text). */
const CHAPTERONE_SAMPLE = `data:image/webp;base64,${CHAPTERONE_SAMPLE_B64.trim()}`;

import CheckMateMemberCard from './checkmate/CheckMateMemberCard';
import CHECKMATE_SAMPLE_B64 from './checkmate/assets/card-sample.webp.b64?raw';
/* Cover is the sample card as a data URI (see cardArt.js for why
   the artwork travels as base64 text). */
const CHECKMATE_SAMPLE = `data:image/webp;base64,${CHECKMATE_SAMPLE_B64.trim()}`;

const CHECKMATE_FAVICON =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#F5F1E8"/><rect x="26" y="26" width="48" height="48" fill="#FFFFFF" stroke="#111111" stroke-width="3"/><g fill="#111111"><rect x="26" y="26" width="12" height="12"/><rect x="50" y="26" width="12" height="12"/><rect x="38" y="38" width="12" height="12"/><rect x="62" y="38" width="12" height="12"/><rect x="26" y="50" width="12" height="12"/><rect x="50" y="50" width="12" height="12"/><rect x="38" y="62" width="12" height="12"/><rect x="62" y="62" width="12" height="12"/></g></svg>',
  );

const CHECKMATE_LOGO =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#F5F1E8"/><rect x="26" y="26" width="48" height="48" fill="#FFFFFF" stroke="#111111" stroke-width="3"/><g fill="#111111"><rect x="26" y="26" width="12" height="12"/><rect x="50" y="26" width="12" height="12"/><rect x="38" y="38" width="12" height="12"/><rect x="62" y="38" width="12" height="12"/><rect x="26" y="50" width="12" height="12"/><rect x="50" y="50" width="12" height="12"/><rect x="38" y="62" width="12" height="12"/><rect x="62" y="62" width="12" height="12"/></g></svg>',
  );

import GearWorksMemberCard from './gearworks/GearWorksMemberCard';
import GEARWORKS_SAMPLE_B64 from './gearworks/assets/card-sample.webp.b64?raw';
/* Cover is the sample card as a data URI (see cardArt.js for why
   the artwork travels as base64 text). */
const GEARWORKS_SAMPLE = `data:image/webp;base64,${GEARWORKS_SAMPLE_B64.trim()}`;

const GEARWORKS_FAVICON =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#0E2A47"/><g fill="none" stroke="#FF6B1A" stroke-width="6"><circle cx="50" cy="50" r="22"/><circle cx="50" cy="50" r="8"/></g><g fill="#FF6B1A"><rect x="46" y="12" width="8" height="12"/><rect x="46" y="12" width="8" height="12" transform="rotate(45 50 50)"/><rect x="46" y="12" width="8" height="12" transform="rotate(90 50 50)"/><rect x="46" y="12" width="8" height="12" transform="rotate(135 50 50)"/><rect x="46" y="12" width="8" height="12" transform="rotate(180 50 50)"/><rect x="46" y="12" width="8" height="12" transform="rotate(225 50 50)"/><rect x="46" y="12" width="8" height="12" transform="rotate(270 50 50)"/><rect x="46" y="12" width="8" height="12" transform="rotate(315 50 50)"/></g></svg>',
  );

const GEARWORKS_LOGO =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#0E2A47"/><g fill="none" stroke="#FF6B1A" stroke-width="6"><circle cx="50" cy="50" r="22"/><circle cx="50" cy="50" r="8"/></g><g fill="#FF6B1A"><rect x="46" y="12" width="8" height="12"/><rect x="46" y="12" width="8" height="12" transform="rotate(45 50 50)"/><rect x="46" y="12" width="8" height="12" transform="rotate(90 50 50)"/><rect x="46" y="12" width="8" height="12" transform="rotate(135 50 50)"/><rect x="46" y="12" width="8" height="12" transform="rotate(180 50 50)"/><rect x="46" y="12" width="8" height="12" transform="rotate(225 50 50)"/><rect x="46" y="12" width="8" height="12" transform="rotate(270 50 50)"/><rect x="46" y="12" width="8" height="12" transform="rotate(315 50 50)"/></g></svg>',
  );

import VeloClubMemberCard from './veloclub/VeloClubMemberCard';
import VELOCLUB_SAMPLE_B64 from './veloclub/assets/card-sample.webp.b64?raw';
/* Cover is the sample card as a data URI (see cardArt.js for why
   the artwork travels as base64 text). */
const VELOCLUB_SAMPLE = `data:image/webp;base64,${VELOCLUB_SAMPLE_B64.trim()}`;

import TrailHeadMemberCard from './trailhead/TrailHeadMemberCard';
import TRAILHEAD_SAMPLE_B64 from './trailhead/assets/card-sample.webp.b64?raw';
/* Cover is the sample card as a data URI (see cardArt.js for why
   the artwork travels as base64 text). */
const TRAILHEAD_SAMPLE = `data:image/webp;base64,${TRAILHEAD_SAMPLE_B64.trim()}`;

const VELOCLUB_FAVICON =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#F7F3EA"/><circle cx="50" cy="50" r="30" fill="#F45D01"/><text x="50" y="66" font-family="Arial, sans-serif" font-size="40" font-weight="bold" fill="#F7F3EA" text-anchor="middle">V</text></svg>',
  );

const VELOCLUB_LOGO =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#F7F3EA"/><circle cx="50" cy="50" r="30" fill="#F45D01"/><text x="50" y="66" font-family="Arial, sans-serif" font-size="40" font-weight="bold" fill="#F7F3EA" text-anchor="middle">V</text></svg>',
  );

const TRAILHEAD_FAVICON =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#22392E"/><circle cx="70" cy="28" r="7" fill="#F2EAD8"/><path d="M14 80 L50 26 L86 80 Z" fill="#E8873A"/><path d="M38 44 L50 26 L62 44 L54 44 L50 38 L46 44 Z" fill="#F2EAD8"/></svg>',
  );

const TRAILHEAD_LOGO =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#22392E"/><circle cx="70" cy="28" r="7" fill="#F2EAD8"/><path d="M14 80 L50 26 L86 80 Z" fill="#E8873A"/><path d="M38 44 L50 26 L62 44 L54 44 L50 38 L46 44 Z" fill="#F2EAD8"/></svg>',
  );

import EmberTableMemberCard from './embertable/EmberTableMemberCard';
import EMBERTABLE_SAMPLE_B64 from './embertable/assets/card-sample.webp.b64?raw';
/* Cover is the sample card as a data URI (see cardArt.js for why
   the artwork travels as base64 text). */
const EMBERTABLE_SAMPLE = `data:image/webp;base64,${EMBERTABLE_SAMPLE_B64.trim()}`;

const EMBERTABLE_FAVICON =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#F8F0E4"/><path d="M50 80 C39 67 37 52 45 39 C47 47 52 51 54 57 C59 51 61 44 59 35 C70 46 73 63 66 74 C63 79 56 81 50 80 Z" fill="#D9502E"/><path d="M50 74 C45 67 45 58 50 51 C52 56 55 58 55 63 C58 60 58 55 57 51 C62 57 62 66 59 71 C57 74 53 75 50 74 Z" fill="#F8F0E4"/></svg>',
  );

const EMBERTABLE_LOGO =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#F8F0E4"/><path d="M50 80 C39 67 37 52 45 39 C47 47 52 51 54 57 C59 51 61 44 59 35 C70 46 73 63 66 74 C63 79 56 81 50 80 Z" fill="#D9502E"/><path d="M50 74 C45 67 45 58 50 51 C52 56 55 58 55 63 C58 60 58 55 57 51 C62 57 62 66 59 71 C57 74 53 75 50 74 Z" fill="#F8F0E4"/></svg>',
  );

import StarFieldMemberCard from './starfield/StarFieldMemberCard';
import STARFIELD_SAMPLE_B64 from './starfield/assets/card-sample.webp.b64?raw';
/* Cover is the sample card as a data URI (see cardArt.js for why
   the artwork travels as base64 text). */
const STARFIELD_SAMPLE = `data:image/webp;base64,${STARFIELD_SAMPLE_B64.trim()}`;

import CurtainCallMemberCard from './curtaincall/CurtainCallMemberCard';
import CURTAINCALL_SAMPLE_B64 from './curtaincall/assets/card-sample.webp.b64?raw';
/* Cover is the sample card as a data URI (see cardArt.js for why
   the artwork travels as base64 text). */
const CURTAINCALL_SAMPLE = `data:image/webp;base64,${CURTAINCALL_SAMPLE_B64.trim()}`;

import LaunchPadMemberCard from './launchpad/LaunchPadMemberCard';
import LAUNCHPAD_SAMPLE_B64 from './launchpad/assets/card-sample.webp.b64?raw';
/* Cover is the sample card as a data URI (see cardArt.js for why
   the artwork travels as base64 text). */
const LAUNCHPAD_SAMPLE = `data:image/webp;base64,${LAUNCHPAD_SAMPLE_B64.trim()}`;

import EsportsMemberCard from './esports/EsportsMemberCard';
import ESPORTS_SAMPLE_B64 from './esports/assets/card-sample.webp.b64?raw';
/* Cover is the sample card as a data URI (see cardArt.js for why
   the artwork travels as base64 text). */
const ESPORTS_SAMPLE = `data:image/webp;base64,${ESPORTS_SAMPLE_B64.trim()}`;

import CountdownMemberCard from './countdown/CountdownMemberCard';
import COUNTDOWN_SAMPLE_B64 from './countdown/assets/card-sample.webp.b64?raw';
/* Cover is the sample card as a data URI (see cardArt.js for why
   the artwork travels as base64 text). */
const COUNTDOWN_SAMPLE = `data:image/webp;base64,${COUNTDOWN_SAMPLE_B64.trim()}`;

import FrostFestMemberCard from './frostfest/FrostFestMemberCard';
import FROSTFEST_SAMPLE_B64 from './frostfest/assets/card-sample.webp.b64?raw';
/* Cover is the sample card as a data URI (see cardArt.js for why
   the artwork travels as base64 text). */
const FROSTFEST_SAMPLE = `data:image/webp;base64,${FROSTFEST_SAMPLE_B64.trim()}`;

import JingleCrewMemberCard from './jinglecrew/JingleCrewMemberCard';
import JINGLECREW_SAMPLE_B64 from './jinglecrew/assets/card-sample.webp.b64?raw';
/* Cover is the sample card as a data URI (see cardArt.js for why
   the artwork travels as base64 text). */
const JINGLECREW_SAMPLE = `data:image/webp;base64,${JINGLECREW_SAMPLE_B64.trim()}`;

import ReelHouseMemberCard from './reelhouse/ReelHouseMemberCard';
import REELHOUSE_SAMPLE_B64 from './reelhouse/assets/card-sample.webp.b64?raw';
/* Cover is the sample card as a data URI (see cardArt.js for why
   the artwork travels as base64 text). */
const REELHOUSE_SAMPLE = `data:image/webp;base64,${REELHOUSE_SAMPLE_B64.trim()}`;

import DawnDashMemberCard from './dawndash/DawnDashMemberCard';
import DAWNDASH_SAMPLE_B64 from './dawndash/assets/card-sample.webp.b64?raw';
/* Cover is the sample card as a data URI (see cardArt.js for why
   the artwork travels as base64 text). */
const DAWNDASH_SAMPLE = `data:image/webp;base64,${DAWNDASH_SAMPLE_B64.trim()}`;

import StillSpaceMemberCard from './stillspace/StillSpaceMemberCard';
import STILLSPACE_SAMPLE_B64 from './stillspace/assets/card-sample.webp.b64?raw';
/* Cover is the sample card as a data URI (see cardArt.js for why
   the artwork travels as base64 text). */
const STILLSPACE_SAMPLE = `data:image/webp;base64,${STILLSPACE_SAMPLE_B64.trim()}`;

import SproutSocietyMemberCard from './sproutsociety/SproutSocietyMemberCard';
import SPROUTSOCIETY_SAMPLE_B64 from './sproutsociety/assets/card-sample.webp.b64?raw';
const SPROUTSOCIETY_SAMPLE = `data:image/webp;base64,${SPROUTSOCIETY_SAMPLE_B64.trim()}`;

const SPROUTSOCIETY_FAVICON =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#F7F3E6"/><path d="M50,84 V50" stroke="#1E4634" stroke-width="6" stroke-linecap="round"/><path d="M50,50 C34,48 24,36 24,20 C40,22 50,34 50,50 Z" fill="#7A9B6D"/><path d="M50,42 C62,32 72,30 82,34 C78,48 64,54 50,42 Z" fill="#1E4634"/></svg>',
  );

const SPROUTSOCIETY_LOGO =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#F7F3E6"/><path d="M50,84 V50" stroke="#1E4634" stroke-width="6" stroke-linecap="round"/><path d="M50,50 C34,48 24,36 24,20 C40,22 50,34 50,50 Z" fill="#7A9B6D"/><path d="M50,42 C62,32 72,30 82,34 C78,48 64,54 50,42 Z" fill="#1E4634"/></svg>',
  );

const STARFIELD_FAVICON =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#0B1026"/><g fill="#E8B84B"><circle cx="30" cy="32" r="4"/><circle cx="52" cy="22" r="3"/><circle cx="70" cy="36" r="4"/><circle cx="38" cy="58" r="3"/><circle cx="62" cy="62" r="4"/></g><g stroke="#E8B84B" stroke-width="2" opacity="0.7"><polyline points="30,32 52,22 70,36" fill="none"/><polyline points="38,58 62,62" fill="none"/></g></svg>',
  );

const STARFIELD_LOGO =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#0B1026"/><g fill="#E8B84B"><circle cx="30" cy="32" r="4"/><circle cx="52" cy="22" r="3"/><circle cx="70" cy="36" r="4"/><circle cx="38" cy="58" r="3"/><circle cx="62" cy="62" r="4"/></g><g stroke="#E8B84B" stroke-width="2" opacity="0.7"><polyline points="30,32 52,22 70,36" fill="none"/><polyline points="38,58 62,62" fill="none"/></g></svg>',
  );

const CURTAINCALL_FAVICON =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#4A0E18"/><path d="M28 78 V52 A22 22 0 0 1 72 52 V78" fill="none" stroke="#D9A441" stroke-width="5"/><line x1="28" y1="78" x2="72" y2="78" stroke="#D9A441" stroke-width="5"/><circle cx="50" cy="30" r="4" fill="#D9A441"/></svg>',
  );

const CURTAINCALL_LOGO =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#4A0E18"/><path d="M28 78 V52 A22 22 0 0 1 72 52 V78" fill="none" stroke="#D9A441" stroke-width="5"/><line x1="28" y1="78" x2="72" y2="78" stroke="#D9A441" stroke-width="5"/><circle cx="50" cy="30" r="4" fill="#D9A441"/></svg>',
  );

const LAUNCHPAD_FAVICON =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#141B33"/><path d="M50 16 C60 28 64 42 64 54 L56 54 L56 64 L50 58 L44 64 L44 54 L36 54 C36 42 40 28 50 16 Z" fill="#F5A623"/><circle cx="50" cy="38" r="6" fill="#141B33"/><circle cx="50" cy="72" r="4" fill="#F5A623"/></svg>',
  );

const LAUNCHPAD_LOGO =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#141B33"/><path d="M50 16 C60 28 64 42 64 54 L56 54 L56 64 L50 58 L44 64 L44 54 L36 54 C36 42 40 28 50 16 Z" fill="#F5A623"/><circle cx="50" cy="38" r="6" fill="#141B33"/><circle cx="50" cy="72" r="4" fill="#F5A623"/></svg>',
  );

const ESPORTS_FAVICON =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#0A0E1A"/><circle cx="50" cy="50" r="30" fill="none" stroke="#00FF88" stroke-width="6"/><text x="50" y="66" font-family="Arial, sans-serif" font-size="40" font-weight="bold" fill="#F2F7FF" text-anchor="middle">E</text></svg>',
  );

const ESPORTS_LOGO =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#0A0E1A"/><circle cx="50" cy="50" r="30" fill="none" stroke="#00FF88" stroke-width="6"/><text x="50" y="66" font-family="Arial, sans-serif" font-size="40" font-weight="bold" fill="#F2F7FF" text-anchor="middle">E</text></svg>',
  );

const COUNTDOWN_FAVICON =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#0E1030"/><path d="M50 12 L53.5 22.5 L64 26 L53.5 29.5 L50 40 L46.5 29.5 L36 26 L46.5 22.5 Z" fill="#E8B84B"/><text x="50" y="72" font-family="Arial, sans-serif" font-size="34" font-weight="bold" fill="#E8B84B" text-anchor="middle">27</text></svg>',
  );

const COUNTDOWN_LOGO =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#0E1030"/><path d="M50 12 L53.5 22.5 L64 26 L53.5 29.5 L50 40 L46.5 29.5 L36 26 L46.5 22.5 Z" fill="#E8B84B"/><text x="50" y="72" font-family="Arial, sans-serif" font-size="34" font-weight="bold" fill="#E8B84B" text-anchor="middle">27</text></svg>',
  );


const FROSTFEST_FAVICON =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#0F3D2E"/><g stroke="#FFF8EC" stroke-width="5" stroke-linecap="round"><line x1="50" y1="26" x2="50" y2="74"/><line x1="29" y1="38" x2="71" y2="62"/><line x1="29" y1="62" x2="71" y2="38"/></g><circle cx="50" cy="50" r="6" fill="#E8B84B"/></svg>',
  );

const FROSTFEST_LOGO =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#0F3D2E"/><g stroke="#FFF8EC" stroke-width="5" stroke-linecap="round"><line x1="50" y1="26" x2="50" y2="74"/><line x1="29" y1="38" x2="71" y2="62"/><line x1="29" y1="62" x2="71" y2="38"/></g><circle cx="50" cy="50" r="6" fill="#E8B84B"/></svg>',
  );


const JINGLECREW_FAVICON =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#7A1E22"/><circle cx="50" cy="58" r="22" fill="#E8B84B"/><circle cx="50" cy="58" r="22" fill="none" stroke="#FFF6E8" stroke-width="2" opacity="0.6"/><rect x="44" y="28" width="12" height="8" rx="2" fill="#E8B84B"/><circle cx="50" cy="24" r="4" fill="none" stroke="#E8B84B" stroke-width="3"/></svg>',
  );

const JINGLECREW_LOGO =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#7A1E22"/><circle cx="50" cy="58" r="22" fill="#E8B84B"/><circle cx="50" cy="58" r="22" fill="none" stroke="#FFF6E8" stroke-width="2" opacity="0.6"/><rect x="44" y="28" width="12" height="8" rx="2" fill="#E8B84B"/><circle cx="50" cy="24" r="4" fill="none" stroke="#E8B84B" stroke-width="3"/></svg>',
  );

const REELHOUSE_FAVICON =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#171310"/><circle cx="50" cy="50" r="28" fill="none" stroke="#F5A623" stroke-width="6"/><g fill="#F5A623"><circle cx="50" cy="32" r="5"/><circle cx="68" cy="50" r="5"/><circle cx="50" cy="68" r="5"/><circle cx="32" cy="50" r="5"/></g><circle cx="50" cy="50" r="5" fill="#FFF6E8"/></svg>',
  );

const REELHOUSE_LOGO =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#171310"/><circle cx="50" cy="50" r="28" fill="none" stroke="#F5A623" stroke-width="6"/><g fill="#F5A623"><circle cx="50" cy="32" r="5"/><circle cx="68" cy="50" r="5"/><circle cx="50" cy="68" r="5"/><circle cx="32" cy="50" r="5"/></g><circle cx="50" cy="50" r="5" fill="#FFF6E8"/></svg>',
  );

const DAWNDASH_FAVICON =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#1B2340"/><circle cx="50" cy="42" r="11" fill="#F6E8D8"/><path d="M18 80 A32 32 0 0 1 82 80 Z" fill="#FF6B4A"/><line x1="24" y1="66" x2="76" y2="66" stroke="#1B2340" stroke-width="3"/></svg>',
  );

const DAWNDASH_LOGO =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#1B2340"/><circle cx="50" cy="42" r="11" fill="#F6E8D8"/><path d="M18 80 A32 32 0 0 1 82 80 Z" fill="#FF6B4A"/><line x1="24" y1="66" x2="76" y2="66" stroke="#1B2340" stroke-width="3"/></svg>',
  );

const STILLSPACE_FAVICON =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#33402F"/><path d="M50 62 C45 52 45 42 50 36 C55 42 55 52 50 62 Z" fill="#F2EBDD"/><path d="M50 62 Q38 54 36 44 Q46 48 50 62 Z" fill="#F2EBDD"/><path d="M50 62 Q62 54 64 44 Q54 48 50 62 Z" fill="#F2EBDD"/><circle cx="50" cy="72" r="3" fill="#C97B4A"/></svg>',
  );

const STILLSPACE_LOGO =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#33402F"/><path d="M50 62 C45 52 45 42 50 36 C55 42 55 52 50 62 Z" fill="#F2EBDD"/><path d="M50 62 Q38 54 36 44 Q46 48 50 62 Z" fill="#F2EBDD"/><path d="M50 62 Q62 54 64 44 Q54 48 50 62 Z" fill="#F2EBDD"/><circle cx="50" cy="72" r="3" fill="#C97B4A"/></svg>',
  );const CHAPTERONE_FAVICON =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#1E3A2F"/><path d="M50 30 C40 22 28 22 20 26 L20 74 C28 70 40 70 50 78 C60 70 72 70 80 74 L80 26 C72 22 60 22 50 30 Z" fill="none" stroke="#C9A227" stroke-width="5" stroke-linejoin="round"/><line x1="50" y1="30" x2="50" y2="78" stroke="#C9A227" stroke-width="4"/></svg>',
  );

const CHAPTERONE_LOGO =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#1E3A2F"/><path d="M50 30 C40 22 28 22 20 26 L20 74 C28 70 40 70 50 78 C60 70 72 70 80 74 L80 26 C72 22 60 22 50 30 Z" fill="none" stroke="#C9A227" stroke-width="5" stroke-linejoin="round"/><line x1="50" y1="30" x2="50" y2="78" stroke="#C9A227" stroke-width="4"/></svg>',
  );

const WANDERLENS_FAVICON =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="14" fill="#F7F2E9"/><rect x="5" y="5" width="90" height="90" rx="10" fill="none" stroke="#2B2620" stroke-width="3"/><text x="50" y="68" font-family="Georgia, serif" font-size="52" fill="#8A6D3B" text-anchor="middle">W</text></svg>',
  );

const WANDERLENS_LOGO =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="14" fill="#F7F2E9"/><rect x="5" y="5" width="90" height="90" rx="10" fill="none" stroke="#2B2620" stroke-width="3"/><text x="50" y="68" font-family="Georgia, serif" font-size="52" fill="#8A6D3B" text-anchor="middle">W</text></svg>',
  );

const WANDERLENS_COVER =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200"><rect width="320" height="200" fill="#F7F2E9"/><rect x="18" y="0" width="30" height="200" fill="#211D17"/><g fill="#EFE7D6"><rect x="26" y="10" width="14" height="11" rx="2"/><rect x="26" y="36" width="14" height="11" rx="2"/><rect x="26" y="62" width="14" height="11" rx="2"/><rect x="26" y="88" width="14" height="11" rx="2"/><rect x="26" y="114" width="14" height="11" rx="2"/><rect x="26" y="140" width="14" height="11" rx="2"/><rect x="26" y="166" width="14" height="11" rx="2"/></g><rect x="72" y="24" width="224" height="152" fill="#FFFDF7" stroke="#2B2620" stroke-width="1.5"/><text x="184" y="86" font-family="Georgia, serif" font-size="44" fill="#8A6D3B" text-anchor="middle">W</text><rect x="124" y="106" width="120" height="5" rx="2.5" fill="#2B2620" fill-opacity="0.65"/><rect x="142" y="122" width="84" height="5" rx="2.5" fill="#6B7250" fill-opacity="0.6"/><rect x="104" y="146" width="160" height="1.5" fill="#2B2620"/></svg>',
  );

const HACKNIGHT_FAVICON =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#070B08"/><text x="50" y="66" font-family="monospace" font-size="40" font-weight="bold" fill="#33FF66" text-anchor="middle">&gt;_</text></svg>',
  );

const HACKNIGHT_LOGO =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#070B08"/><text x="50" y="66" font-family="monospace" font-size="40" font-weight="bold" fill="#33FF66" text-anchor="middle">&gt;_</text></svg>',
  );

const HACKNIGHT_COVER =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200"><defs><pattern id="g" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="#33FF66" stroke-opacity="0.14"/></pattern></defs><rect width="320" height="200" fill="#070B08"/><rect width="320" height="200" fill="url(#g)"/><rect x="86" y="22" width="148" height="156" rx="8" fill="#0B120C" stroke="#2E7D46" stroke-width="2"/><text x="160" y="86" font-family="monospace" font-size="34" font-weight="bold" fill="#33FF66" text-anchor="middle">&gt;_</text><rect x="112" y="106" width="96" height="7" rx="3.5" fill="#33FF66" fill-opacity="0.55"/><rect x="126" y="124" width="68" height="7" rx="3.5" fill="#FFB000" fill-opacity="0.75"/><rect x="118" y="142" width="84" height="7" rx="3.5" fill="#33FF66" fill-opacity="0.3"/></svg>',
  );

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
    id: 'dance-membercard',
    event: 'Dance',
    eventFull: 'Dance — a dance society',
    name: 'Member Card',
    path: '/Dance/member-card',
    title: 'Dance | Member Card Generator',
    description:
      'Create your Dance society member card. Add your photo, name and dance style, and download it in high quality!',
    favicon: DANCE_FAVICON,
    faviconType: 'image/svg+xml',
    themeColor: '#1C0A18',
    cover: DANCE_SAMPLE,
    logo: DANCE_LOGO,
    livePreview: true,
    ratio: 'Portrait card (4:5) · made for LinkedIn & Instagram posts',
    component: DanceMemberCard,
  },
  {
    id: 'saltline-membercard',
    event: 'Saltline',
    eventFull: 'Saltline — a sailing & surf club',
    name: 'Member Card',
    path: '/Saltline/member-card',
    title: 'Saltline | Member Card Generator',
    description:
      'Create your Saltline sailing & surf club member card. Add your photo, name and crew role, and download it in high quality!',
    favicon: SALTLINE_FAVICON,
    faviconType: 'image/svg+xml',
    themeColor: '#0B2A3C',
    cover: SALTLINE_SAMPLE,
    logo: SALTLINE_LOGO,
    livePreview: true,
    ratio: 'Portrait card (4:5) · made for LinkedIn & Instagram posts',
    component: SaltlineMemberCard,
  },
  {
    id: 'paperfold-membercard',
    event: 'PaperFold',
    eventFull: 'PaperFold — an origami society',
    name: 'Member Card',
    path: '/PaperFold/member-card',
    title: 'PaperFold | Member Card Generator',
    description:
      'Create your PaperFold origami society member card. Add your photo, name and fold title, and download it in high quality!',
    favicon: PAPERFOLD_FAVICON,
    faviconType: 'image/svg+xml',
    themeColor: '#20262A',
    cover: PAPERFOLD_SAMPLE,
    logo: PAPERFOLD_LOGO,
    livePreview: true,
    ratio: 'Portrait card (4:5) · made for LinkedIn & Instagram posts',
    component: PaperFoldMemberCard,
  },
  {
    id: 'kilnhouse-membercard',
    event: 'KilnHouse',
    eventFull: 'KilnHouse — a pottery studio',
    name: 'Member Card',
    path: '/KilnHouse/member-card',
    title: 'KilnHouse | Member Card Generator',
    description:
      'Create your KilnHouse pottery studio member card. Add your photo, name and studio role, and download it in high quality!',
    favicon: KILNHOUSE_FAVICON,
    faviconType: 'image/svg+xml',
    themeColor: '#3B2416',
    cover: KILNHOUSE_SAMPLE,
    logo: KILNHOUSE_LOGO,
    livePreview: true,
    ratio: 'Portrait card (4:5) · made for LinkedIn & Instagram posts',
    component: KilnHouseMemberCard,
  },
  {
    id: 'sketchbook-membercard',
    event: 'Sketchbook',
    eventFull: 'Sketchbook — an art & sketching society',
    name: 'Member Card',
    path: '/Sketchbook/member-card',
    title: 'Sketchbook | Member Card Generator',
    description:
      'Create your Sketchbook art & sketching society member card. Add your photo, name and medium, and download it in high quality!',
    favicon: SKETCHBOOK_FAVICON,
    faviconType: 'image/svg+xml',
    themeColor: '#23201B',
    cover: SKETCHBOOK_SAMPLE,
    logo: SKETCHBOOK_LOGO,
    livePreview: true,
    ratio: 'Portrait card (4:5) · made for LinkedIn & Instagram posts',
    component: SketchbookMemberCard,
  },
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
    logo: 'https://raw.githubusercontent.com/Alex-DevDrift/Assets/main/memberscards/fof-kolkata/FOF%20KOL.webp',
    livePreview: true,
    ratio: 'Portrait card (4:5) · made for LinkedIn & Instagram posts',
    component: FofKolkataAttendeeCard,
  },
  {
    id: 'hacknight-participant',
    event: 'HackNight ’26',
    eventFull: 'HackNight ’26 — a 24-hour hackathon',
    name: 'Participant Card',
    path: '/HackNight/participant-card',
    title: 'HackNight ’26 | Participant Card Generator',
    description:
      'Create your HackNight ’26 participant card. Add your photo, name and team, and download it in high quality!',
    favicon: HACKNIGHT_FAVICON,
    faviconType: 'image/svg+xml',
    themeColor: '#070B08',
    cover: HACKNIGHT_COVER,
    logo: HACKNIGHT_LOGO,
    livePreview: true,
    ratio: 'Portrait card (4:5) · made for LinkedIn & Instagram posts',
    component: HackNightParticipantCard,
  },
  {
    id: 'wanderlens-membercard',
    event: 'WanderLens',
    eventFull: 'WanderLens Photo Walks — a photography community',
    name: 'Member Card',
    path: '/WanderLens/member-card',
    title: 'WanderLens | Member Card Generator',
    description:
      'Create your WanderLens Photo Walks member card. Add your photo, name and chapter, and download it in high quality!',
    favicon: WANDERLENS_FAVICON,
    faviconType: 'image/svg+xml',
    themeColor: '#F7F2E9',
    cover: WANDERLENS_COVER,
    logo: WANDERLENS_LOGO,
    livePreview: true,
    ratio: 'Portrait card (4:5) · made for LinkedIn & Instagram posts',
    component: WanderLensMemberCard,
  },
  {
    id: 'soundcircle-membercard',
    event: 'SoundCircle',
    eventFull: 'SoundCircle — an open-mic & jam community',
    name: 'Member Card',
    path: '/SoundCircle/member-card',
    title: 'SoundCircle | Member Card Generator',
    description:
      'Create your SoundCircle open-mic & jam community member card. Add your photo, name and sound, and download it in high quality!',
    favicon: SOUNDCIRCLE_FAVICON,
    faviconType: 'image/svg+xml',
    themeColor: '#1B1035',
    cover: SOUNDCIRCLE_SAMPLE,
    logo: SOUNDCIRCLE_LOGO,
    livePreview: true,
    ratio: 'Portrait card (4:5) · made for LinkedIn & Instagram posts',
    component: SoundCircleMemberCard,
  },
  {
    id: 'pixelplay-membercard',
    event: 'PixelPlay',
    eventFull: 'PixelPlay — a UI/UX design community',
    name: 'Member Card',
    path: '/PixelPlay/member-card',
    title: 'PixelPlay | Member Card Generator',
    description:
      'Create your PixelPlay UI/UX design community member card. Add your photo, name and focus, and download it in high quality!',
    favicon: PIXELPLAY_FAVICON,
    faviconType: 'image/svg+xml',
    themeColor: '#F4EFE4',
    cover: PIXELPLAY_SAMPLE,
    logo: PIXELPLAY_LOGO,
    livePreview: true,
    ratio: 'Portrait card (4:5) · made for LinkedIn & Instagram posts',
    component: PixelPlayMemberCard,
  },
  {
    id: 'chapterone-membercard',
    event: 'Chapter One',
    eventFull: 'Chapter One — a book club & reading community',
    name: 'Member Card',
    path: '/ChapterOne/member-card',
    title: 'Chapter One | Member Card Generator',
    description:
      'Create your Chapter One book club member card. Add your photo, name and current read, and download it in high quality!',
    favicon: CHAPTERONE_FAVICON,
    faviconType: 'image/svg+xml',
    themeColor: '#1E3A2F',
    cover: CHAPTERONE_SAMPLE,
    logo: CHAPTERONE_LOGO,
    livePreview: true,
    ratio: 'Portrait card (4:5) · made for LinkedIn & Instagram posts',
    component: ChapterOneMemberCard,
  },
  {
    id: 'veloclub-membercard',
    event: 'VeloClub',
    eventFull: 'VeloClub — a cycling club',
    name: 'Member Card',
    path: '/VeloClub/member-card',
    title: 'VeloClub | Member Card Generator',
    description:
      'Create your VeloClub cycling club member card. Add your photo, name and discipline, and download it in high quality!',
    favicon: VELOCLUB_FAVICON,
    faviconType: 'image/svg+xml',
    themeColor: '#F7F3EA',
    cover: VELOCLUB_SAMPLE,
    logo: VELOCLUB_LOGO,
    livePreview: true,
    ratio: 'Portrait card (4:5) · made for LinkedIn & Instagram posts',
    component: VeloClubMemberCard,
  },
  {
    id: 'trailhead-membercard',
    event: 'TrailHead',
    eventFull: 'TrailHead — a hiking & trekking club',
    name: 'Member Card',
    path: '/TrailHead/member-card',
    title: 'TrailHead | Member Card Generator',
    description:
      'Create your TrailHead hiking & trekking club member card. Add your photo, name and trail, and download it in high quality!',
    favicon: TRAILHEAD_FAVICON,
    faviconType: 'image/svg+xml',
    themeColor: '#22392E',
    cover: TRAILHEAD_SAMPLE,
    logo: TRAILHEAD_LOGO,
    livePreview: true,
    ratio: 'Portrait card (4:5) · made for LinkedIn & Instagram posts',
    component: TrailHeadMemberCard,
  },
  {
    id: 'checkmate-membercard',
    event: 'CheckMate',
    eventFull: 'CheckMate — a chess club',
    name: 'Member Card',
    path: '/CheckMate/member-card',
    title: 'CheckMate | Member Card Generator',
    description:
      'Create your CheckMate chess club member card. Add your photo, name and rating, and download it in high quality!',
    favicon: CHECKMATE_FAVICON,
    faviconType: 'image/svg+xml',
    themeColor: '#F5F1E8',
    cover: CHECKMATE_SAMPLE,
    logo: CHECKMATE_LOGO,
    livePreview: true,
    ratio: 'Portrait card (4:5) · made for LinkedIn & Instagram posts',
    component: CheckMateMemberCard,
  },
  {
    id: 'gearworks-membercard',
    event: 'GearWorks',
    eventFull: 'GearWorks — a robotics club',
    name: 'Member Card',
    path: '/GearWorks/member-card',
    title: 'GearWorks | Member Card Generator',
    description:
      'Create your GearWorks robotics club member card. Add your photo, name and build, and download it in high quality!',
    favicon: GEARWORKS_FAVICON,
    faviconType: 'image/svg+xml',
    themeColor: '#0E2A47',
    cover: GEARWORKS_SAMPLE,
    logo: GEARWORKS_LOGO,
    livePreview: true,
    ratio: 'Portrait card (4:5) · made for LinkedIn & Instagram posts',
    component: GearWorksMemberCard,
  },
  {
    id: 'embertable-membercard',
    event: 'EmberTable',
    eventFull: 'EmberTable — a cooking & supper club',
    name: 'Member Card',
    path: '/EmberTable/member-card',
    title: 'EmberTable | Member Card Generator',
    description:
      'Create your EmberTable cooking & supper club member card. Add your photo, name and speciality, and download it in high quality!',
    favicon: EMBERTABLE_FAVICON,
    faviconType: 'image/svg+xml',
    themeColor: '#F8F0E4',
    cover: EMBERTABLE_SAMPLE,
    logo: EMBERTABLE_LOGO,
    livePreview: true,
    ratio: 'Portrait card (4:5) · made for LinkedIn & Instagram posts',
    component: EmberTableMemberCard,
  },
  {
    id: 'starfield-membercard',
    event: 'StarField',
    eventFull: 'StarField — an astronomy club',
    name: 'Member Card',
    path: '/StarField/member-card',
    title: 'StarField | Member Card Generator',
    description:
      'Create your StarField astronomy club member card. Add your photo, name and focus, and download it in high quality!',
    favicon: STARFIELD_FAVICON,
    faviconType: 'image/svg+xml',
    themeColor: '#0B1026',
    cover: STARFIELD_SAMPLE,
    logo: STARFIELD_LOGO,
    livePreview: true,
    ratio: 'Portrait card (4:5) · made for LinkedIn & Instagram posts',
    component: StarFieldMemberCard,
  },
  {
    id: 'launchpad-membercard',
    event: 'LaunchPad',
    eventFull: 'LaunchPad — a startup founders community',
    name: 'Member Card',
    path: '/LaunchPad/member-card',
    title: 'LaunchPad | Member Card Generator',
    description:
      'Create your LaunchPad startup founders community member card. Add your photo, name and venture, and download it in high quality!',
    favicon: LAUNCHPAD_FAVICON,
    faviconType: 'image/svg+xml',
    themeColor: '#141B33',
    cover: LAUNCHPAD_SAMPLE,
    logo: LAUNCHPAD_LOGO,
    livePreview: true,
    ratio: 'Portrait card (4:5) · made for LinkedIn & Instagram posts',
    component: LaunchPadMemberCard,
  },
  {
    id: 'curtaincall-membercard',
    event: 'CurtainCall',
    eventFull: 'CurtainCall — a theatre & drama society',
    name: 'Member Card',
    path: '/CurtainCall/member-card',
    title: 'CurtainCall | Member Card Generator',
    description:
      'Create your CurtainCall theatre & drama society member card. Add your photo, name and role, and download it in high quality!',
    favicon: CURTAINCALL_FAVICON,
    faviconType: 'image/svg+xml',
    themeColor: '#4A0E18',
    cover: CURTAINCALL_SAMPLE,
    logo: CURTAINCALL_LOGO,
    livePreview: true,
    ratio: 'Portrait card (4:5) · made for LinkedIn & Instagram posts',
    component: CurtainCallMemberCard,
  },
  {
    id: 'esports-membercard',
    event: 'Esports',
    eventFull: 'Esports — a gaming community',
    name: 'Member Card',
    path: '/Esports/member-card',
    title: 'Esports | Member Card Generator',
    description:
      'Create your Esports gaming community member card. Add your photo, name and game, and download it in high quality!',
    favicon: ESPORTS_FAVICON,
    faviconType: 'image/svg+xml',
    themeColor: '#0A0E1A',
    cover: ESPORTS_SAMPLE,
    logo: ESPORTS_LOGO,
    livePreview: true,
    ratio: 'Portrait card (4:5) · made for LinkedIn & Instagram posts',
    component: EsportsMemberCard,
  },
  {
    id: 'countdown-membercard',
    event: 'Countdown ’27',
    eventFull: 'Countdown ’27 — a New Year celebration',
    name: 'Member Card',
    path: '/Countdown/member-card',
    title: 'Countdown ’27 | Member Card Generator',
    description:
      'Create your Countdown ’27 New Year celebration member card. Add your photo, name and resolution, and download it in high quality!',
    favicon: COUNTDOWN_FAVICON,
    faviconType: 'image/svg+xml',
    themeColor: '#0E1030',
    cover: COUNTDOWN_SAMPLE,
    logo: COUNTDOWN_LOGO,
    livePreview: true,
    ratio: 'Portrait card (4:5) · made for LinkedIn & Instagram posts',
    component: CountdownMemberCard,
  },
  {
    id: 'frostfest-membercard',
    event: 'FrostFest ’26',
    eventFull: 'FrostFest ’26 — a winter fest & celebration',
    name: 'Member Card',
    path: '/FrostFest/member-card',
    title: 'FrostFest ’26 | Member Card Generator',
    description:
      'Create your FrostFest ’26 winter fest member card. Add your photo, name and crew, and download it in high quality!',
    favicon: FROSTFEST_FAVICON,
    faviconType: 'image/svg+xml',
    themeColor: '#0F3D2E',
    cover: FROSTFEST_SAMPLE,
    logo: FROSTFEST_LOGO,
    livePreview: true,
    ratio: 'Portrait card (4:5) · made for LinkedIn & Instagram posts',
    component: FrostFestMemberCard,
  },
  {
    id: 'jinglecrew-membercard',
    event: 'JingleCrew ’26',
    eventFull: 'JingleCrew ’26 — a Christmas crew & carol community',
    name: 'Member Card',
    path: '/JingleCrew/member-card',
    title: 'JingleCrew ’26 | Member Card Generator',
    description:
      'Create your JingleCrew ’26 Christmas crew member card. Add your photo, name and role, and download it in high quality!',
    favicon: JINGLECREW_FAVICON,
    faviconType: 'image/svg+xml',
    themeColor: '#7A1E22',
    cover: JINGLECREW_SAMPLE,
    logo: JINGLECREW_LOGO,
    livePreview: true,
    ratio: 'Portrait card (4:5) · made for LinkedIn & Instagram posts',
    component: JingleCrewMemberCard,
  },
  {
    id: 'reelhouse-membercard',
    event: 'ReelHouse',
    eventFull: 'ReelHouse — a film & cinema society',
    name: 'Member Card',
    path: '/ReelHouse/member-card',
    title: 'ReelHouse | Member Card Generator',
    description:
      'Create your ReelHouse film & cinema society member card. Add your photo, name and favourite genre, and download it in high quality!',
    favicon: REELHOUSE_FAVICON,
    faviconType: 'image/svg+xml',
    themeColor: '#171310',
    cover: REELHOUSE_SAMPLE,
    logo: REELHOUSE_LOGO,
    livePreview: true,
    ratio: 'Portrait card (4:5) · made for LinkedIn & Instagram posts',
    component: ReelHouseMemberCard,
  },
  {
    id: 'dawndash-membercard',
    event: 'DawnDash',
    eventFull: 'DawnDash — a sunrise running club',
    name: 'Member Card',
    path: '/DawnDash/member-card',
    title: 'DawnDash | Member Card Generator',
    description:
      'Create your DawnDash sunrise run club member card. Add your photo, name and distance, and download it in high quality!',
    favicon: DAWNDASH_FAVICON,
    faviconType: 'image/svg+xml',
    themeColor: '#1B2340',
    cover: DAWNDASH_SAMPLE,
    logo: DAWNDASH_LOGO,
    livePreview: true,
    ratio: 'Portrait card (4:5) · made for LinkedIn & Instagram posts',
    component: DawnDashMemberCard,
  },
  {
    id: 'stillspace-membercard',
    event: 'StillSpace',
    eventFull: 'StillSpace — a yoga & mindfulness circle',
    name: 'Member Card',
    path: '/StillSpace/member-card',
    title: 'StillSpace | Member Card Generator',
    description:
      'Create your StillSpace yoga & mindfulness circle member card. Add your photo, name and practice, and download it in high quality!',
    favicon: STILLSPACE_FAVICON,
    faviconType: 'image/svg+xml',
    themeColor: '#33402F',
    cover: STILLSPACE_SAMPLE,
    logo: STILLSPACE_LOGO,
    livePreview: true,
    ratio: 'Portrait card (4:5) · made for LinkedIn & Instagram posts',
    component: StillSpaceMemberCard,
  },
  {
    id: 'sproutsociety-membercard',
    event: 'Sprout Society',
    eventFull: 'Sprout Society — a plant & garden society',
    name: 'Member Card',
    path: '/SproutSociety/member-card',
    title: 'Sprout Society | Member Card Generator',
    description:
      'Create your Sprout Society plant & garden society member card. Add your photo, name and plant corner, and download it in high quality!',
    favicon: SPROUTSOCIETY_FAVICON,
    faviconType: 'image/svg+xml',
    themeColor: '#1E4634',
    cover: SPROUTSOCIETY_SAMPLE,
    logo: SPROUTSOCIETY_LOGO,
    livePreview: true,
    ratio: 'Portrait card (4:5) · made for LinkedIn & Instagram posts',
    component: SproutSocietyMemberCard,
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
