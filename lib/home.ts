// Copy for the single-page home. Every claim traces to lib/content.ts
// (résumé, deep-dives, miii.in). Keep it that way: no invented numbers.

export const hero = {
  eyebrow: ["Full-time freelance AI engineer"],
  /** Two tracks in two lines: build the feature, then secure it. */
  headline: ["Build the AI.", "Make it secure."],
  sub: "Need a new AI feature, or an AI app you can trust with real customers? I will help you pick the right move, then build it with you.",
};

/** How I work: trust first, then deep understanding of the client's customers. */
export const approach = {
  label: "How I work",
  title: ["Trust first.", "Then we go deep."],
  intro:
    "Before I touch your code, we build trust. Then I go deeper: into your business, your customers and how they feel when they use your AI.",
  steps: [
    {
      n: "01",
      t: "Build trust",
      d: "A small, clear first step. Honest findings, plain language, no surprises. You see exactly what I see.",
    },
    {
      n: "02",
      t: "Understand your customers",
      d: "What they expect, what worries them, and where the AI lets them down. Their trust is what we are protecting.",
    },
    {
      n: "03",
      t: "Fix what matters to them",
      d: "Every fix is chosen for the people using your product, not just to pass a checklist.",
    },
  ],
};

/** "Why AI apps break in production": the three risks the offer fixes. */
export const risks = [
  {
    t: "Security",
    d: "Prompt injection, data leaks, weak auth and exposed keys. One incident can cost you your biggest customer.",
  },
  {
    t: "Cost",
    d: "AI bills that grow faster than revenue. Wasted calls, oversized prompts, no caching.",
  },
  {
    t: "Trust",
    d: "Hallucinated answers, silent failures, no monitoring. Customers stop relying on it.",
  },
];

export const faq = [
  {
    q: "Do you work with apps built with Cursor, Lovable, Bolt or Replit?",
    a: "Yes. Many of my clients used AI tools to build fast. Now their app must be ready for production.",
  },
  {
    q: "Which technologies do you use?",
    a: "React, Next.js, TypeScript, Node, Python and AWS. For AI: OpenAI, Anthropic, AWS Bedrock, Vercel AI SDK, LangChain, LangGraph, MCP and Ollama for local models.",
  },
  {
    q: "What is the Trust Score?",
    a: "A score from 0 to 100 that I give your app in the audit. It covers security, AI cost and reliability. You see a score for each area and a total, so you know what to fix first and can measure the change after the fixes.",
  },
  {
    q: "Do you need access to my code?",
    a: "For the audit, yes. I need read access to the repository and to a staging environment. I sign an NDA before I start.",
  },
  {
    q: "Do you test my live app for vulnerabilities?",
    a: "Only when you give me written permission. I prefer to test on staging.",
  },
  {
    q: "Which time zones do you work in?",
    a: "I live in India. I work remotely with teams in the US and the EU. We have shared work hours each day.",
  },
  {
    q: "Can I hire you just to build a feature?",
    a: "Yes. That is the AI Feature Sprint. I build chat and voice assistants, AI agents that use tools (MCP), search on your own data, and streaming interfaces. I include the security checks from the start, so you build the feature only one time.",
  },
];

/** What happens on the intro call. Removes the "what am I signing up for" doubt. */
export const callSteps = [
  { n: "01", t: "You show me the demo", d: "Or you describe the feature. You do not need slides or preparation." },
  { n: "02", t: "I tell you what can fail", d: "I show where it can fail in production: cost, accuracy, security and speed." },
  { n: "03", t: "You get the next steps", d: "You get a clear plan to ship it, if we work together or not." },
];

export interface ProofItem {
  /** Number to count up to. Omit for a word stat like "Sold". */
  value?: number;
  prefix?: string;
  suffix?: string;
  word?: string;
  label: string;
}

export const proofStrip: ProofItem[] = [
  { value: 40, suffix: "K+", label: "users on the AI SaaS that I founded" },
  { word: "Sold", label: "I sold that AI SaaS, Remote Leaps" },
  { value: 45, prefix: "~", suffix: "%", label: "less AI work per question on an enterprise assistant" },
  { word: "OWASP", label: "LLM Top 10 protection in a SOC2 / GDPR product" },
  { value: 58, label: "open AI-security guides that I maintain" },
];

