export const author = {
  name: "Dr. Javed Iqbal",
  tagline: "Poetry and philosophy for the unhurried reader",
  email: "hello@javediqbal.example",
  bio: [
    "Dr. Javed Iqbal is a poet and philosopher. His books move between verse and reflection, asking what it means to know yourself, to travel with purpose and to keep faith with a tradition while writing something new.",
    "He writes by hand, in a study lined with books and lit by lanterns, and believes a poem should be read aloud at least once. His collections are often given as gifts and kept for years.",
    "Dr. Iqbal answers reader letters from the Poetry Readers Society himself, and signs a limited number of bookplates every season.",
  ],
};

export type Volume = {
  slug: string;
  title: string;
  year: string;
  image: string;
  blurb: string;
  stanza: string[];
  commentary: string;
};

export const volumes: Volume[] = [
  {
    slug: "the-dawn-of-selfhood",
    title: "The Dawn of Selfhood",
    year: "2019",
    image: "/images/book-1.jpg",
    blurb: "Poems and short reflections on the moment a person first begins to know their own mind.",
    stanza: ["Before the sun has chosen where to rise,", "a smaller light is waking in the chest;", "it asks no leave from morning or from skies,", "and whispers, quietly: you are the quest."],
    commentary: "The opening poem treats selfhood as a sunrise that happens inside. The rhyme is deliberately gentle: the poem wants you to feel the self arriving, not to be told about it.",
  },
  {
    slug: "song-of-the-falcon",
    title: "Song of the Falcon",
    year: "2021",
    image: "/images/book-2.jpg",
    blurb: "A collection of verses about height, discipline and the freedom of a life lived with purpose.",
    stanza: ["It builds no nest of comfort in the vale;", "its home is every height it dares to try;", "the wind that breaks the weaker thing, a sail,", "and discipline the wing that learns the sky."],
    commentary: "The falcon is the book's guide: a creature that is free because it is trained, and trained because it is free. The stanza turns the wind from enemy into sail.",
  },
  {
    slug: "verses-of-the-east",
    title: "Verses of the East",
    year: "2023",
    image: "/images/book-3.jpg",
    blurb: "Night skies, old roads and the light of home, gathered in a single quiet volume.",
    stanza: ["A lantern lit upon a window ledge", "says more of home than any spoken word;", "the road runs gold toward the evening's edge,", "and every star is gently overheard."],
    commentary: "The most intimate book: evenings, lanterns and the sense of being expected. The last line makes the stars listeners rather than spectacle.",
  },
  {
    slug: "the-caravan-of-dreams",
    title: "The Caravan of Dreams",
    year: "2025",
    image: "/images/book-4.jpg",
    blurb: "A poetic journey across the desert at night, told through travellers who carry one dream each.",
    stanza: ["We walk the dark in file, a patient line,", "each bell a promise that the dawn will keep;", "no traveller here carries only mine,", "the dreams we share are lighter than our sleep."],
    commentary: "A poem cycle told by travellers. This stanza sets the book's argument: a shared dream weighs less than a private one.",
  },
];

export const couplets = [
  { lines: ["A lantern is not asked to argue with the dark;", "it only stays lit, and that is its whole reply."], note: "On steadiness" },
  { lines: ["Who learns his own name has already begun the journey;", "the road was waiting only for his footsteps."], note: "On selfhood" },
  { lines: ["The falcon owns no nest, yet is at home", "wherever the wide air consents to bear its weight."], note: "On freedom" },
  { lines: ["Night is a caravan: each star a bell,", "each bell a promise that the dawn is walking toward us."], note: "On hope" },
];

export const essay = [
  { key: "self", title: "Selfhood", text: "To know yourself is not to finish a portrait. It is to widen a circle: each honest question about who you are pushes the boundary a little further out, and the self that stands inside it grows." },
  { key: "falcon", title: "The falcon", text: "The falcon is free because it is trained, and trained because it wants to be free. Discipline here is not a cage. It is the shape the wing takes in order to climb." },
  { key: "caravan", title: "The caravan", text: "No one crosses the night alone. A caravan is a promise kept by many small steps, and a dream carried by many is lighter than a dream carried by one." },
];

export const events = [
  { date: "Saturday, in spring", title: "An evening of verse", place: "A bookshop with lanterns", text: "Dr. Iqbal reads from all four collections and answers questions from the audience." },
  { date: "Midsummer", title: "Poetry in the garden", place: "An open-air reading", text: "A relaxed afternoon of couplets, tea and signed bookplates." },
  { date: "Late autumn", title: "The caravan reading", place: "A candlelit hall", text: "The Caravan of Dreams performed as a cycle, with music." },
];
