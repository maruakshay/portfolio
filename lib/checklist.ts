// The AI App Production Checklist, shown at /checklist.
// Built from the mii-ai-security playbook (github.com/maruakshay/mii-ai-security).
// 25 checks × 4 points = a Trust Score from 0 to 100.

export const POINTS_PER_CHECK = 4;

export interface Check {
  id: string;
  /** Short claim, true or false for the reader's app. */
  t: string;
  d: string;
}

export interface CheckSection {
  id: string;
  label: string;
  title: string;
  checks: Check[];
}

export const checklistHero = {
  label: "Free checklist · 25 checks · 5 minutes",
  title: ["Is your AI app", "ready for production?"],
  intro:
    "Tick each check that is true in production today, not planned. Each tick is worth 4 points. Your total is your Trust Score, from 0 to 100. Your ticks stay in this browser only.",
};

export const checklistSections: CheckSection[] = [
  {
    id: "prompts",
    label: "Security",
    title: "Prompts and output",
    checks: [
      {
        id: "c1",
        t: "User input is separate from your instructions.",
        d: "The system prompt and the user's text are in separate, labelled parts of the prompt. You never join them as one string.",
      },
      {
        id: "c2",
        t: "Outside content is marked as untrusted.",
        d: "Text from documents, web pages, emails and tool results gets a trust label (for example <doc trust=\"external\">) before it enters the prompt.",
      },
      {
        id: "c3",
        t: "Code checks every structured output.",
        d: "Before your app uses model output as JSON, SQL, a file path or tool arguments, a schema validator (Zod, Pydantic, JSON Schema) checks it. A failed check is logged as a security event.",
      },
      {
        id: "c4",
        t: "No secrets in prompts.",
        d: "No API key, password, token or connection string is in a system prompt or a prompt template.",
      },
    ],
  },
  {
    id: "data",
    label: "Security",
    title: "Data",
    checks: [
      {
        id: "c5",
        t: "Retrieval is scoped on the server.",
        d: "Your vector store gets the tenant and user filter as a hard query parameter. It is not an instruction in the prompt.",
      },
      {
        id: "c6",
        t: "Personal data is masked before the prompt.",
        d: "A masking step removes names, emails, phone numbers and account IDs from retrieved text before the model sees it.",
      },
      {
        id: "c7",
        t: "Each cache key includes the tenant.",
        d: "Every cache key for prompts or answers contains the tenant ID, so one customer can never get another customer's cached answer.",
      },
      {
        id: "c8",
        t: "Your AI provider does not train on your data.",
        d: "Your contract or admin settings confirm that API inputs are excluded from model training.",
      },
    ],
  },
  {
    id: "tools",
    label: "Security",
    title: "Tools and agents",
    checks: [
      {
        id: "c9",
        t: "Each request gets only the tools it is allowed to use.",
        d: "You build the tool list per request from the user's role. The model never sees the full tool registry.",
      },
      {
        id: "c10",
        t: "Tool arguments are validated.",
        d: "Each argument is checked for type, range, path traversal (../) and shell characters before the tool runs.",
      },
      {
        id: "c11",
        t: "Risky tools run in a sandbox.",
        d: "Code, shell, SQL and file tools run in an isolated environment with a time limit, no open network and no production credentials.",
      },
      {
        id: "c12",
        t: "Approvals fail closed.",
        d: "An action that needs human approval is cancelled when nobody answers. A timeout never approves it. Your app tracks the approval, not the model.",
      },
    ],
  },
  {
    id: "cost",
    label: "AI cost",
    title: "Spend you control",
    checks: [
      {
        id: "c13",
        t: "Rate limits sit at the edge.",
        d: "Your API gateway or edge proxy enforces a rate limit on every AI endpoint, not only your frontend.",
      },
      {
        id: "c14",
        t: "You cap tokens, not only requests.",
        d: "You count input and output tokens per account per time window, and you stop the account at a hard limit.",
      },
      {
        id: "c15",
        t: "Huge inputs are rejected.",
        d: "The server counts input tokens itself and rejects any request above your maximum before it reaches the model.",
      },
      {
        id: "c16",
        t: "Agent loops have a ceiling.",
        d: "Each agent workflow stops after a fixed number of tool calls (for example 25), logs the trace and waits for a restart.",
      },
      {
        id: "c17",
        t: "You know your cost per user.",
        d: "You can say what one active user costs you in AI spend each month, and you see when that number changes.",
      },
    ],
  },
  {
    id: "reliability",
    label: "Reliability",
    title: "Answers people can trust",
    checks: [
      {
        id: "c18",
        t: "Answers show real sources.",
        d: "Each answer cites the chunks it used, and your code checks that those chunks were really retrieved for this request.",
      },
      {
        id: "c19",
        t: "The app can say \"I don't know\".",
        d: "When the retrieved documents do not match the question well enough, the app refuses to guess.",
      },
      {
        id: "c20",
        t: "Every LLM call is logged.",
        d: "A wrapper records the model, prompt version, token counts, latency and user or session ID for each call.",
      },
      {
        id: "c21",
        t: "Logs do not leak.",
        d: "Your normal logs do not store raw prompts, raw outputs or raw retrieved text. If you keep those, they are in a separate store with strict access and a short retention time.",
      },
      {
        id: "c22",
        t: "Security events raise alerts.",
        d: "Injection attempts, rate-limit hits, failed authorization and unexpected tool calls create their own security events, and someone gets an alert.",
      },
      {
        id: "c23",
        t: "Cross-tenant leaks are tested before each deploy.",
        d: "A test puts a unique marker in tenant A's context and checks that tenant B can never see it.",
      },
      {
        id: "c24",
        t: "Quality and attacks are tested before each release.",
        d: "Automatic evals check answer quality and a fixed set of known prompt-injection attacks in CI.",
      },
      {
        id: "c25",
        t: "You have an incident playbook.",
        d: "A written plan says what a prompt injection looks like in your logs, which feature or tool you turn off first, and who does it.",
      },
    ],
  },
];

