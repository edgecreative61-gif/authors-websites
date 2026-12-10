export const author = {
  name: "Evelyn Vance",
  tagline: "Novels of memory, place and second chances",
  email: "hello@evelynvance.example",
  bio: [
    "Evelyn Vance is a bestselling author of contemporary fiction. Her novels move between quiet lake houses, slow rivers, old European cities and the memories that connect them.",
    "She writes the way she likes to read: with a strong sense of place, characters who feel like people you know, and a mystery at the heart of every story. Her books are popular with book clubs for the conversations they start.",
    "Evelyn writes in the mornings, in a corner of her favourite local bookshop when she can, and answers reader letters herself.",
  ],
};

export type Book = {
  slug: string;
  title: string;
  year: string;
  image: string;
  color: string;
  blurb: string;
  description: string[];
  tags: string[];
  excerpt: string[];
  guide: string[];
};

export const books: Book[] = [
  {
    slug: "the-silent-echo",
    title: "The Silent Echo",
    year: "2021",
    image: "/images/book-1.jpg",
    color: "#2f5d5c",
    blurb: "A widow returns to a misty lake house where her sister vanished thirty years ago, and the water starts to answer back.",
    description: [
      "When Nora Hale inherits her late husband's lake house, she expects a quiet place to grieve. Instead she finds the cabin where her sister Ines disappeared as a teenager, and a town that has agreed never to talk about it.",
      "As the fog comes down each evening, Nora begins to piece together what really happened that summer. Some silences are kept out of kindness. Others are kept out of fear.",
    ],
    tags: ["Literary mystery", "Family secrets", "Book club pick"],
    excerpt: [
      "The lake kept its own hours. By six the mist had climbed the boathouse steps, and by seven Nora could no longer see the far shore, only the single light that someone, every night, left burning in the window of the cabin across the water.",
      "She had been told the cabin was empty. She had been told many things.",
    ],
    guide: ["Why does the town prefer silence to the truth?", "Which character kept a secret for the right reason?", "What does the lake stand for in Nora's grief?"],
  },
  {
    slug: "where-the-river-bends",
    title: "Where the River Bends",
    year: "2022",
    image: "/images/book-2.jpg",
    color: "#c98a4b",
    blurb: "Three generations of one family gather on a slow river to decide whether to sell the land that holds all their stories.",
    description: [
      "The Marlowe family has lived beside the river for a hundred years. Now Clara, the youngest, has come home with an offer on the table and a question nobody wants to answer.",
      "Told through one long golden summer, this is a novel about inheritance, forgiveness and the small decisions that bend a family's course.",
    ],
    tags: ["Family saga", "Rural fiction", "Heartwarming"],
    excerpt: [
      "Her grandmother always said the river was the only member of the family who never lied. It told you exactly where it was going, and then it went there, slowly, with no apology.",
      "Clara parked at the top of the lane and listened to it, and for the first time in nine years she was not sure she wanted to leave.",
    ],
    guide: ["What does the land mean to each generation?", "Is selling an act of betrayal or of love?", "Which small decision changed the family most?"],
  },
  {
    slug: "the-architect-of-memories",
    title: "The Architect of Memories",
    year: "2024",
    image: "/images/book-3.jpg",
    color: "#e6d6b2",
    blurb: "A restorer repairing a centuries-old clock tower finds a ledger that records memories people paid to forget.",
    description: [
      "Mira Castellane restores old buildings for a living. When she opens the mechanism of a forgotten clock tower, she finds a ledger in a stranger's handwriting, and her own family name on the first page.",
      "Moving between the present and the city's past, this is a puzzle of a novel about what we choose to remember, and who gets to decide.",
    ],
    tags: ["Historical mystery", "Puzzle plot", "Atmospheric"],
    excerpt: [
      "The clock had stopped at eleven minutes past four, and nobody in the city could say in which year. Mira put her palm flat against the brass and felt, very faintly, something ticking that was not the clock.",
      "Inside the casing, wrapped in oilcloth, lay a book with her grandmother's name on the spine.",
    ],
    guide: ["Who decides what is worth forgetting?", "How does the building itself act as a character?", "Would you read the ledger?"],
  },
  {
    slug: "a-winter-in-prague",
    title: "A Winter in Prague",
    year: "2025",
    image: "/images/book-4.jpg",
    color: "#3d557d",
    blurb: "A translator arrives in a snowbound Prague to finish someone else's book and ends up finishing their story instead.",
    description: [
      "Anna Roth accepts a winter commission in Prague: to translate the last novel of a writer she never met. The manuscript ends mid-sentence, and the writer's family would rather it stayed that way.",
      "Among lamplit bridges and frozen streets, Anna learns that some stories are waiting for exactly one reader.",
    ],
    tags: ["Romance", "Historical fiction", "Winter read"],
    excerpt: [
      "Snow had settled on the bridge statues like a second, quieter congregation. Anna crossed slowly, the manuscript warm against her ribs, and counted the lamps until she lost count.",
      "The last page ended in the middle of a word. She decided, standing there, that she would finish it.",
    ],
    guide: ["What does a translator owe the author?", "Why does the manuscript stop where it does?", "How does the city shape the love story?"],
  },
];

export const quote = ["I never start with a plot.", "I start with a place", "I cannot stop thinking about."];

export const timeline = [
  { year: "2019", text: "Begins the first draft of The Silent Echo in a corner of her local bookshop." },
  { year: "2021", text: "The Silent Echo is published and becomes a book club favourite." },
  { year: "2022", text: "Where the River Bends brings a warmer, family-centred story." },
  { year: "2024", text: "The Architect of Memories introduces her first puzzle plot." },
  { year: "2025", text: "A Winter in Prague, her fourth novel, is published." },
];
