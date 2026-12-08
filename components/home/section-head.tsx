import type { ReactNode } from "react";
import { Reveal } from "./motion";

/** Label + big heading on the left, a short supporting line on the right. */
export function SectionHead({
  id,
  label,
  title,
  aside,
}: {
  id: string;
  label: string;
  title: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <Reveal className="mb-14 flex flex-col gap-5 sm:mb-20 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
      <div>
        <p className="label">{label}</p>
        <h2 id={id} className="display mt-4 max-w-[18ch] text-[clamp(2.8rem,7vw,5.5rem)]">
          {title}
        </h2>
      </div>
      {aside && <p className="max-w-[36ch] shrink-0 leading-relaxed text-ink-muted">{aside}</p>}
    </Reveal>
  );
}
