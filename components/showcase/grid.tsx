import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { STATUS_STYLE, showcase } from "@/lib/showcase";
import { Reveal } from "@/components/home/motion";

/**
 * Home-page showcase: six projects in a grid you can scan in one look.
 * (The Ferris wheel lives on /showcase only, so the home page keeps a single
 * long scroll moment: the two-worlds wipe.)
 */
export function ShowcaseGrid({ limit = 6 }: { limit?: number }) {
  const items = showcase.slice(0, limit);
  return (
    <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, i) => (
        <Reveal as="li" key={item.id} delay={(i % 3) * 0.06}>
          <a href={item.url} target="_blank" rel="noopener noreferrer" className="group block focus-visible:outline-none">
            <div
              className={`overflow-hidden rounded-[18px] ring-1 shadow-[0_30px_60px_-36px_rgba(20,20,20,0.45)] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(.25,1,.5,1)] group-hover:-translate-y-1.5 group-hover:shadow-[0_40px_70px_-34px_rgba(20,20,20,0.5)] group-focus-visible:ring-2 group-focus-visible:ring-ink ${
                item.dark ? "bg-ink ring-ink/80" : "bg-canvas-deep ring-rule"
              }`}
            >
              {/* Browser bar */}
              <div className={`flex items-center gap-1.5 px-3.5 py-2.5 ${item.dark ? "bg-ink" : "bg-canvas-shade"}`}>
                <span className="size-2 rounded-full bg-[#ff5f57]" />
                <span className="size-2 rounded-full bg-[#febc2e]" />
                <span className="size-2 rounded-full bg-[#28c840]" />
                <span className={`ml-2 truncate font-mono text-[0.72rem] tracking-[0.04em] ${item.dark ? "text-canvas/50" : "text-ink-faint"}`}>
                  {item.domain}
                </span>
              </div>
              <div className="overflow-hidden">
                <Image
                  src={`/showcase/${item.id}.jpg`}
                  alt={`${item.title}: ${item.kind}`}
                  width={1440}
                  height={900}
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 90vw"
                  className="block aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(.25,1,.5,1)] group-hover:scale-[1.04]"
                />
              </div>
            </div>
            <div className="mt-5 flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <h3 className="text-[1.35rem] font-semibold leading-tight tracking-[-0.035em] text-ink">{item.title.replace(/ · Live$/, "")}</h3>
                  <span className={`rounded-full px-2 py-0.5 text-[0.72rem] font-semibold ${STATUS_STYLE[item.status]}`}>
                    {item.status}
                  </span>
                </div>
                <p className="mt-1 text-[0.98rem] text-ink-muted">{item.kind}</p>
              </div>
              <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-rule text-ink transition-all duration-300 group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-sun">
                <ArrowUpRight className="size-4" aria-hidden />
                <span className="sr-only">Open {item.title} (new tab)</span>
              </span>
            </div>
          </a>
          {item.caseStudy && (
            <Link
              href={`/work/${item.caseStudy}`}
              className="link-underline mt-3 inline-block text-[0.95rem] font-medium text-ink"
            >
              Read the case study
            </Link>
          )}
        </Reveal>
      ))}
    </ul>
  );
}
