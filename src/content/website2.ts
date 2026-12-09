import type { SiteConfig } from "./types";

export const website2: SiteConfig = {
  id: "website2",
  brand: "Naomi Okafor",
  author: "Dr. Naomi Okafor",
  genre: "Leadership books and speaking",
  tagline: "Practical leadership books for people who lead people",
  description:
    "Dr. Naomi Okafor writes practical leadership books on staying steady under pressure, having better conversations and leading teams through hard stretches. Explore the books and bring a workshop to your team.",
  keywords: ["leadership books", "leadership author", "Naomi Okafor", "leadership keynote speaker", "team workshops", "calm leadership"],
  email: "hello@naomiokafor.example",
  heroTitle: "Lead steadier. Decide faster.",
  heroLine: "Plain-spoken leadership books and workshops for managers who would rather get better than get busier.",
  newsletter: {
    title: "The Monday Note",
    text: "One short leadership idea each week, built to be used in your next meeting. Read it in two minutes.",
    button: "Join the Monday Note",
    perk: "Free one-page Decision Checklist",
  },
  about: {
    headline: "Leadership is a set of habits, not a personality.",
    paragraphs: [
      "Dr. Naomi Okafor writes and teaches on the everyday mechanics of leading people: how to run a hard conversation, how to decide with incomplete information, and how to stay steady when everyone else is not.",
      "Her books are short on theory and long on scripts, checklists and examples you can use the same afternoon. Teams and organisations bring her in for keynotes, leadership workshops and manager cohorts.",
      "She believes most leaders do not need more inspiration. They need a repeatable way to handle the next difficult Tuesday.",
    ],
    facts: [
      { label: "Focus", value: "Calm leadership, hard conversations, decisions" },
      { label: "Formats", value: "Books, keynotes, workshops, manager cohorts" },
      { label: "Best for", value: "First-time managers to senior leaders" },
      { label: "Approach", value: "Short, practical, tested with real teams" },
    ],
  },
  books: [
    {
      slug: "the-steady-leader",
      title: "The Steady Leader",
      subtitle: "How to stay clear when everyone is loud",
      series: "The Steady Series",
      order: 1,
      year: "Flagship book",
      status: "available",
      blurb: "A field guide to calm, clear leadership when the pressure is on.",
      description: [
        "The Steady Leader is a practical guide to keeping your head when deadlines slip, priorities collide and your team looks to you for the answer.",
        "Each chapter pairs a short story with a tool: a reset routine for the first ten minutes of a crisis, a one-page way to make a decision you can defend, and a script for telling people what you do not yet know.",
      ],
      tags: ["Leadership", "Decision making", "Managers"],
      cover: 1,
    },
    {
      slug: "ten-minute-conversations",
      title: "Ten-Minute Conversations",
      subtitle: "Scripts for the talks leaders put off",
      series: "The Steady Series",
      order: 2,
      year: "Companion book",
      status: "available",
      blurb: "Feedback, boundaries, bad news and raises: ten short talks you can have this week.",
      description: [
        "Most leaders know which conversation they are avoiding. This book gives you a structure, a first sentence and a plan for what to do when it goes sideways.",
        "Each chapter covers one common conversation, from giving direct feedback to resetting an overloaded workload, in under ten minutes of reading.",
      ],
      tags: ["Communication", "Feedback", "Management"],
      cover: 2,
    },
    {
      slug: "lead-through-the-dip",
      title: "Lead Through the Dip",
      subtitle: "Keeping a team together when momentum drops",
      series: "The Steady Series",
      order: 3,
      year: "In progress",
      status: "upcoming",
      blurb: "What to do in the long middle of a project, a reorganisation or a hard year.",
      description: [
        "Every team hits a stretch where the excitement is gone and the finish line is not visible. Lead Through the Dip is about that stretch.",
        "Join the Monday Note to hear first when it is ready and to read early chapters.",
      ],
      tags: ["Teams", "Morale", "Upcoming"],
      cover: 3,
    },
  ],
  posts: [
    {
      slug: "the-first-ten-minutes-of-a-crisis",
      title: "The first ten minutes of a crisis",
      date: "2026-10-05",
      excerpt: "A simple reset routine that stops you reacting and starts you leading.",
      body: [
        "When something goes wrong, the people around you read your face before they read your email. How you behave in the first ten minutes sets the tone for the next ten days.",
        "Here is the routine I teach: stop, state the facts, name what is still unknown, then choose one next action and one owner. Four steps, none of them dramatic.",
        "It will feel too simple the first time. That is the point. Simple is what you can still do when your pulse is up.",
      ],
    },
    {
      slug: "why-feedback-goes-wrong",
      title: "Why feedback goes wrong, and a better opening line",
      date: "2026-08-19",
      excerpt: "Most hard feedback fails in the first sentence. Here is how to start differently.",
      body: [
        "Feedback usually fails in the first sentence, because we spend it apologising or warming the person up for bad news. They hear the wind-up and stop listening.",
        "Try opening with the purpose and the observation: 'I want to talk about the client call on Thursday, because I think we can make the next one stronger.' Then describe what you saw, without judgement.",
        "You are not being harsh. You are being clear, which is the kinder thing.",
      ],
    },
  ],
  faqs: [
    { q: "Which Naomi Okafor book should I read first?", a: "Start with The Steady Leader if you want an overall approach, or Ten-Minute Conversations if there is one specific talk you need to have soon." },
    { q: "Does Naomi Okafor speak at conferences and company events?", a: "Yes. She offers keynotes, half-day workshops and multi-week manager cohorts. Use the contact page to share your audience size, date and goals." },
    { q: "Are the books for new managers or experienced leaders?", a: "Both. The tools are simple enough for a first-time manager and the examples are drawn from senior leadership situations." },
    { q: "Can I order books in bulk for my team?", a: "Yes. Get in touch with the number of copies and your timeline and we will reply with options." },
  ],
  nav: [
    { label: "Books", href: "/books" },
    { label: "Work with Naomi", href: "/contact" },
    { label: "About", href: "/about" },
    { label: "Insights", href: "/journal" },
  ],
  extras: {
    services: ["Keynote talks|Thirty to sixty minutes on staying steady, deciding well and leading through change.", "Team workshops|Half-day and full-day sessions where managers practise the tools on real situations.", "Manager cohorts|A small group, six weekly sessions, one habit built at a time."],
  },
};
