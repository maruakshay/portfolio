"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface Message {
  role: "User" | "Assistant";
  content: string;
}

type Status = "idle" | "streaming" | "error";

const INITIAL: Message = {
  role: "Assistant",
  content:
    "Hey! I'm Akshay's AI. I know his real story: the work at JupiterOne and Commotion, miii, the AI security guides, and why he builds for a community. What would you like to know?",
};

const PROMPTS = [
  "What is miii, the Claude Code alternative?",
  "Walk me through the JupiterOne work.",
  "Why does Akshay build things?",
  "Can he build a feature for my app?",
];

function Cue({ who }: { who: string }) {
  return (
    <span className="mb-2 block font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-faint">{who}</span>
  );
}
function Thinking() {
  return (
    <p aria-live="polite" className="flex items-center gap-3 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ink-faint">
      <span className="rec-dot" aria-hidden />
      Akshay (V.O.) is thinking
    </p>
  );
}


export function ChatFull({ embedded = false }: { embedded?: boolean } = {}) {
  const [messages, setMessages] = useState<Message[]>([INITIAL]);
  const [input, setInput] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const reduce = useReducedMotion();

  const streaming = status === "streaming";

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  }, [messages, reduce]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const send = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || streaming) return;

      const next = [...messages, { role: "User" as const, content: trimmed }];
      setMessages(next);
      setInput("");
      setStatus("streaming");

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: next }),
        });
        if (!res.ok || !res.body) throw new Error("bad response");

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        setMessages((p) => [...p, { role: "Assistant", content: "" }]);

        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value, { stream: true });
          setMessages((p) => {
            const last = p[p.length - 1];
            return [...p.slice(0, -1), { ...last, content: last.content + chunk }];
          });
        }
        setStatus("idle");
      } catch {
        setStatus("error");
      }
    },
    [messages, streaming],
  );

  function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send(input);
    }
  }

  return (
    <div className={embedded ? "flex h-full min-h-0 flex-col" : "relative isolate flex h-[calc(100dvh-var(--chrome-h,80px))] flex-col"}>
      {!embedded && <div aria-hidden className="sun-wash pointer-events-none absolute inset-x-0 -top-20 -z-10 h-[70%]" />}

      {/* Log: the interview, set like a script */}
      <div className="flex-1 overflow-y-auto">
        <div className={`mx-auto max-w-2xl space-y-10 px-6 text-[1.0625rem] leading-[1.7] md:px-8 ${embedded ? "py-6" : "pb-16 pt-10 sm:pt-16"}`}>
          {!embedded && (
            <header className="pb-6">
              <p className="flex flex-wrap items-center gap-3 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ink-faint">
                <span className="rounded-full bg-ink px-2.5 py-1 text-sun">Interview</span>
                INT. A QUIET ROOM — ANY TIME
              </p>
              <h1 className="mt-8 text-[clamp(2.6rem,7vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.055em]">
                Ask me anything.
              </h1>
              <p className="mt-5 max-w-[42ch] text-[1.1rem] leading-[1.6] text-ink/65">
                An AI that answers as me, from my real résumé. Ask about the work, why I build, or if I fit your project.
              </p>
            </header>
          )}

          {messages.map((m, i) =>
            m.role === "User" ? (
              <div key={i} className="ml-auto w-fit max-w-[85%] rounded-[22px] rounded-br-md bg-ink px-5 py-3 text-canvas">
                <span className="sr-only">You: </span>
                {m.content}
              </div>
            ) : m.content ? (
              <div key={i}>
                <Cue who="Akshay (V.O.)" />
                <div className="prose-folio text-ink/80 [&_li]:mb-1 [&_p]:mb-3 [&_ul]:mb-3 [&_*:last-child]:mb-0">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.content}</ReactMarkdown>
                </div>
              </div>
            ) : (
              <Thinking key={i} />
            ),
          )}

          {streaming && messages[messages.length - 1]?.role === "User" && <Thinking />}

          {status === "error" && (
            <p role="alert" className="rounded-2xl bg-sun-soft px-4 py-3 text-ink">
              Cut. Something broke on my end. Try again, or just email me.
            </p>
          )}

          {messages.length === 1 && status === "idle" && (
            <div className="flex flex-wrap gap-2.5 pt-2">
              {PROMPTS.map((p) => (
                <button
                  key={p}
                  onClick={() => send(p)}
                  className="rounded-full border border-rule bg-canvas-deep px-4 py-2 text-left text-[0.95rem] text-ink/75 transition-colors hover:border-ink hover:text-ink"
                >
                  {p}
                </button>
              ))}
            </div>
          )}
          <div ref={endRef} />
        </div>
      </div>

      {/* Input: one white pill, black send button */}
      <div className="bg-gradient-to-t from-canvas via-canvas to-transparent">
        <div className="mx-auto max-w-2xl px-6 pb-5 pt-3 md:px-8">
          <div className="flex items-end gap-1.5 rounded-[28px] bg-canvas-deep p-1.5 shadow-[0_20px_50px_-24px_rgba(20,20,20,0.35)] ring-1 ring-rule transition-shadow focus-within:shadow-[0_0_0_4px_var(--color-sun-soft),0_20px_50px_-24px_rgba(20,20,20,0.35)] focus-within:ring-ink/40">
            <textarea
              ref={inputRef}
              value={input}
              rows={1}
              maxLength={500}
              aria-label="Ask Akshay's AI about his work"
              placeholder="Ask about my work, or why I build…"
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              className="min-h-11 flex-1 resize-none bg-transparent px-4 py-2.5 text-[1.0625rem] text-ink placeholder:text-ink-faint focus:outline-none"
            />
            <button
              onClick={() => send(input)}
              disabled={!input.trim() || streaming}
              aria-label="Send"
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-ink text-sun transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ArrowUp className="size-[1.1rem]" />
            </button>
          </div>
          <p className="mt-3 text-center font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ink-faint">
            Answers come from my résumé · no made-up facts
          </p>
        </div>
      </div>
    </div>
  );
}
