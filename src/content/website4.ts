import type { SiteConfig } from "./types";

export const website4: SiteConfig = {
  id: "website4",
  brand: "Isolde Marrow",
  author: "Isolde Marrow",
  genre: "Epic fantasy",
  tagline: "Epic fantasy of ash, oaths and crowns worth burning for",
  description:
    "Isolde Marrow writes epic fantasy with sharp politics, old magic and costly oaths. Begin The Ashen Crown trilogy with A Throne of Cinders and explore the realms of Veyra.",
  keywords: ["epic fantasy books", "fantasy trilogy", "Isolde Marrow", "The Ashen Crown", "political fantasy", "fantasy novels"],
  email: "hello@isoldemarrow.example",
  heroTitle: "Every crown is built on ash.",
  heroLine: "Epic fantasy of old magic, sharp politics and an heir who was never meant to survive. Begin The Ashen Crown.",
  newsletter: {
    title: "Enter the realm early",
    text: "Join the Ashen Court for the map of Veyra, early chapters and first word of every release.",
    button: "Join the Ashen Court",
    perk: "Free map of Veyra and a short prequel story",
  },
  about: {
    headline: "I build worlds where every oath has a price.",
    paragraphs: [
      "Isolde Marrow writes epic fantasy about power, loyalty and the cost of keeping a promise. Her trilogy The Ashen Crown follows a disinherited heir in the realm of Veyra, where magic is rare, dangerous and owned by those with the most to lose.",
      "She is drawn to stories where politics matter as much as swords, and where the quiet conversations in torchlit corridors change more than any battle.",
      "Isolde draws every map by hand before writing a word, and answers reader letters from the Ashen Court herself.",
    ],
    facts: [
      { label: "Series", value: "The Ashen Crown (trilogy)" },
      { label: "Genre", value: "Epic and political fantasy" },
      { label: "World", value: "The realms of Veyra" },
      { label: "Tone", value: "Dark, character-driven, high stakes" },
    ],
  },
  books: [
    {
      slug: "a-throne-of-cinders",
      title: "A Throne of Cinders",
      series: "The Ashen Crown",
      order: 1,
      year: "Book 1",
      status: "available",
      blurb: "An exiled heir returns to a burning court with a stolen name and one chance to claim the crown.",
      description: [
        "Seven years after the fire that took her family, Edda Vael returns to the capital under a false name. The court believes her dead. The throne believes it owns her.",
        "To claim what is hers, she must win allies among her enemies, outwit a council that profits from her silence, and decide whether the old magic sleeping in the ashes is worth waking.",
      ],
      tags: ["Epic fantasy", "Political intrigue", "Trilogy opener"],
      cover: 1,
    },
    {
      slug: "the-salt-oath",
      title: "The Salt Oath",
      series: "The Ashen Crown",
      order: 2,
      year: "Book 2",
      status: "available",
      blurb: "Crowned and surrounded, Edda must keep an oath that will cost her the people she trusts.",
      description: [
        "With the crown on her head and half the kingdom against her, Edda sails for the salt realms to bargain with a queen who owes her nothing.",
        "The price of an army is an oath, and in Veyra, oaths are not metaphors. They are binding, and they are always collected.",
      ],
      tags: ["Epic fantasy", "Sea power", "Oaths"],
      cover: 2,
    },
    {
      slug: "the-last-ember",
      title: "The Last Ember",
      series: "The Ashen Crown",
      order: 3,
      year: "Finale",
      status: "upcoming",
      blurb: "The trilogy ends where it began: in fire.",
      description: [
        "The final book of The Ashen Crown brings every oath due, every secret out and every claimant to the same burning hall.",
        "Join the Ashen Court to be first to read the opening chapter.",
      ],
      tags: ["Epic fantasy", "Finale", "Upcoming"],
      cover: 3,
    },
  ],
  posts: [
    {
      slug: "how-i-draw-a-map-before-i-write",
      title: "Why I draw the map before I write a word",
      date: "2026-10-20",
      excerpt: "Geography is plot. A look at how a hand-drawn map shapes an entire trilogy.",
      body: [
        "Every book in The Ashen Crown began with a map. Rivers decide where armies can march, mountains decide who is safe, and a harbour decides who is rich enough to start a war.",
        "I draw the map first, in pencil, and then I let the characters get lost on it. A journey that takes nine days on the page should take nine days on the map.",
        "Readers sometimes tell me they flip back to the map at three in the morning. That is the best review I can get.",
      ],
    },
    {
      slug: "writing-magic-with-a-cost",
      title: "Writing magic with a cost",
      date: "2026-08-08",
      excerpt: "Why the best magic systems are really systems of consequences.",
      body: [
        "In Veyra, magic is not free. Every working takes something from the person who casts it: a memory, a year, a name. The cost is what makes it interesting.",
        "When a character chooses to use magic, the reader should lean forward and wince a little. The question is never whether it will work, but what it will take.",
        "A good rule of thumb: if the magic can solve the plot for free, you do not have a plot. You have a shortcut.",
      ],
    },
  ],
  faqs: [
    { q: "Where should I start with Isolde Marrow's books?", a: "Start with A Throne of Cinders, the first book in The Ashen Crown trilogy. The books are meant to be read in order." },
    { q: "Is The Ashen Crown a finished series?", a: "Books one and two are available. The final book, The Last Ember, is in progress. Join the Ashen Court to be told first." },
    { q: "What is the series like?", a: "Dark, character-driven political fantasy with a cost-driven magic system. Think court intrigue, old oaths and hard choices." },
    { q: "Is there a map of Veyra?", a: "Yes. Subscribers receive a free hand-drawn map of the realms of Veyra." },
  ],
  nav: [
    { label: "The Trilogy", href: "/books" },
    { label: "The Author", href: "/about" },
    { label: "Chronicle", href: "/journal" },
    { label: "Contact", href: "/contact" },
  ],
  extras: {
    announce: "The final book, The Last Ember, is in progress. Join the Ashen Court for the map of Veyra.",
    realms: ["The Ashen Reach|A scorched kingdom ruled from a court of smoke and old grudges.", "The Salt Realms|Harbour queens who trade in oaths, ships and secrets.", "The Hollow Peaks|Cold mountains where the oldest magic still sleeps."],
  },
};
