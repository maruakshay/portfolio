"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sun } from "lucide-react";
import { callHref } from "@/lib/content";

type NavId = "hey" | "story" | "work" | "showcase" | "chat";

const NAV: { id: NavId; label: string; hash?: string; href?: string }[] = [
  { id: "story", label: "Story", hash: "story" },
  { id: "work", label: "Work", hash: "work" },
  { id: "showcase", label: "Showcase", href: "/showcase" },
  { id: "chat", label: "Chat", href: "/chat" },
];

/**
 * One black pill, centred at the top of every page: Story · Work · Showcase · Chat,
 * then the one action that matters, "Book a call", in sun yellow on every page.
 * On the home page the pill follows the scene in view: each section carries
 * data-nav="hey|story|work|showcase" and the one nearest the top lights up in sun yellow.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const home = pathname === "/";
  const [active, setActive] = useState<NavId | null>(home ? "hey" : pathname === "/chat" ? "chat" : pathname === "/showcase" ? "showcase" : null);

  useEffect(() => {
    if (!home) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-nav]"));
    if (!els.length || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.getAttribute("data-nav") as NavId);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [home]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-4 sm:pt-5">
        <nav
          aria-label="Primary"
          className="pointer-events-auto flex max-w-full items-center gap-0 rounded-full bg-ink p-1 sm:gap-0.5 sm:p-1.5 shadow-[0_14px_34px_-14px_rgba(20,20,20,0.55)]"
        >
          <Link
            href="/"
            aria-label="Akshay Maru, home"
            className="inline-flex size-9 shrink-0 items-center sm:mr-1 justify-center rounded-full text-sun transition-transform hover:rotate-45"
          >
            <Sun className="size-[1.15rem]" strokeWidth={1.8} aria-hidden />
          </Link>
          {NAV.map((n) => {
            const href = n.href ?? (home ? `#${n.hash}` : `/#${n.hash}`);
            const on = active === n.id;
            return (
              <Link
                key={n.id}
                href={href}
                aria-current={on ? (n.href ? "page" : "location") : undefined}
                className={`rounded-full px-2.5 py-1.5 text-[0.9rem] font-medium tracking-[-0.01em] transition-colors sm:px-4 sm:text-[0.95rem] ${
                  on ? "bg-sun/20 text-sun" : "text-canvas/70 hover:text-canvas"
                }`}
              >
                {n.label}
              </Link>
            );
          })}
          <a
            href={callHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-0.5 shrink-0 rounded-full bg-sun px-3 py-1.5 text-[0.9rem] font-semibold tracking-[-0.01em] text-ink transition-transform hover:-translate-y-px sm:ml-1 sm:px-4 sm:text-[0.95rem]"
          >
            Book<span className="hidden sm:inline"> a call</span>
          </a>
        </nav>
      </header>
      {!home && <div className="h-20" aria-hidden />}
    </>
  );
}
