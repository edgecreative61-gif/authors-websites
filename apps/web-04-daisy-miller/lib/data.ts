export const author = {
  name: "Daisy Miller",
  tagline: "Gentle, funny picture books for little readers and the grown-ups reading with them",
  email: "hello@daisymiller.example",
  bio: [
    "Daisy Miller is an author and illustrator of picture books for ages 3 to 7. She writes and paints every page herself, usually at a wooden table in her garden, with a jar of pencils and far too many watercolours.",
    "Her books are gentle, funny and made for reading aloud: a fox looking for a lost sock, a bear who just wants a hug, a tree with big dreams and a cloud that needs a good night's sleep.",
    "Daisy visits schools and libraries, and sends a note and a sticker to every young reader who writes to the Storytime Club.",
  ],
};

export type Story = {
  slug: string;
  title: string;
  ages: string;
  image: string;
  color: string;
  blurb: string;
  pages: string[];
  guide: { activity: string; questions: string[] };
};

export const stories: Story[] = [
  {
    slug: "the-little-fox-who-lost-his-sock",
    title: "The Little Fox Who Lost His Sock",
    ages: "Ages 3 to 6",
    image: "/images/book-1.jpg",
    color: "#f4845f",
    blurb: "Fox has lost one stripy sock. With help from a hedgehog and a stump full of surprises, can he find it?",
    pages: [
      "Little Fox had two stripy socks, one for each paw. But one morning, there was only one!",
      "\"Have you seen my sock?\" he asked Hedgehog. Hedgehog hadn't, but he knew a very good place to look.",
      "Inside the old tree stump lay socks of every colour: spotty, stripy and sparkly. And right on top, the very one Fox had lost.",
    ],
    guide: { activity: "Sock match: pair up paper socks by colour and pattern.", questions: ["Where do you think the sock went?", "How did Hedgehog help?", "Have you ever lost something special?"] },
  },
  {
    slug: "where-do-clouds-go-to-sleep",
    title: "Where Do Clouds Go to Sleep?",
    ages: "Ages 2 to 5",
    image: "/images/book-2.jpg",
    color: "#6a63b8",
    blurb: "A dreamy bedtime story that follows one sleepy cloud, and the children and animals who tuck in beside it.",
    pages: [
      "When the sun went down, a small cloud yawned. \"Where do clouds go to sleep?\" asked Maya.",
      "\"Up here,\" whispered the cloud, \"where the stars are lanterns and the moon hums a lullaby.\"",
      "So Maya and her brother curled up in the soft white fluff, and the owl and the kitten, and the whole sky went quiet.",
    ],
    guide: { activity: "Cotton-wool clouds: glue them onto dark blue paper and add stars.", questions: ["What can you hear at bedtime?", "Where would you sleep if you could choose?", "What colour is the night sky?"] },
  },
  {
    slug: "the-tree-that-wanted-to-fly",
    title: "The Tree That Wanted to Fly",
    ages: "Ages 4 to 7",
    image: "/images/book-3.jpg",
    color: "#7fb069",
    blurb: "A cheerful old tree dreams of flying, and its woodland friends find a lovely way to make it come true.",
    pages: [
      "Every day, the old oak watched the birds swoop by. \"If only I could fly,\" it sighed.",
      "The squirrels couldn't lift a tree. The rabbits couldn't either. But the wind had an idea.",
      "It swirled through the branches, and the leaves rose like wings. For one whole afternoon, the tree flew, without leaving the ground.",
    ],
    guide: { activity: "Leaf wings: trace a leaf and decorate it as a wing.", questions: ["What do you wish you could do?", "How did the friends help the tree?", "Can a wish come true in a different way?"] },
  },
  {
    slug: "the-bear-who-wanted-a-hug",
    title: "The Bear Who Wanted a Hug",
    ages: "Ages 3 to 6",
    image: "/images/book-4.jpg",
    color: "#e0a030",
    blurb: "Bear has a big hug to give and nobody to give it to, until a small hedgehog and a hopeful rabbit come along.",
    pages: [
      "Bear had the biggest hug in the whole forest, and nobody to give it to.",
      "Rabbit was too busy. Bird was too high. Hedgehog was a little bit prickly.",
      "\"Could I have a hug?\" asked Hedgehog, very softly. And Bear, carefully, gave the gentlest hug there ever was.",
    ],
    guide: { activity: "Hug cards: make a card for someone who needs a hug today.", questions: ["How does Bear feel at the start?", "How can you ask for a hug?", "Who would you like to hug?"] },
  },
];

export const stickers = ["🦊", "⭐", "☁️", "🌳", "🐻", "🦔", "🦋", "🌈", "🐰", "🌻", "🌙", "🐦"];
export const crayons = ["#f4845f", "#ffd166", "#7fb069", "#5aa9d6", "#c77dff", "#8b5a2b"];

export const visit = [
  "A 40-minute story time with painting demonstration",
  "Suitable for nursery to Year 2 groups",
  "Free activity packs for every child",
  "Q and A about how picture books are made",
];
