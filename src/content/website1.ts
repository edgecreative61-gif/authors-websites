import type { SiteConfig } from "./types";

export const website1: SiteConfig = {
  id: "website1",
  brand: "Elias Crane",
  author: "Elias Crane",
  genre: "Legal thrillers",
  tagline: "Legal thrillers where the truth is the hardest witness",
  description:
    "Elias Crane writes courtroom thrillers about defense lawyers, buried evidence and verdicts that cost more than anyone planned. Start the Verdict Line series with The Quiet Docket.",
  keywords: ["legal thriller books", "courtroom thriller series", "Elias Crane", "Verdict Line series", "defense attorney novels"],
  email: "hello@eliascrane.example",
  heroTitle: "The truth takes the stand.",
  heroLine: "Courtroom thrillers about the lawyers who argue it and the people who would rather it stayed buried.",
  newsletter: {
    title: "Get the first chapter before anyone else",
    text: "One email when a new book is ready, with the opening chapter free. No spam, unsubscribe in one click.",
    button: "Send me chapter one",
    perk: "Free opening chapter of The Quiet Docket",
  },
  about: {
    headline: "I write about people who have to decide who to believe.",
    paragraphs: [
      "Elias Crane writes legal thrillers set in small-town courthouses and big-city holding cells, where the paperwork is boring and the stakes are not. His books follow public defender Mara Voss through cases that start as routine and end somewhere much darker.",
      "Every story begins with a question Elias could not stop asking: what does a lawyer owe a client who may be lying, and what does a client owe the truth? The books are fast, but they take their time with the people inside the process.",
      "When he is not drafting, he reads court transcripts for fun, walks a lot, and answers reader mail personally.",
    ],
    facts: [
      { label: "Series", value: "The Verdict Line" },
      { label: "Genre", value: "Legal thriller" },
      { label: "Lead character", value: "Mara Voss, public defender" },
      { label: "Reading order", value: "Each book stands alone; best in order" },
    ],
  },
  books: [
    {
      slug: "the-quiet-docket",
      title: "The Quiet Docket",
      series: "The Verdict Line",
      order: 1,
      year: "Book 1",
      status: "available",
      blurb: "A routine arraignment. A client who will not say a word. A file that should not exist.",
      description: [
        "Public defender Mara Voss expects an easy Monday: a quiet defendant, a minor charge, a judge who wants to go home. Then the prosecutor withdraws, the court clerk goes missing, and the case file is replaced with one that belongs to someone else.",
        "To free a client who refuses to defend himself, Mara has to find out who benefits from his silence, before the county decides it is easier to make an example of her.",
      ],
      tags: ["Legal thriller", "Standalone start", "Courtroom"],
      cover: 1,
    },
    {
      slug: "sworn-under-salt",
      title: "Sworn Under Salt",
      series: "The Verdict Line",
      order: 2,
      year: "Book 2",
      status: "available",
      blurb: "A harbor town, a drowned witness, and an oath nobody can afford to keep.",
      description: [
        "When a key witness is pulled from the harbor the night before trial, Mara Voss is sent to a coastal county where everyone is related and everyone is lying politely.",
        "The deeper she digs into the fishing families and the one rich developer they all owe, the clearer it becomes that the trial was never meant to reach a verdict.",
      ],
      tags: ["Legal thriller", "Small town", "Mystery"],
      cover: 2,
    },
    {
      slug: "motion-to-vanish",
      title: "Motion to Vanish",
      series: "The Verdict Line",
      order: 3,
      year: "Coming next",
      status: "upcoming",
      blurb: "Mara's own name turns up on a sealed motion she never filed.",
      description: [
        "The third Verdict Line novel puts Mara Voss on the wrong side of the bar. A sealed motion bearing her signature is filed in a case she has never touched, and the only person who can explain it has just disappeared.",
        "Join the list to read the opening chapter the week it is ready.",
      ],
      tags: ["Legal thriller", "Upcoming"],
      cover: 3,
    },
  ],
  posts: [
    {
      slug: "how-i-research-a-courtroom-scene",
      title: "How I research a courtroom scene",
      date: "2026-09-14",
      excerpt: "Transcripts, bench conferences and the small procedural details that make a trial feel true.",
      body: [
        "The most useful thing I ever read for a trial scene was a dull transcript. Real courtrooms are full of interruptions, housekeeping and objections that go nowhere. Fiction trims that, but only after you know what it looks like.",
        "I read two or three transcripts for every trial I write, looking for rhythm: how a lawyer rephrases a question after an objection, how long a judge lets a witness ramble, what gets said at sidebar when the jury cannot hear.",
        "Then I throw most of it away and keep the three details a reader would never invent. That is usually all it takes to make a scene feel like it happened.",
      ],
    },
    {
      slug: "why-mara-voss-is-a-public-defender",
      title: "Why Mara Voss is a public defender",
      date: "2026-07-02",
      excerpt: "The case for writing a lawyer who never has enough time, money or sleep.",
      body: [
        "Thrillers like a hero with resources. I wanted one with a caseload. A public defender has to be good fast, with whatever the file gives her, for clients nobody else is standing next to.",
        "That pressure shapes everything about Mara: her shortcuts, her temper, her stubborn respect for a client who is difficult. It also makes the plots honest. She cannot hire an investigator, so she has to knock on the door herself.",
      ],
    },
  ],
  faqs: [
    { q: "What order should I read the Verdict Line books in?", a: "Start with The Quiet Docket, then Sworn Under Salt. Each novel has its own case and ending, but the characters develop across the series, so publication order is best." },
    { q: "Are the Elias Crane books standalone?", a: "Yes. Every book resolves its main case. Reading in order rewards you with running relationships and small callbacks, but you can begin with any book." },
    { q: "Is there a lot of legal jargon?", a: "Very little. The legal process is explained through the characters, so you can follow every twist without a law degree." },
    { q: "Where can I buy the books?", a: "Each book page links to the retailer listing. Paperback and ebook editions are available." },
  ],
  nav: [
    { label: "Books", href: "/books" },
    { label: "About", href: "/about" },
    { label: "Journal", href: "/journal" },
    { label: "Contact", href: "/contact" },
  ],
  extras: {
    announce: "Book 3, Motion to Vanish, is coming soon. Join the list for chapter one.",
    seriesName: "The Verdict Line",
    seriesLine: "Three cases. One lawyer. Read them in order or jump in anywhere.",
  },
};
