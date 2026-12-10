export const author = {
  name: "Alistair Vance",
  tagline: "Dark, atmospheric thrillers where every street keeps a secret",
  email: "hello@alistairvance.example",
  bio: [
    "Alistair Vance writes noir thrillers built on atmosphere: wet cobblestones, fog that swallows lamplight, cathedrals with broken windows and libraries that were never meant to be opened.",
    "His novels pair patient, slow-burn suspense with clues a careful reader can follow, and endings that are earned rather than shouted. They are made for long nights and one more chapter.",
    "Alistair writes late, in a room with the lamp turned low, and answers reader letters from the Noir Club himself.",
  ],
};

export type Case = {
  slug: string;
  file: string;
  title: string;
  year: string;
  image: string;
  blurb: string;
  description: string[];
  tags: string[];
  evidence: string[];
};

export const cases: Case[] = [
  {
    slug: "shadows-in-the-fog",
    file: "Case 001",
    title: "Shadows in the Fog",
    year: "2021",
    image: "/images/book-1.jpg",
    blurb: "A night watchman follows a lamplit forest road into a fog where the shadows move first.",
    description: [
      "Every evening Tobias Reed lights the lamps along the old forest road. This winter, someone is putting them out ahead of him.",
      "As the fog thickens, Tobias follows the dark toward a village that remembers a crime nobody was ever charged with, and a figure that always stays just out of the light.",
    ],
    tags: ["Noir thriller", "Slow burn", "Atmospheric"],
    evidence: ["A lantern with the wick trimmed by someone left-handed", "Footprints that stop in the middle of the road", "A ledger of lamp oil that does not add up"],
  },
  {
    slug: "midnight-glass",
    file: "Case 002",
    title: "Midnight Glass",
    year: "2022",
    image: "/images/book-2.jpg",
    blurb: "When a cathedral window shatters at midnight, an investigator discovers the fire that followed was planned.",
    description: [
      "The great window of St. Aldous breaks at midnight, and by dawn the east wing is ash. Investigator Mara Quill is told it was an accident.",
      "Every shard of glass she collects points somewhere else. Behind the stonework lies a secret the city has spent a century burying, and someone willing to burn again.",
    ],
    tags: ["Gothic thriller", "Investigation", "Dark mystery"],
    evidence: ["Glass cut from the inside, not the outside", "A bell rope soaked in lamp oil", "A donor plaque scratched out in the crypt"],
  },
  {
    slug: "the-last-cipher",
    file: "Case 003",
    title: "The Last Cipher",
    year: "2024",
    image: "/images/book-3.jpg",
    blurb: "A retired codebreaker has one rainy night to decode a letter before the city's red lamps go dark.",
    description: [
      "Felix Arden swore he was done with codes. Then a letter arrives, written in a cipher only two people ever knew, and one of them is dead.",
      "Across a city of wet cobblestones and watching windows, Felix races the clock to read a message that someone will kill to keep unsent.",
    ],
    tags: ["Cipher thriller", "City noir", "Race against time"],
    evidence: ["A letter in a cipher that was retired in 1962", "Red lamps that are lit in a pattern", "A key that fits no lock in the city"],
  },
  {
    slug: "the-silent-chamber",
    file: "Case 004",
    title: "The Silent Chamber",
    year: "2025",
    image: "/images/book-4.jpg",
    blurb: "In a candlelit underground library, an archivist finds a book that was never meant to be read.",
    description: [
      "Beneath the old university lies a library nobody admits exists. Archivist Odile March is sent to catalogue it and finds one book left open, a candle still burning beside it.",
      "The deeper she reads, the quieter the chamber becomes, until she understands what the silence has been protecting.",
    ],
    tags: ["Gothic mystery", "Library thriller", "Locked-room"],
    evidence: ["A candle that has burned for exactly one hour", "A statue with one hand turned the wrong way", "A page torn out along the spine"],
  },
];

export const pressKit = [
  "Author portrait, high resolution (on request)",
  "Four cover images with alt text",
  "Short bio (50 words) and long bio (200 words)",
  "Interview topics: atmosphere, fair-play clues, writing at night",
];

export const clues = [
  { id: "oil", title: "Lamp oil", text: "The residue on the glass smells of rosemary, not paraffin. Someone mixed it by hand." },
  { id: "key", title: "Brass key", text: "Stamped S.C. It fits the iron door below the university library." },
  { id: "print", title: "Footprints", text: "Size 7, heels worn on the outside edge. Small feet, a patient walker." },
  { id: "note", title: "Torn note", text: "A message in cipher: WKH OLEUDULDQ. The paper smells of old books." },
];

export const suspects = [
  { id: "baker", name: "The Baker", alibi: "Was up at 3am, but sells rosemary bread, not lamp oil." },
  { id: "watchman", name: "The Watchman", alibi: "Wears size 12 boots and never goes below the street." },
  { id: "librarian", name: "The Librarian", alibi: "Holds the only key to the silent chamber." },
];