export type PreviewKind = "juno" | "leaps" | "miii";

export interface WorkItem {
  id: PreviewKind;
  /** The result, said first: the hook line of the card. */
  outcome: string;
  /** Which production risks this project proves out. */
  tags: string[];
  /** One line on how it was hardened. */
  lead: string;
  index: string;
  org: string;
  title: string;
  kicker: string;
  summary: string;
  points: string[];
  stack: string[];
  href: string;
  hrefLabel: string;
  external: boolean;
}

export const selectedWork: WorkItem[] = [
  {
    id: "juno",
    outcome: "The team solves support cases 35% faster.",
    tags: ["Security", "Cost", "Enterprise trust"],
    lead: "I made it secure for SOC2 / GDPR enterprise customers. LLM costs decreased by ~45%.",
    index: "01",
    org: "JupiterOne · 2025–26",
    title: "Juno",
    kicker: "AI security assistant for enterprises",
    summary:
      "An AI assistant that answers questions from large companies about their own security. The answers appear word by word, with live tables of their systems.",
    points: [
      "Streaming answers and live data tables on AWS Bedrock",
      "Protection against the OWASP LLM Top 10 in a SOC2 / GDPR product",
      "~45% lower LLM cost and 25–40% faster answers, with evals, guardrails and token optimization",
    ],
    stack: ["React", "TypeScript", "AWS Bedrock", "SSE", "Braintrust"],
    href: "https://www.jupiterone.com/",
    hrefLabel: "jupiterone.com",
    external: true,
  },
  {
    id: "leaps",
    outcome: "40,000 users. Then I sold it.",
    tags: ["Trust", "Scale"],
    lead: "Its AI does not invent experience. 40K+ users in 25 countries trusted it. Then I sold the company.",
    index: "02",
    org: "Remote Leaps · founded & sold",
    title: "Remote Leaps",
    kicker: "AI résumé SaaS that I built and sold",
    summary:
      "I started an AI résumé product. I designed it, built it and grew it to 40,000+ users in 25 countries. Then I sold it. Its AI does not invent experience.",
    points: [
      "40K+ users in 25 countries",
      "A scoring model increased interview rates by 35%",
      "I led a team of 4: roadmap, architecture and hiring",
    ],
    stack: ["Next.js", "Fine-tuned scoring", "Constrained decoding"],
    href: "#experience",
    hrefLabel: "See the timeline",
    external: false,
  },
  {
    id: "miii",
    outcome: "An agent that corrects its own errors.",
    tags: ["Reliability"],
    lead: "The agent tests its own work. It reverses each change that causes a failure.",
    index: "03",
    org: "Open source · 56 releases",
    title: "miii-cli",
    kicker: "Open-source coding agent",
    summary:
      "You describe a change. The agent plans it, writes the code and runs your tests. It continues until the tests pass. It works with any model, also local models.",
    points: [
      "14+ AI providers, in the cloud or local",
      "Runs the tests until they pass, with automatic rollback",
      "Saves a checkpoint each turn. Asks before each risky step.",
    ],
    stack: ["TypeScript", "Node", "Ink", "MCP"],
    href: "/work/miii-cli",
    hrefLabel: "Read the deep-dive",
    external: false,
  },
];

/** One-line impact per role, keyed by `career[].org` in lib/content.ts. */
export const roleImpact: Record<string, string> = {
  Freelance: "Full time. I build AI features and make AI apps secure for clients worldwide.",
  Commotion: "I built an AI voice assistant for a large enterprise client, and I made it secure against prompt injection.",
  JupiterOne: "I designed and built Juno, the AI assistant of the company. LLM costs decreased by ~45%.",
  "Remote Leaps": "I founded an AI résumé SaaS, grew it to 40K+ users and sold it.",
  "Virtual Internships": "I led a TypeScript migration across 20+ services. Incidents decreased by 40%.",
  "Rapid Innovation": "I built a full NFT marketplace and mentored 5 junior engineers.",
  "KGN Technologies · TopDoc AI": "Accessible frontends for a state platform and for dental software. Engagement increased by 28%.",
};

