// ─────────────────────────────────────────────────────────────────────────
// EDIT ME: services, availability and testimonials.
// Anything in [BRACKETS] is a placeholder that still needs a real value.
// ─────────────────────────────────────────────────────────────────────────

/** Small line under the hero CTAs, with a green dot. */
export const availability = "I work with a small number of clients at a time.";

export interface Plan {
  name: string;
  /** Short meta line: timeline. */
  meta: string;
  /** Price anchor, e.g. "From $2,500". Leave out to hide. */
  price?: string;
  includes: string[];
  /** Optional "You get" deliverable line. */
  deliverable?: string;
  cta: string;
  featured?: boolean;
  /** Ongoing monthly plan: shown as one line under the priced cards. */
  monthly?: boolean;
}

// Prices set 2026-12-17 after a market check (US senior AI contractors run
// about $130–235/hr). Sprint ≈ $90–110/hr; audit stays a low-cost way in.

export const plans: Plan[] = [
  {
    name: "AI Feature Sprint",
    price: "From $9k",
    meta: "From 2–3 weeks · Most land at $12k–$20k",
    includes: [
      "Chat or voice AI assistants, AI agents with tools and MCP, search on your own data, or automation",
      "Streaming interface in React / Next.js: answers appear word by word, with no spinners",
      "Answers that come from your data, with sources, guardrails and evals",
      "You know the cost per user before launch: caching and model routing",
      "Security checks from the Trust Audit, from the first day",
    ],
    deliverable: "A working AI feature for real users, with the code, the documents and a handover.",
    cta: "Plan my feature",
    featured: true,
  },
  {
    name: "Production Trust Audit",
    price: "$3k–$5k",
    meta: "~1 week · Fixed price",
    includes: [
      "Security review of the web app: auth, permissions, data exposure, secrets and rate limits",
      "AI security review against the OWASP LLM Top 10: prompt injection, data leaks and unsafe output",
      "AI cost review: caching, model choice, prompt size and wasted calls",
      "Reliability and trust: guardrails against hallucination, error handling and monitoring",
    ],
    deliverable:
      "A scored report with your Trust Score (0–100 across security, AI cost and reliability), the 10 most important fixes in order of risk, and the monthly savings I estimate. The audit fee counts toward Full-App Hardening.",
    cta: "Book the audit",
  },
  {
    name: "Full-App Hardening",
    price: "From $18k",
    meta: "4–6 weeks · Scope set after the audit · Audit included",
    includes: [
      "The Trust Audit of the whole app is included. I fix each issue, highest risk first.",
      "App security: auth, permissions, secrets, APIs, rate limits and data access",
      "AI security against the OWASP LLM Top 10: prompt injection, data leaks and unsafe output",
      "Guardrails, output validation and fallbacks for each AI feature",
      "Lower AI cost: caching, model routing and smaller prompts",
      "Logging, monitoring and alerts, so that you know about failures before your customers do",
      "Automatic tests and evals in CI, so that the fixes stay fixed",
      "Security documents for enterprise questionnaires (SOC2 / GDPR readiness)",
    ],
    deliverable:
      "A secure, monitored app with a smaller AI bill. You get your Trust Score (0–100) before and after, all fixes in your code, a handover document and 2 weeks of support.",
    cta: "Harden my app",
  },
  {
    name: "Production Partner (monthly)",
    price: "From $2.5k/month",
    meta: "Ongoing, monthly",
    monthly: true,
    includes: [
      "I monitor security, cost and AI quality",
      "A monthly report on cost and risk",
      "Help with the security questionnaires of your customers",
      "Fast fixes and updates when you need them",
    ],
    cta: "Discuss a monthly plan",
  },
];

/**
 * Founding-client offer, shown above the plans. Lower `spotsLeft` by one each
 * time a client takes it; at 0 the banner hides itself.
 */
export const foundingOffer = {
  spotsLeft: 3,
  discount: "30% off",
  ask: "a short testimonial and permission to write up the project as a case study",
};

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

/**
 * Replace the placeholders with real quotes. Entries still holding a
 * [PLACEHOLDER] (or empty) are skipped, and the whole section hides when
 * none are left.
 */
export const testimonials: Testimonial[] = [
  { quote: "[TESTIMONIAL QUOTE]", name: "[NAME]", role: "[ROLE, COMPANY]" },
  { quote: "[TESTIMONIAL QUOTE]", name: "[NAME]", role: "[ROLE, COMPANY]" },
  { quote: "[TESTIMONIAL QUOTE]", name: "[NAME]", role: "[ROLE, COMPANY]" },
];

const isFilled = (s: string) => s.trim() !== "" && !/^\[.*\]$/.test(s.trim());

export const realTestimonials = testimonials.filter((t) => isFilled(t.quote) && isFilled(t.name));

/**
 * "Get the AI App Production Checklist" card, shown next to the security
 * playbook on the home page. Hidden until `endpoint` is set.
 *
 * The checklist itself: docs/ai-production-checklist.md (25 checks, from mii-ai-security).
 * TODO [FORM ENDPOINT]: paste a Formspree / ConvertKit / Resend URL. The form
 * POSTs JSON `{ email, source }` to it.
 */
export const leadMagnet = {
  endpoint: "",
  blurb: "25 checks across security, AI cost and reliability, with a Trust Score from 0 to 100. Based on my open AI-security playbook.",
};
