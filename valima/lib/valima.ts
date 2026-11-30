export const DURATION_HOURS = 3;

export const valima = {
  event: "Valima Dinner",
  dateDisplay: "Sunday, 27th December 2026",
  startISO: "2026-12-27T21:00:00+05:30",
  timeDisplay: "9:00 PM",
  venueName: "Brundavan Gardens",
  venueAddress: "Beside Appanapally Flyover, Mahabubnagar",
  mapsUrl: "https://maps.app.goo.gl/5tR8wY6nQ9pK2mD4A",

  monogram: "AM",

  groom: {
    label: "The Groom",
    name: "Mohammed Mujeeb Ahmed",
    title: "Product Manager",
    education: "B.Sc (Agriculture), PGDM - Agri Business Management",
    parentsPrefix: "Son of",
    parents: "Mrs. & Late Mr. Mohammed Mumtaz Ahmed",
    fatherOccupation: "Civil Contractor",
  },

  bride: {
    label: "The Bride",
    name: "",
    parentsPrefix: "Daughter of",
    parents: "Mrs. & Mr. Chand Pasha",
  },

  nikah: {
    text: "The Nikah ceremony takes place on Friday, 25th December 2026 in Gadwal",
    info: "Nikah Ceremony, Friday, 25th December 2026, Gadwal",
    url: "https://am-shaadi.vercel.app/",
    cta: "View Nikah Invitation",
  },

  rsvp: {
    heading: "Will you join us?",
    whatsApp: "",
    acceptLabel: "I'll be there",
    acceptMessage:
      "Assalamu Alaikum, I will be attending the Valima dinner on 27th December 2026.",
    declineLabel: "Will miss it",
    declineMessage:
      "Assalamu Alaikum, with regret I will not be able to attend the Valima dinner on 27th December 2026. Wishing you both every blessing.",
    unavailable: "Kindly convey your response to the family directly.",
  },

  bismillah: {
    arabic: "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
    english: "In the name of Allah, the Most Gracious, the Most Merciful.",
  },

  verse: {
    arabic: [
      "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا",
      "لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
    ],
    english:
      "And among His signs is that He created for you spouses from among yourselves that you may find tranquillity in them, and He placed between you affection and mercy.",
    reference: "Surah Ar-Rum 30:21",
  },

  invitationLine:
    "With the blessings of Almighty Allah, together with their families, we cordially invite you to the Valima ceremony of",

  countdown: {
    label: "Counting down to the celebration",
    units: ["Days", "Hours", "Minutes", "Seconds"] as const,
    past: "Alhamdulillah, we celebrated together",
  },

  details: {
    label: "Event Details",
    directions: "Get Directions",
    calendar: "Add to Calendar",
    share: "Share",
    shareCopied: "Invitation link copied",
    shareFailed: "Could not share the link",
    dateLabel: "Date",
    timeLabel: "Time",
    venueLabel: "Venue",
  },

  a11y: {
    verse: "Quranic verse",
    couple: "The Couple",
    musicPlay: "Play background music",
    musicPause: "Pause background music",
    backToTop: "Back to top",
  },

  qr: {
    caption: "Scan for location",
  },

  closing: {
    thankYou: "Thank You",
    blessings: "For your blessings & love",
    dua: "Jazakum Allahu Khairan",
    compliments: "With Best Compliments From, Near & Dear",
  },

  brand: {
    name: "First Basket",
    instagram: "https://www.instagram.com/firstbasket_india",
    handle: "@firstbasket_india",
    craftedBy: "Invitation crafted with love by",
    qrCaption: "Scan to follow",
    followPrefix: "Follow",
    followSuffix: "on Instagram",
    copyright: "© 2026",
  },

  nav: {
    details: "Details",
    rsvp: "RSVP",
    scroll: "Scroll",
  },

  seo: {
    title: "Valima Ceremony | Mohammed Mujeeb Ahmed",
    description:
      "You are cordially invited to the Valima dinner on Sunday, 27th December 2026 at Brundavan Gardens, Mahabubnagar.",
  },

  calendarTitle: "Valima Dinner of Mohammed Mujeeb Ahmed",
} as const;

export type Valima = typeof valima;
