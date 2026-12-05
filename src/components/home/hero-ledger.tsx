import { homeProof, type HomeProofRail } from "@/lib/home";

/**
 * The record strip that closes the home hero. Four real facts from PROFILE.md,
 * set as a band of ledger entries: the figure is the loud line, the label says
 * what it counts and the rail restates the same fact as a diagram. No trend,
 * no axis and no invented number (DESIGN 1.3.1 rank 2).
 *
 * It is deliberately not a card: the lanyard badge carries the object weight
 * in this section, so the evidence sits flat on the page under a single rule.
 */
export function HeroLedger() {
  return (
    <div className="mt-12 border-t border-border pt-5 sm:mt-16">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2 className="font-mono text-[0.6875rem] tracking-[0.16em] text-muted-foreground uppercase">
          <span className="text-link">01</span>
          <span aria-hidden="true"> / </span>
          At a glance
        </h2>
        <p className="font-mono text-[0.625rem] tracking-[0.12em] text-muted-foreground uppercase">
          From the record
          <span aria-hidden="true"> / </span>
          <span className="normal-case tracking-normal">
            Actual figures, not targets.
          </span>
        </p>
      </div>

      <ul className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border lg:grid-cols-4">
        {homeProof.map((fact) => (
          <li
            key={fact.label}
            className="flex min-w-0 flex-col bg-card/80 p-4 backdrop-blur-sm sm:p-5"
          >
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-mono text-[0.625rem] leading-none tracking-[0.14em] text-muted-foreground uppercase">
                {fact.category}
              </span>
              <span className="font-mono text-[0.625rem] leading-none text-link tabular-nums">
                {fact.index}
              </span>
            </div>

            <p className="mt-3 font-mono text-[1.5rem] leading-none font-medium tracking-[-0.04em] whitespace-nowrap text-foreground tabular-nums sm:text-[2rem] xl:text-[2.25rem]">
              {fact.value}
            </p>
            <p className="mt-2 text-[0.75rem] leading-snug text-pretty text-muted-foreground">
              {fact.label}
            </p>

            <div className="mt-auto pt-5">
              <Rail rail={fact.rail} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Rail({ rail }: { rail: HomeProofRail }) {
  if (rail.kind === "range") {
    return (
      <div>
        <div aria-hidden="true" className="relative h-1.5">
          <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-muted-foreground" />
          <span className="absolute top-0 left-0 h-1.5 w-px bg-link" />
          <span className="absolute top-0 right-0 h-1.5 w-px bg-link" />
        </div>
        <Labels start={rail.start} end={rail.end} />
      </div>
    );
  }

  const count = rail.kind === "services" ? rail.items.length : 5;

  return (
    <div>
      <div aria-hidden="true" className="relative h-1.5">
        <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-border" />
        <div className="relative flex h-1.5 items-center justify-between">
          {Array.from({ length: count }, (_, index) => (
            <span
              key={index}
              className={`size-1.5 rounded-full border bg-card ${
                index === count - 1 ? "border-link bg-link" : "border-muted-foreground"
              }`}
            />
          ))}
        </div>
      </div>
      <Labels
        start={rail.kind === "services" ? rail.items[0] : rail.start}
        end={
          rail.kind === "services"
            ? rail.items[rail.items.length - 1]
            : rail.end
        }
      />
    </div>
  );
}

function Labels({ start, end }: { start: string; end: string }) {
  return (
    <div className="mt-1.5 flex justify-between gap-3 font-mono text-[0.625rem] leading-none text-muted-foreground tabular-nums">
      <span>{start}</span>
      <span>{end}</span>
    </div>
  );
}
