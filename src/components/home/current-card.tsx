import { ArrowRight, RotateCcw } from "lucide-react";
import Link from "next/link";

import { BentoCard, CardLabel } from "@/components/home/bento-card";
import { homeCurrent } from "@/lib/home";

/**
 * What the work is right now. The three duties are condensed from PROFILE.md
 * lines 37–42; the loop is a derived summary of the same duties.
 */
export function CurrentCard() {
  return (
    <BentoCard className="gap-5">
      <CardLabel as="h2" index="01">
        {homeCurrent.label}
      </CardLabel>

      <div>
        <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground tabular-nums">
          {homeCurrent.dateRange}
        </p>
        <h3 className="mt-2 font-heading text-2xl leading-[1.2] font-semibold tracking-[-0.01em] text-foreground">
          {homeCurrent.title}
        </h3>
        <p className="mt-1 text-[0.8125rem] leading-snug text-muted-foreground">
          {homeCurrent.organization}
        </p>
      </div>

      <ul className="border-t border-border">
        {homeCurrent.duties.map((duty, index) => (
          <li
            key={duty}
            className="grid grid-cols-[1.75rem_1fr] gap-2 border-b border-border py-2.5 text-[0.8125rem] leading-snug text-foreground last:border-b-0"
          >
            <span className="pt-0.5 font-mono text-[0.6875rem] text-muted-foreground tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span>{duty}</span>
          </li>
        ))}
      </ul>

      <div>
        <p className="flex items-center gap-1.5 font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase">
          <RotateCcw aria-hidden="true" className="size-3.5" />
          Quality loop
        </p>
        <ol className="mt-2 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border">
          {homeCurrent.loop.map((stage, index) => (
            <li key={stage} className="bg-card p-3">
              <span className="font-mono text-[0.6875rem] text-link tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="mt-1 block text-[0.75rem] leading-snug text-foreground">
                {stage}
              </span>
            </li>
          ))}
        </ol>
      </div>

      <Link
        href="/experience"
        className="mt-auto inline-flex min-h-11 items-center gap-1.5 rounded-md text-sm font-medium text-foreground transition-colors duration-150 ease-out hover:text-link"
      >
        Experience
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </BentoCard>
  );
}
