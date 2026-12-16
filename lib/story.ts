// The home page is shot like a film: each section is a scene with a slugline,
// a camera direction and a b-roll clip. The film look is only the style. Akshay
// is a freelancer who builds features, apps and security, and the copy says so.
// Every fact traces to lib/content.ts or lib/instagram.ts. No invented numbers.
//
// B-roll clips are HyperFrames compositions in /broll/<name>/index.html,
// rendered to /public/broll/<name>.mp4 (see broll/README.md).

export const opening = {
  hello: "Hey! I'm Akshay, a freelancer.",
  line: "I build features, apps and security, so people have something good to gather around.",
  /** Small credit line in the corner of the opening shot. */
  billing: ["Freelance", "Features", "Apps", "Security"],
  name: ["Akshay", "Maru"],
};

/** Scene 01: the why, in his own voice. */
export const why = {
  slug: "INT. A SMALL DESK IN INDIA — LATE NIGHT",
  camera: "Close-up",
  lines: ["I build things.", "Why?"],
  answer:
    "Because I want to build a community. People who learn, share and help each other. And I want to leave something that works for them: tools they can use, guides they can trust, a story they can see themselves in.",
  note: "Everything below is one of those things.",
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
}

/** Scene 02: what I create. Three shots, one per craft. */
export const shots: Shot[] = [
  {
    id: "features",
    n: "01",
    take: "Take 1",
    camera: "Low angle, tilt up",
    lens: "35mm · low angle",
    title: "Features",
    line: "AI features inside real products. Chat that streams, search on your own data, agents that use tools.",
    credit: "Juno at JupiterOne",
    proof: "Support cases solved 35% faster, with answers that stream in as you type.",
    href: "https://www.jupiterone.com/",
    hrefLabel: "jupiterone.com",
  },
  {
    id: "apps",
    n: "02",
    take: "Take 3",
    camera: "Slow dolly in",
    lens: "50mm · f/2.8",
    title: "Apps",
    line: "Whole apps, from the first screen to the model behind it. Free and open where I can.",
    credit: "miii-cli",
    proof: "An AI coding agent that tests its own work. 56 public releases, any model, free.",
    href: "https://miii.in/",
    hrefLabel: "miii.in",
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
    body: "Features, apps and security for teams who need AI they can trust. Planned, tested, shipped.",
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
  { years: "2026 — now", role: "Freelance AI engineer", where: "Features, apps & security" },
  { years: "2026", role: "Senior full-stack AI engineer", where: "Commotion" },
  { years: "2025 — 2026", role: "Senior LLM engineer", where: "JupiterOne · built Juno" },
  { years: "2023 — 2025", role: "Founder", where: "Remote Leaps · 40K+ users, acquired" },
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
  body: "Need a feature, an app, or AI you can trust? Tell me what you need. I build it with you, as your freelancer.",
};
