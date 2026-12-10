import type { SiteConfig } from "./types";

export const website3: SiteConfig = {
  id: "website3",
  brand: "Poppy Wren",
  author: "Poppy Wren",
  genre: "Children's picture books",
  tagline: "Gentle picture books for small, curious people",
  description:
    "Poppy Wren writes warm picture books about the Hollow Oak woodland, with read-aloud stories for ages 3 to 7, free activity sheets for families and classroom resources for teachers.",
  keywords: ["children's picture books", "read aloud books", "Poppy Wren", "Hollow Oak Tales", "bedtime stories for kids", "picture books for teachers"],
  email: "hello@poppywren.example",
  heroTitle: "Stories for small, curious people.",
  heroLine: "Cosy read-aloud picture books from the Hollow Oak woods, for ages 3 to 7 and the grown-ups reading with them.",
  newsletter: {
    title: "Join the Hollow Oak Post",
    text: "Letters from the woods: new books, printable activities and bedtime ideas, about once a month.",
    button: "Send me the letters",
    perk: "A free printable activity sheet to start",
  },
  about: {
    headline: "Stories that feel like being tucked in.",
    paragraphs: [
      "Poppy Wren writes picture books about small creatures with big feelings, set in the Hollow Oak woods where every problem can be solved with a kind word, a cup of acorn tea and a friend who listens.",
      "Her stories are written to be read aloud, with gentle rhythm, repeated lines for little voices to join in and a quiet ending that is ready for the lights to go off.",
      "Poppy also makes printable activity sheets and classroom guides, so the stories can carry on after the last page.",
    ],
    facts: [
      { label: "Age range", value: "3 to 7 years" },
      { label: "Series", value: "The Hollow Oak Tales" },
      { label: "Best for", value: "Bedtime, story time, classrooms" },
      { label: "Themes", value: "Kindness, courage, friendship, feelings" },
    ],
  },
  books: [
    {
      slug: "barnaby-and-the-borrowed-moon",
      title: "Barnaby and the Borrowed Moon",
      series: "The Hollow Oak Tales",
      order: 1,
      year: "Ages 3 to 6",
      status: "available",
      blurb: "Barnaby the badger borrows the moon for one night, and learns why it belongs to everyone.",
      description: [
        "When the moon gets stuck in the top of the oak tree, Barnaby the badger is sure he can keep it safe. But a borrowed moon is a lot to look after, and the woods are very dark without it.",
        "A gentle story about sharing, honesty and putting things right, with a refrain children love to chant along to.",
      ],
      tags: ["Sharing", "Bedtime", "Read aloud"],
      cover: 1,
    },
    {
      slug: "the-hedgehog-who-hated-hello",
      title: "The Hedgehog Who Hated Hello",
      series: "The Hollow Oak Tales",
      order: 2,
      year: "Ages 3 to 7",
      status: "available",
      blurb: "Hattie is too shy for hello. Her friends find a hundred other ways to say it.",
      description: [
        "Hattie the hedgehog curls into a ball whenever someone says hello. So her friends invent other greetings: a wiggle, a wave, a leaf passed hand to hand.",
        "A kind book for shy children and the people who love them, about finding your own way to say hello.",
      ],
      tags: ["Shyness", "Friendship", "Confidence"],
      cover: 2,
    },
    {
      slug: "mabel-mends-the-morning",
      title: "Mabel Mends the Morning",
      series: "The Hollow Oak Tales",
      order: 3,
      year: "Coming soon",
      status: "upcoming",
      blurb: "On a grumpy morning, Mabel the mouse sets out to stitch things back together.",
      description: [
        "Everything is going wrong in the woods today, and Mabel has a needle, some thread and a plan.",
        "Join the Hollow Oak Post to hear the moment it is ready.",
      ],
      tags: ["Feelings", "Kindness", "Upcoming"],
      cover: 3,
    },
  ],
  posts: [
    {
      slug: "five-ways-to-read-aloud-at-bedtime",
      title: "Five ways to make bedtime reading calmer",
      date: "2026-10-12",
      excerpt: "Small, gentle habits that help little ones wind down with a book.",
      body: [
        "A good bedtime story is as much about the ritual as the words. Dim the lights, pick a spot you always use and let your voice get slower toward the end of the book.",
        "Let your child choose the book, then let them turn the pages. Pause on pictures and ask what they notice, but save big questions for the morning.",
        "The last page should feel like a soft landing. Finish with the same sentence every night, and it quickly becomes the signal that sleep is next.",
      ],
    },
    {
      slug: "using-picture-books-in-the-classroom",
      title: "Using picture books in the classroom",
      date: "2026-09-03",
      excerpt: "Simple ideas for turning one story into a week of learning.",
      body: [
        "A picture book can anchor a whole week: read it on Monday, retell it with puppets on Tuesday, draw the setting on Wednesday, and write a new ending on Thursday.",
        "Repeated phrases are especially useful, because children can join in without pressure, which builds confidence for quieter readers.",
        "Teachers and librarians can request free activity sheets for each book through the contact page.",
      ],
    },
  ],
  faqs: [
    { q: "What age are the Hollow Oak Tales for?", a: "The books are written for ages 3 to 7. Younger children enjoy them as read-aloud stories and early readers can enjoy the repeated phrases on their own." },
    { q: "Are the books good for bedtime?", a: "Yes. They are written with gentle rhythm and calm endings designed to help children settle." },
    { q: "Do you offer resources for teachers and librarians?", a: "Yes. Activity sheets and discussion questions are available for each book. Get in touch and tell us about your class or library." },
    { q: "Can Poppy Wren visit a school or library?", a: "Poppy enjoys story-time visits and virtual readings. Use the contact page to share your date, age group and location." },
  ],
  nav: [
    { label: "Books", href: "/books" },
    { label: "Meet Poppy", href: "/about" },
    { label: "Grown-ups", href: "/journal" },
    { label: "Say hello", href: "/contact" },
  ],
  extras: {
    announce: "Mabel Mends the Morning is coming soon. Join the Hollow Oak Post to hear first.",
    teachers: ["Story-time guide|Questions and prompts to use before, during and after reading.", "Activity sheets|Printable colouring, matching and drawing pages for each book.", "School visits|In-person and virtual readings for classes and libraries."],
  },
};