export type SkillIcon = "rag" | "agents" | "evals" | "security" | "stream" | "three";

export interface Skill {
  icon: SkillIcon;
  title: string;
  body: string;
  span: "wide" | "narrow";
}

export const skills: Skill[] = [
  {
    icon: "rag",
    title: "AI & LLMs",
    body: "Chat and voice assistants with function calling and structured outputs, on OpenAI, Anthropic and AWS Bedrock. Answers come from your data, with sources.",
    span: "wide",
  },
  {
    icon: "agents",
    title: "AI Agents",
    body: "Agents that plan many steps, use tools through MCP and check their own work (LangGraph).",
    span: "narrow",
  },
  {
    icon: "evals",
    title: "Evals & Guardrails",
    body: "Automatic quality checks on AI answers in production (Braintrust, LLM-as-a-judge, RAGAS).",
    span: "narrow",
  },
  {
    icon: "security",
    title: "AI Security",
    body: "Reviews for prompt injection and data leaks, mapped to the OWASP LLM Top 10.",
    span: "wide",
  },
  {
    icon: "stream",
    title: "Streaming UIs",
    body: "React and Next.js interfaces that show answers word by word, with live tables and no spinners.",
    span: "wide",
  },
];

export type LabPreview = "terminal" | "grid" | "neuron" | "eye";

export interface LabItem {
  slug: string;
  name: string;
  tag: string;
  line: string;
  preview: LabPreview;
  external: { label: string; href: string };
}

export const lab: LabItem[] = [
  {
    slug: "miii-cli",
    name: "miii-cli",
    tag: "TypeScript · 56 releases",
    line: "A free coding agent. It works with any model, also local models.",
    preview: "terminal",
    external: { label: "miii.in", href: "https://miii.in/" },
  },
  {
    slug: "mii-ai-security",
    name: "mii-ai-security",
    tag: "58 guides · OWASP / MITRE",
    line: "A security playbook for teams that ship LLM apps. It maps to the OWASP LLM Top 10 and MITRE.",
    preview: "grid",
    external: { label: "GitHub", href: "https://github.com/maruakshay/mii-ai-security" },
  },
  {
    slug: "neuroatlas",
    name: "NeuroAtlas",
    tag: "3D · 5 scales · 15 disorders",
    line: "Zoom from the full brain to one nerve cell. See what a disease changes at each level.",
    preview: "neuron",
    external: { label: "Live", href: "https://neuroatlas-topaz.vercel.app" },
  },
  {
    slug: "eye-anatomy",
    name: "Eye Atlas",
    tag: "3D · ~248 KB",
    line: "A medically accurate 3D eye for patient education. Code makes the eye, so there is no 30 MB model file.",
    preview: "eye",
    external: { label: "Live", href: "https://eye-anatomy-delta.vercel.app" },
  },
];

export interface Reel {
  /** Instagram reel URL */
  href: string;
  /** Thumbnail in /public, e.g. "/reels/ai-1.jpg". */
  src: string;
  alt: string;
}

/**
 * Reel thumbnails per channel. Empty = the card shows a designed cover.
 * To add real ones: drop images into public/reels/ and list them here.
 */
export const reels: Record<"lifts", Reel[]> = {
  lifts: [],
};

/** Creator: the awareness side, ~40% of the site. First-person, numbers from lib/instagram.ts only. */
export const beyondWork = {
  label: "Creator · @akshaay.lifts",
  title: ["Away from work,", "I make content that people feel."],
  intro:
    "On Instagram I share my daily life: cerebral palsy, stammering and training. I want more people to understand these conditions. I want people who have them to feel seen.",
  pillars: [
    {
      t: "Cerebral palsy",
      d: "I show what life with unilateral CP is like. I show how I adapt my training, work and daily life.",
      href: "/cerebral-palsy",
      cta: "Read the CP guide",
    },
    {
      t: "Stammering",
      d: "I talk openly about stammering, so that people do not hide it or feel shame.",
    },
    {
      t: "Fitness",
      d: "I get stronger with a body that works differently. I show the hard days too.",
    },
  ] as { t: string; d: string; href?: string; cta?: string }[],
};
