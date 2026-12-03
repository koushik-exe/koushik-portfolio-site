import { ChevronRight } from "lucide-react";

type QualityLoopProps = {
  stages: readonly string[];
  labelledBy?: string;
};

/**
 * The quality loop drawn as a cycle, not a table.
 *
 * Four numbered nodes sit on one hairline rail and a return path closes the
 * loop underneath. The ordered list is the text equivalent: stage names stay
 * real text, and every connector is decorative (DESIGN 25.5).
 */
export function QualityLoop({ stages, labelledBy }: QualityLoopProps) {
  return (
    <div className="relative mt-3 pb-7">
      <ol
        aria-labelledby={labelledBy}
        className="relative z-10 grid grid-cols-4"
      >
        {stages.map((stage, index) => (
          <li key={stage} className="flex flex-col items-center">
            <span className="mb-2 h-4 text-center font-mono text-[0.6875rem] leading-4 tracking-[0.02em] whitespace-nowrap text-foreground">
              {stage}
            </span>
            <span
              aria-hidden="true"
              className="flex size-7 items-center justify-center rounded-full border border-diagram bg-card font-mono text-[0.6875rem] text-link tabular-nums"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
          </li>
        ))}
      </ol>

      <p className="sr-only">The four stages repeat.</p>

      {/* Rail through the node centres: 16px label + 8px gap + 14px radius. */}
      <span
        aria-hidden="true"
        className="absolute top-[38px] right-[12.5%] left-[12.5%] h-px bg-diagram"
      />

      {/* Flow direction between the four stages. */}
      {[25, 50, 75].map((left) => (
        <span
          key={left}
          aria-hidden="true"
          className="absolute top-[30px] z-10 -translate-x-1/2 bg-card p-0.5"
          style={{ left: `${left}%` }}
        >
          <ChevronRight className="size-3 text-muted-foreground" />
        </span>
      ))}

      {/* Return path from the last node back to the first. */}
      <div
        aria-hidden="true"
        className="absolute top-[52px] right-[12.5%] left-[12.5%] h-5 rounded-b-md border-x border-b border-dashed border-diagram"
      >
        <span className="absolute -bottom-px left-1/2 -translate-x-1/2 translate-y-1/2 bg-card px-2 font-mono text-[0.5625rem] tracking-[0.14em] text-muted-foreground uppercase">
          repeat
        </span>
      </div>
    </div>
  );
}
