// ─────────────────────────────────────────────────────────────
//  ALL wedding details live in this one file.
//  Anything marked TODO is a placeholder still to be decided.
// ─────────────────────────────────────────────────────────────

const BASE = import.meta.env.BASE_URL; // works on GitHub Pages sub-paths

// Art, videos and song reused from the original invitation (with the designer's permission).
// They currently load from the original site. To host them yourself, drop the files in
// public/media/ and change ORIGINAL to `${BASE}media`.
const ORIGINAL = "https://prachiwedstejas.lovable.app/__l5e/assets-v1";

export const media = {
  landingIllustration: `${ORIGINAL}/df24441c-2b69-490f-b812-b952646402d8/marathi_couple.png`,
  introVideo: `${ORIGINAL}/2aa8bf51-f793-4412-b8d9-c751ab5da3cf/marathi_video.mp4`,
  ganesha: `${ORIGINAL}/5015c102-3a64-4b13-a9ea-cae8a185af8a/ganesha-gold.png`,
  song: `${ORIGINAL}/9bf45794-4d6c-4110-8a36-72265e9c560f/wedding-song.mp3`,
  saveTheDateBg: `${BASE}photos/save-the-date-bg.jpg`,
  venuePhoto: "", // TODO: venue photo, e.g. `${BASE}photos/venue.jpg` (empty = placeholder block)
};

export const couple = {
  first: "Piyush",
  second: "Riya",
};

export const parents = {
  lineOne: { a: "Indrani Ray", b: "Grp Cpt Arijit Ray (Retired)" },
  lineTwo: { a: "Anand Khadse", b: "Meena Khadse" },
};

export const families = "Rays & Khadses";

export const text = {
  together: "Together with their families,",
  request: "request the honor of your presence at the wedding of their beloved children.",
  blessing: "Your love, presence, and blessings mean the world to us.",
};

export const dates = {
  // TODO: set the real dates
  days: "DD – DD",
  monthYear: "Month 2027",
  weekdays: "Day & Day",
  subtitle: "A Weekend to Remember",
  // TODO: countdown start, with time zone, e.g. "2027-02-12T10:00:00+05:30". Empty = no countdown.
  countdownTarget: "",
};

export const venue = {
  name: "Venue Name", // TODO
  place: "City, State", // TODO
  mapsUrl: "", // TODO: Google Maps share link
};

// Function videos reused from the original invitation. Names also become RSVP choices.
export const functions = [
  { name: "Haldi", video: `${ORIGINAL}/da3eeb63-fbd4-4f35-821d-34f2c470e26d/G_Haldi4.mp4` },
  { name: "Sangeet", video: `${ORIGINAL}/c59022ed-4660-45ca-a579-222ad670ad31/G_Sangeet2.mp4` },
  { name: "Wedding", video: `${ORIGINAL}/9aa45acf-0939-4f68-bdbe-11b2c50080d5/G_Wedding-5.mp4` },
];
export const functionsSubtitle = "Two days of tradition, love and joy";

// TODO: real times and places
export const itinerary = [
  { name: "Check-in", time: "Day 1 · Time TBD", place: "", icon: "🛎️" },
  { name: "Welcome Lunch & Haldi", time: "Day 1 · Time TBD", place: "", icon: "🌼" },
  { name: "Hi Tea", time: "Day 1 · Time TBD", place: "", icon: "🍵" },
  { name: "Sangeet followed by Dinner", time: "Day 1 · Time TBD", place: "", icon: "🪕" },
  { name: "Breakfast", time: "Day 2 · Time TBD", place: "", icon: "🍽️" },
  { name: "Sehra Bandhi", time: "Day 2 · Time TBD", place: "", icon: "👑" },
  { name: "Baraat Assembly", time: "Day 2 · Time TBD", place: "", icon: "🎺" },
  { name: "Royal Pheras & Varmala followed by Gala Lunch", time: "Day 2 · Time TBD", place: "", icon: "💐" },
];
export const itinerarySubtitle = "Two days of rituals, music and togetherness";

// Oldest → newest: "our journey"
export const gallery = Array.from({ length: 16 }, (_, i) =>
  `${BASE}photos/gallery-${String(i + 1).padStart(2, "0")}.jpg`,
);

// RSVP → Google Form. TODO: create a form and paste its formResponse URL and entry ids.
// While formUrl is empty, the form still shows "Thank you" but responses are NOT saved.
export const rsvp = {
  formUrl: "",
  fields: {
    name: "entry.0",
    attending: "entry.0",
    guests: "entry.0",
    additional: "entry.0",
    email: "entry.0",
    whatsapp: "entry.0",
    message: "entry.0",
  },
  maxExtraGuests: 3,
  phonePlaceholder: "+91 ...",
};

export const credit = {
  show: true,
  name: "designs.disha",
  url: "https://instagram.com/designs.disha",
  phone: "+91 95494 30748",
};

export const meta = {
  title: "Piyush & Riya Wedding Invitation",
};
