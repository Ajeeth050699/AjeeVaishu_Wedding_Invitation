const A = '/assets/';

export const COUPLE = {
  groom: 'Selvan R. Ajeeth @ Saravana',
  groomDisplay: 'R. Ajeeth',
  groomAlias: '@ Saravana',
  groomRole: 'B.E. (Mech) · Senior Software Developer, Viva Tech Solutions, Canada (Remote)',
  groomParents: 'Mr. C. Rajendran (Retired CRPF) & Mrs. R. Indira',
  groomTown: 'Thiruthangal',

  bride: 'Dr. R. Vaishnavi',
  brideRole: 'BHMS, Diploma Yoga · DMO, Dept. of Obstetrics & Gynaecology, Annai Nursing Home, Sivakasi',
  brideParents: 'Mr. P. Ravichandran M.Sc., M.Ed., M.Phil., (Retired AHM) & Mrs. R. Devika',
  brideTown: 'Kallupatti',

  groomShort: 'Ajeeth',
  brideShort: 'Vaishnavi',
  monogram: 'A♡V',
  venue: 'A.P.S. Kalyana Mandapam',
  venueAddress: 'Virudhunagar Road, Thiruthangal',
  town: 'Virudhunagar Road, Thiruthangal, Tamil Nadu',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=APS+Kalyana+Mandapam+Virudhunagar+Road+Thiruthangal+Tamil+Nadu',
  engagementIso: '2027-02-10T18:30:00+05:30',
  weddingIso: '2027-02-11T07:35:00+05:30',
};

export const ASSETS = {
  // Download-only official invitation card (NOT previewed on hero, NOT shown in gallery)
  invitationCard: `${A}wedding-invitation-card-v2.jpg`,

  // Opening Split Gate (Boy Left, Girl Right) + Cute Love Fairy Angel
  gateGroom: `${A}animatic-groom-royal-3d.jpg`,
  gateBride: `${A}animatic-bride-royal-v2.jpg`,
  heroCenterBackdrop: `${A}animatic-mandapam-wide-3d.jpg`,
  loveFairy: `${A}love-fairy-angel.png`,

  // Night Betrothal theme (starlit royal palace courtyard + realistic 2-frame ring exchange)
  betrothalPalaceBg: `${A}scene-night-palace-wide.jpg`,
  ringApproach: `${A}ring-exchange-approach.jpg`,
  ringPlaced: `${A}ring-exchange-placed.jpg`,
  betrothalCouple: `${A}animatic-engagement-3d.jpg`,
  betrothalRings: `${A}event-betrothal-rings-3d.jpg`,

  // Sunrise temple shadow → real color transition (Sri Ninranarayana Perumal Temple, Thiruthangal)
  templeGopuramSunrise: `${A}temple-gopuram-sunrise.jpg`,

  // Light Palace Marriage theme (bright sunlit Kalyana Mandapam!)
  palaceDawnBg: `${A}scene-palace-hall-light.jpg`,
  marriageCouple: `${A}animatic-wedding-3d.jpg`,
  marriageLamps: `${A}event-muhurtham-lamps-3d.jpg`,

  // Families section
  familyPortrait: `${A}couple-family-pavilion-v2.jpg`,

  // Curated 4 unique Gallery images (no duplicates, no invitation card)
  galleryGarden: `${A}animatic-couple-garden-3d.jpg`,
  galleryRings: `${A}event-betrothal-rings-3d.jpg`,
  galleryLamps: `${A}event-muhurtham-lamps-3d.jpg`,
  galleryWedding: `${A}animatic-wedding-3d.jpg`,

  // Finale
  finaleLanternBg: `${A}scene-lantern-sky-wide-3d.jpg`,
};

