export interface Guide {
  slug: string;
  title: string;
  dek: string;
  readTime: string;
  sections: { heading: string; body: string[]; table?: { head: string[]; rows: string[][] } }[];
}

export const guides: Guide[] = [
  {
    slug: "how-to-choose-gsm",
    title: "How to choose GSM",
    dek: "What the number on the fabric actually means, and which one your merch needs.",
    readTime: "4 min",
    sections: [
      {
        heading: "GSM, in one line",
        body: [
          "GSM is grams per square metre: how much a square metre of the fabric weighs. Higher GSM means denser, heavier fabric. It doesn't automatically mean better; it means different.",
        ],
      },
      {
        heading: "The quick chart",
        body: ["Use this as a starting point, then feel the swatches. We'll courier them if you can't visit."],
        table: {
          head: ["GSM", "Feels like", "Use it for"],
          rows: [
            ["140–160", "Light, airy", "Sports tees, race tees, jerseys"],
            ["180", "Everyday tee", "Events, giveaways, run clubs"],
            ["220–240", "Substantial", "Polos, heavyweight and oversized tees"],
            ["260", "Structured", "Premium polos, uniforms that last"],
            ["300–320", "Light fleece", "Crewnecks, warm-climate sweats"],
            ["420+", "Proper winter", "Batch hoodies, zip layers"],
          ],
        },
      },
      {
        heading: "Our rule of thumb",
        body: [
          "If people will wear it once, go light. If you want it worn for years, go heavier. And in Mumbai humidity, 180–240 is the sweet spot for tees.",
        ],
      },
    ],
  },
  {
    slug: "screen-vs-dtf-vs-dtg",
    title: "Screen print vs DTF vs DTG",
    dek: "Three ways to put art on a tee, and how to pick by quantity, colours and budget.",
    readTime: "5 min",
    sections: [
      {
        heading: "The short version",
        body: [
          "Screen print wins on big runs of bold artwork. DTF wins on small runs, full colour and dark fabrics. DTG wins on softness for one-offs on cotton.",
        ],
      },
      {
        heading: "Side by side",
        body: [],
        table: {
          head: ["", "Screen", "DTF", "DTG"],
          rows: [
            ["Best quantity", "50+", "1–200", "1–50"],
            ["Colours", "1–6 spot", "Unlimited", "Unlimited"],
            ["Feel", "Ink layer", "Thin film", "Softest"],
            ["Dark fabrics", "Great", "Great", "OK with pretreat"],
            ["Same-day?", "No", "Yes", "Sometimes"],
          ],
        },
      },
      {
        heading: "When we'll tell you to switch",
        body: [
          "If you want 30 tees with a six-colour design, screen setup costs will eat your budget: DTF is cheaper. If you want 800 tees with a one-colour logo, screen print will beat everything on price per piece.",
        ],
      },
    ],
  },
  {
    slug: "size-chart",
    title: "Size chart & how to measure",
    dek: "Get the size list right the first time. Measure a tee you already love.",
    readTime: "3 min",
    sections: [
      {
        heading: "How to measure",
        body: [
          "Lay your favourite tee flat. Chest: measure straight across, armpit to armpit, and double it. Length: from the highest point of the shoulder to the hem.",
        ],
      },
      {
        heading: "Regular-fit tee (inches)",
        body: ["Oversized runs roughly two inches wider and one inch longer per size."],
        table: {
          head: ["Size", "Chest", "Length"],
          rows: [
            ["XS", "36", "26"],
            ["S", "38", "27"],
            ["M", "40", "28"],
            ["L", "42", "29"],
            ["XL", "44", "30"],
            ["2XL", "46", "31"],
            ["3XL", "48", "32"],
          ],
        },
      },
      {
        heading: "Size lists for teams",
        body: [
          "We send you a simple form link, your team fills it in, and we lock the list when you approve. No more chasing forty people on a group chat.",
        ],
      },
    ],
  },
  {
    slug: "planning-a-tournament-kit",
    title: "Planning a tournament kit",
    dek: "A timeline for organisers: from first sketch to every team walking out matching.",
    readTime: "6 min",
    sections: [
      {
        heading: "Work backwards from match day",
        body: [
          "For 4–8 teams, start five weeks out. That gives a week for design, a week for size lists and names, two weeks of production and a buffer for courier.",
        ],
      },
      {
        heading: "What a full kit usually includes",
        body: [],
        table: {
          head: ["Piece", "Who", "Typical method"],
          rows: [
            ["Jersey", "Players", "Sublimation"],
            ["Shorts", "Players", "Sublimation"],
            ["Socks", "Players", "Knit"],
            ["Referee kit", "Officials", "Sublimation"],
            ["Organiser polo", "Staff", "Embroidery"],
            ["Volunteer tee", "Crew", "DTF / screen"],
            ["Cap & kit bag", "Everyone", "Embroidery / screen"],
          ],
        },
      },
      {
        heading: "Names and numbers without mistakes",
        body: [
          "We proof every player name in a shared sheet and print a per-team checklist. If a name is wrong, it's caught before it's pressed.",
        ],
      },
    ],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
