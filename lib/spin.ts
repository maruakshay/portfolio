// SPIN self-diagnosis on the home page: Situation → Problem → Implication → Need-payoff.
// The visitor picks a track (a new AI feature, or securing what they have),
// ticks what sounds like them, and the page recommends the right first step.
// Every claim about Akshay traces to lib/content.ts / lib/home.ts.

export type TrackId = "feature" | "security";

export interface SpinItem {
  id: string;
  text: string;
}

export interface SpinProblem extends SpinItem {
  /** What happens if this stays unsolved. Shown in the Implication step. */
  implication: string;
  /** Rough weight of the implication, 1–5. Drives the bar length. */
  weight: number;
}

export interface SpinTrack {
  id: TrackId;
  tab: string;
  tabHint: string;
  situation: SpinItem[];
  problems: SpinProblem[];
  payoff: { t: string; d: string }[];
}

export const spinTracks: Record<TrackId, SpinTrack> = {
  feature: {
    id: "feature",
    tab: "I need an AI feature",
    tabHint: "Chat or voice assistant, AI agents, search on your data, streaming interface",
    situation: [
      { id: "s-roadmap", text: "AI is on our roadmap. Customers or investors ask for it." },
      { id: "s-team", text: "My team knows the product well. Nobody on the team shipped an LLM feature to real users." },
      { id: "s-proto", text: "We have a prototype, or a Cursor / Lovable build. It works in the demo." },
      { id: "s-data", text: "The answers must come from our own documents, data or product." },
    ],
    problems: [
      {
        id: "p-wrong",
        text: "The AI invents facts or uses the wrong source.",
        implication: "Users stop trusting the feature after the first wrong answer. The number of support tickets increases.",
        weight: 5,
      },
      {
        id: "p-slow",
        text: "It is slow: a spinner, then a large block of text.",
        implication: "People leave before the answer arrives. You ship the feature, but nobody uses it.",
        weight: 3,
      },
      {
        id: "p-cost",
        text: "We do not know the cost per user after launch.",
        implication: "The AI bill grows faster than revenue. Then you stop the feature to save money.",
        weight: 4,
      },
      {
        id: "p-time",
        text: "Each week that we use to learn LLMs delays the roadmap.",
        implication: "A competitor ships the AI feature first. Then you must catch up.",
        weight: 4,
      },
      {
        id: "p-safe",
        text: "Enterprise customers need a secure feature from the first day.",
        implication: "The security questionnaire stops the deal. Then you build the feature again.",
        weight: 5,
      },
    ],
    payoff: [
      { t: "Shipped, not only a demo", d: "A working AI feature in the hands of real users. I build all of it: the streaming interface and the AI behind it." },
      { t: "Answers that people trust", d: "The answers come from your data. They show sources, and guardrails check each answer." },
      { t: "A known cost per user", d: "Caching and the correct model for each task. On Juno, each question used ~45% less AI work." },
    ],
  },
  security: {
    id: "security",
    tab: "I need a more secure AI app",
    tabHint: "Prompt injection, data leaks, auth, cost, reliability",
    situation: [
      { id: "s-live", text: "Our AI app is live, or it will be live soon, with real users and real data." },
      { id: "s-fast", text: "We built it fast, often with AI tools. Security was not the first priority." },
      { id: "s-ent", text: "Large customers ask for SOC2, GDPR or a security questionnaire." },
      { id: "s-bill", text: "Each month, someone asks about the AI bill." },
    ],
    problems: [
      {
        id: "p-inject",
        text: "We never tested for prompt injection or data leaks.",
        implication: "One special message can show the data of a different customer. That incident can end the account.",
        weight: 5,
      },
      {
        id: "p-keys",
        text: "We made keys, permissions and auth for the demo. We did not check them again.",
        implication: "Someone else finds a leaked key or a missing check first. Then you learn about it from them.",
        weight: 5,
      },
      {
        id: "p-quest",
        text: "We cannot answer the enterprise security questionnaire with confidence.",
        implication: "Your largest deal stops in procurement for months. Or it goes to a vendor who can answer.",
        weight: 4,
      },
      {
        id: "p-silent",
        text: "When the AI fails or hallucinates, we learn about it only from a customer.",
        implication: "Silent failures cause churn. Customers stop using the product and do not tell you why.",
        weight: 3,
      },
      {
        id: "p-bill",
        text: "AI cost increases faster than usage, and we do not know why.",
        implication: "Your margins decrease each month. The longer the waste continues, the harder the fix is.",
        weight: 3,
      },
    ],
    payoff: [
      { t: "Say yes to enterprise customers", d: "Protection against the OWASP LLM Top 10. I did the same work on Juno, in a SOC2 / GDPR product." },
      { t: "No silent failures", d: "Guardrails, output checks, logging and monitoring. You learn about problems before your customers do." },
      { t: "A smaller AI bill", d: "I find and fix wasted calls, large prompts and missing caching. I estimate the savings before I start." },
    ],
  },
};

export interface Recommendation {
  plan: string;
  why: string;
  meta: string;
}

/** Picks the right first step from what the visitor ticked. Simple and explainable. */
export function recommend(track: TrackId, problems: Set<string>): Recommendation {
  if (track === "feature") {
    if (problems.has("p-safe")) {
      return {
        plan: "AI Feature Sprint, security built in",
        meta: "2–6 weeks · From $4k",
        why: "You need the feature and enterprise security. I build it with the Trust Audit checks included, so you build it only one time.",
      };
    }
    return {
      plan: "AI Feature Sprint",
      meta: "2–6 weeks · From $4k",
      why: "You need a working AI feature for your users. We agree on the scope in a call. Then I build all of it: interface, AI and checks.",
    };
  }
  const severe = ["p-inject", "p-keys", "p-quest"].filter((p) => problems.has(p)).length;
  if (problems.size >= 3 || severe >= 2) {
    return {
      plan: "Full-App Hardening",
      meta: "4–6 weeks · $10k · Audit included",
      why: "You have many high-risk gaps. I audit the whole app, then I fix each gap, highest risk first. The audit is included in the price.",
    };
  }
  return {
    plan: "Production Trust Audit",
    meta: "~1 week · $1k–$3k · Counts toward Full-App Hardening",
    why: "Start small. You get a scored report, the 10 most important fixes in order of risk, and the estimated monthly savings. Then you decide.",
  };
}