export const ROADMAP_STEPS = [
  { id: 'home', step: '01', label: 'The Gate Opens', theme: 'Royal Dusk' },
  { id: 'betrothal', step: '02', label: 'Night Betrothal', theme: 'Starlit Night' },
  { id: 'sunrise', step: '03', label: 'The Sun Rises', theme: 'Night → Dawn' },
  { id: 'marriage', step: '04', label: 'Palace Marriage', theme: 'Sunlit Light' },
  { id: 'family', step: '05', label: 'Two Families', theme: 'Ivory Palace' },
  { id: 'gallery', step: '06', label: '4 Moments', theme: 'Golden Gallery' },
  { id: 'venue', step: '07', label: 'Venue & RSVP', theme: 'Warm Cream' },
];

export const GALLERY_FOUR = [
  {
    src: ASSETS.galleryGarden,
    title: 'Royal Plum Silk Pavilion',
    caption: 'A quiet moment surrounded by blooming pink roses and golden fairy lights.',
    category: 'Couple Portrait',
    position: 'center 18%',
  },
  {
    src: ASSETS.galleryRings,
    title: 'The Betrothal Promise',
    caption: 'Golden lotus ring box resting amidst jasmine garlands and brass diyas.',
    category: 'Betrothal',
    position: 'center 50%',
  },
  {
    src: ASSETS.galleryLamps,
    title: 'Sacred Morning Offerings',
    caption: 'Lit kuthuvilakku lamps, thaali, hibiscus, and marigold in sunrise rays.',
    category: 'Muhurtham',
    position: 'center 50%',
  },
  {
    src: ASSETS.galleryWedding,
    title: 'Vows at the Mandapam',
    caption: 'Traditional Tamil wedding elegance beneath carved temple pillars.',
    category: 'Marriage',
    position: 'center 20%',
  },
];

export const INITIAL_WISHES = [
  {
    id: 'w-1',
    name: 'With Family Blessings',
    attending: 'Both Ceremonies',
    message:
      'May your home always be filled with laughter, warmth, gentle understanding, and the timeless grace of love.',
    ts: 'Family Note',
  },
  {
    id: 'w-2',
    name: 'Friends from Sivakasi & Thiruthangal',
    attending: 'Both Ceremonies',
    message:
      'Counting down every sunrise to February 2027! Wishing Ajeeth & Vaishnavi a lifetime of love and happiness.',
    ts: 'Warm Wishes',
  },
];

export function downloadInvitationCard() {
  const a = document.createElement('a');
  a.href = ASSETS.invitationCard;
  a.download = 'Ajeeth-Vaishnavi-Wedding-Invitation.jpg';
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export function downloadWeddingICS() {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Royal Dreamscape//Wedding//EN',
    'BEGIN:VEVENT',
    'UID:ajeeth-vaishnavi-betrothal-20270210',
    'DTSTAMP:20261226T000000Z',
    'DTSTART:20270210T130000Z',
    'DTEND:20270210T143000Z',
    'SUMMARY:Betrothal - Selvan R. Ajeeth @ Saravana & Dr. R. Vaishnavi',
    'DESCRIPTION:Evening betrothal ceremony and blessings.',
    'LOCATION:A.P.S. Kalyana Mandapam, Virudhunagar Road, Thiruthangal, Tamil Nadu',
    'END:VEVENT',
    'BEGIN:VEVENT',
    'UID:ajeeth-vaishnavi-wedding-20270211',
    'DTSTAMP:20261226T000000Z',
    'DTSTART:20270211T020500Z',
    'DTEND:20270211T030000Z',
    'SUMMARY:Wedding - Selvan R. Ajeeth @ Saravana & Dr. R. Vaishnavi',
    'DESCRIPTION:Sacred Tamil wedding muhurtham (7:35 AM - 8:30 AM) at Sri Ninranarayana Perumal Temple, Thiruthangal. Feast at A.P.S. Kalyana Mandapam.',
    'LOCATION:Sri Ninranarayana Perumal Temple, Thiruthangal, Tamil Nadu',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Ajeeth-Vaishnavi-Wedding-2027.ics';
  a.click();
  URL.revokeObjectURL(url);
}
