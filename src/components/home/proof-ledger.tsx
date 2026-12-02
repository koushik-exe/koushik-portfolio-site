import { BentoCard, CardLabel } from "@/components/home/bento-card";
import { homeProof } from "@/lib/home";

/**
 * Four real facts from the record. Numbers are single facts, not a series:
 * there is deliberately no chart, trend line or count-up (DESIGN 25.13).
 */
export function ProofLedger() {
  return (
    <BentoCard className="gap-4">
      <CardLabel as="h2" index="02">
        At a glance
      </CardLabel>

      <div className="flex flex-1 items-center">
        <ul className="grid w-full grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border lg:grid-cols-4">
          {homeProof.map((fact) => (
            <li key={fact.label} className="min-w-0 bg-card p-4">
              <p className="font-mono text-[1.25rem] leading-none font-medium tracking-[-0.04em] whitespace-nowrap text-foreground tabular-nums min-[360px]:text-[1.5rem] md:text-[1.25rem] lg:text-[2.25rem]">
                {fact.value}
              </p>
              <p className="mt-2 text-[0.6875rem] leading-snug text-muted-foreground">
                {fact.label}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-auto flex flex-wrap items-baseline gap-x-2 font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase">
        <span>From the record</span>
        <span aria-hidden="true">/</span>
        <span className="normal-case tracking-normal">
          Actual figures, not targets.
        </span>
      </p>
    </BentoCard>
  );
}