export const TOTAL_CHECKS = checklistSections.reduce((n, s) => n + s.checks.length, 0);

export interface Band {
  min: number;
  label: string;
  d: string;
  tone: "acid" | "volt" | "hot";
}

/** Highest band first. */
export const bands: Band[] = [
  {
    min: 85,
    label: "Ready for production",
    d: "Ready for real users and enterprise security questions. Keep it there with monitoring.",
    tone: "acid",
  },
  {
    min: 60,
    label: "Works, with gaps",
    d: "It works, but gaps remain. Fix them before you sign a large customer.",
    tone: "volt",
  },
  {
    min: 0,
    label: "High risk",
    d: "Start with the 3 quick wins below. Then fix the security checks first.",
    tone: "hot",
  },
];

export const bandFor = (score: number) => bands.find((b) => score >= b.min) ?? bands[bands.length - 1];

export const quickWins = [
  {
    t: "Draw your prompt boundary map",
    d: "Write out the full prompt your app sends and label each part as trusted or untrusted. If you cannot label every part, you do not have a security boundary yet.",
    checks: "Checks 1–2",
  },
  {
    t: "Move the tenant filter into the query",
    d: "Pass the tenant and user scope to your vector store as a hard filter. One prompt injection can get around a filter that lives only in the prompt.",
    checks: "Check 5",
  },
  {
    t: "Build the tool list per user",
    d: "Give each request only the tools that the user's role allows. This one change closes the most common way that agents get more access than they should.",
    checks: "Check 9",
  },
];

export const checklistSources = [
  "core-llm-prompt-security",
  "indirect-prompt-injection",
  "secrets-in-prompts-detection",
  "rag-security",
  "data-leakage-prevention",
  "model-caching-security",
  "third-party-model-risk",
  "tool-use-execution-security",
  "human-in-the-loop-bypass",
  "system-infrastructure-security",
  "inference-api-abuse-prevention",
  "llm-dos-resource-exhaustion",
  "ai-audit-logging",
  "multi-tenant-model-isolation",
  "ai-governance-and-incident-response",
];

export const playbookUrl = "https://github.com/maruakshay/mii-ai-security";
