// The home page is shot like a film: each section is a scene with a slugline,
// a camera direction and a b-roll clip. The film look is only the style. Akshay
// is a senior creative AI developer (freelance): six years shipping AI products,
// plus the 3D worlds, games and tools he builds. The copy says so, with proof.
// Every fact traces to lib/content.ts or lib/instagram.ts. No invented numbers.
//
// B-roll clips are HyperFrames compositions in /broll/<name>/index.html,
// rendered to /public/broll/<name>.mp4 (see broll/README.md).

export const opening = {
  hello: "Hey! I'm Akshay, a senior creative AI developer.",
  line: "Six years shipping AI that people use, from enterprise assistants to 3D worlds in the browser.",
  /** Small credit line in the corner of the opening shot. */
  billing: ["Open for freelance", "2026"],
  cta: "Book a free 20-minute call",
  name: ["Akshay", "Maru"],
};

/** Scene 01: the why, in his own voice. */
export const why = {
  slug: "INT. A SMALL DESK IN INDIA — LATE NIGHT",
  camera: "Close-up",
  lines: ["I build things.", "Why?"],
  answer:
    "Because I want to build a community. People who learn, share and help each other. And I want to leave something that works for them: tools they can use, guides they can trust, a story they can see themselves in.",
  note: "Everything above is one of those things.",
};

export type ReelId = "features" | "apps" | "security" | "community" | "builds";

export interface Shot {
  id: ReelId;
  n: string;
  take: string;
  camera: string;
  title: string;
  line: string;
  lens: string;
  /** The real thing this b-roll is cut from. */
  credit: string;
  proof: string;
  href: string;
  hrefLabel: string;
  /** Slug of the case study at /work/<slug>, when there is one. */
  caseStudy?: string;
}

/** Scene 02: what I create. Three shots, one per craft. */
export const shots: Shot[] = [
  {
    id: "features",
    n: "01",
    take: "Take 1",
    camera: "Low angle, tilt up",
    lens: "35mm · low angle",
    title: "AI features",
    line: "AI inside real products, built to senior standards. Chat that streams, search on your own data, agents that use tools, with evals and guardrails behind them.",
    credit: "Juno at JupiterOne",
    proof: "Cut LLM costs by ~45% and latency by 25–40% for JupiterOne's enterprise AI assistant, across 20+ React microfrontends.",
    href: "https://www.jupiterone.com/",
    hrefLabel: "jupiterone.com",
  },
  {
    id: "apps",
    n: "02",
    take: "Take 3",
    camera: "Slow dolly in",
    lens: "50mm · f/2.8",
    title: "Creative apps",
    line: "Whole products, from the first sketch to the model behind it. A 3D city with live traffic, a brain you can zoom into, a scanner 1 lakh+ people use.",
    credit: "miii-cli",
    proof: "An AI coding agent that tests its own work. 56 public releases, any model, free.",
    href: "https://miii.in/",
    hrefLabel: "miii.in",
    caseStudy: "miii-cli",
  },
  {
    id: "security",
    n: "03",
    take: "Take 2",
    camera: "Crane down, close-up",
    lens: "85mm · close",
    title: "Security",
    line: "AI that is safe to trust. Stop prompt injection, data leaks and exposed keys before customers see them.",
    credit: "mii-ai-security",
    proof: "58 open guides on the OWASP LLM Top 10, free for any team.",
    href: "https://github.com/maruakshay/mii-ai-security",
    hrefLabel: "github.com/maruakshay/mii-ai-security",
    caseStudy: "mii-ai-security",
  },
];

/** Scene 03: two worlds, cross-cut. Work by day, play by night. Same hands, same why. */
export const worlds = {
  slug: "INTERCUT — WORK / PLAY",
  title: ["Two worlds.", "One cut."],
  work: {
    tag: "World 01 · Work",
    camera: "Locked off, tripod",
    lens: "50mm · f/4",
    title: "By day, I build for your product.",
    body: "AI features, creative apps and security for teams who need AI they can trust. Planned, tested, shipped, with six years of senior work behind it.",
    items: ["Juno at JupiterOne", "miii-cli", "mii-ai-security"],
  },
  play: {
    tag: "World 02 · Play",
    camera: "Handheld, phone",
    lens: "24mm · f/1.8",
    title: "By night, I build for fun.",
    body: "No client, no deadline. A 3D eye, a brain you can zoom into, tiny tools. I share the builds on Instagram.",
    handle: "@akshaay.builds",
    also: "and I train with cerebral palsy on @akshaay.lifts",
  },
  bridge: "Same hands. Same why: make something useful, then make room for people.",
};

/** Scene 04: the story so far, rolled like film credits. */
export const credits = [
  { years: "2026 — now", role: "Senior creative AI developer", where: "Freelance · 14 products shipped" },
  { years: "2026", role: "Senior full-stack AI engineer", where: "Commotion" },
  { years: "2025 — 2026", role: "Senior software engineer, AI platform", where: "JupiterOne · Juno, ~45% cheaper" },
  { years: "2023 — 2025", role: "Founder · led a team of 4", where: "Remote Leaps · 40K+ users, acquired" },
  { years: "2023", role: "Senior software developer", where: "Virtual Internships · 25,000+ interns" },
  { years: "2020 — 2023", role: "Software developer", where: "Rapid Innovation and earlier" },
];

/** Scene 05: the community the work is for. */
export const community = {
  slug: "EXT. THE INTERNET — DAY",
  camera: "Pull out, wide",
  title: ["The work is for", "the people around it."],
  body: "On @akshaay.lifts I share life with cerebral palsy and stammering, and I train anyway. On @akshaay.builds I show the things I make for fun. In code I give away the tools I build.",
  stats: [
    { v: "102K", k: "views on @akshaay.lifts in 30 days" },
    { v: "40K+", k: "people used the AI product I founded" },
    { v: "56", k: "free releases of miii-cli" },
  ],
};

/** Scene 06: the next scene, with the visitor. */
export const nextScene = {
  slug: "INT. YOUR PRODUCT — NEXT",
  title: ["Let's build", "the next scene."],
  body: "Need an AI feature, a whole product, or something nobody has built yet? Bring the idea. I design it, build it and ship it, with six years of senior experience behind it.",
};
