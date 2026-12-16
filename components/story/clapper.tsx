import { Reveal } from "@/components/home/motion";

/**
 * A small clapperboard that opens every scene: scene number, take and roll on
 * the slate, then the slugline and the camera direction beside it. The top
 * stick snaps shut when the board scrolls into view (CSS, see .clap-stick).
 */
export function Clapper({ n, slug, camera, take = "1" }: { n: string; slug: string; camera?: string; take?: string }) {
  return (
    <Reveal className="clapper flex flex-wrap items-end gap-x-6 gap-y-4">
      <div aria-hidden className="w-[11.5rem] shrink-0">
        <div className="clap-stick h-4 rounded-t-[4px]" />
        <div className="grid grid-cols-3 divide-x divide-canvas/15 rounded-b-[6px] bg-ink text-canvas">
          {[
            ["Scene", n],
            ["Take", take],
            ["Roll", "A"],
          ].map(([k, v]) => (
            <div key={k} className="px-2.5 py-2">
              <p className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-canvas/50">{k}</p>
              <p className="mt-0.5 text-[1.15rem] font-semibold leading-none tracking-[-0.03em] text-sun">{v}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="pb-1 font-mono text-[0.72rem] uppercase tracking-[0.12em]">
        <p className="sr-only">Scene {n}.</p>
        <p className="text-ink/70">{slug}</p>
        {camera && <p className="mt-1.5 text-ink-faint">Camera · {camera}</p>}
      </div>
    </Reveal>
  );
}
