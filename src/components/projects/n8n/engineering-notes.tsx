import { Fingerprint, ShieldCheck, Table2 } from "lucide-react";

import { n8nDecisions } from "@/lib/n8n-platform";
import type { N8nTone } from "@/lib/n8n-platform";
import { cn } from "@/lib/utils";

const toneText: Record<N8nTone, string> = {
  success: "text-success",
  warning: "text-warning",
  link: "text-link",
  muted: "text-muted-foreground",
};

const decisionIcons = {
  shield: ShieldCheck,
  fingerprint: Fingerprint,
  sheet: Table2,
};

/**
 * The three architecture notes from the owner-supplied design. The copy is
 * limited to the published approach: the model runs locally, duplicates are
 * checked before inference, and Google Sheets is the review surface.
 */
export function EngineeringNotes() {
  return (
    <section aria-labelledby="n8n-decisions" className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div className="flex flex-col gap-1">
          <span className="inline-flex items-center gap-1.5 font-mono text-[0.6875rem] tracking-[0.14em] text-link uppercase">
            Architecture decisions
          </span>
          <h2
            id="n8n-decisions"
            className="font-heading text-2xl leading-tight font-semibold tracking-[-0.015em] text-balance text-foreground sm:text-3xl"
          >
            Why the pieces are chosen
          </h2>
        </div>
        <span className="font-mono text-xs text-muted-foreground">
          Restated from the project approach
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {n8nDecisions.map((decision) => {
          const Icon = decisionIcons[decision.icon];

          return (
            <article
              key={decision.title}
              className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  aria-hidden="true"
                  className={cn(
                    "inline-flex size-9 items-center justify-center rounded-lg border border-border bg-muted",
                    toneText[decision.tone],
                  )}
                >
                  <Icon className="size-4" />
                </span>
                <span
                  className={cn(
                    "font-mono text-[0.6875rem] tracking-[0.14em] uppercase",
                    toneText[decision.tone],
                  )}
                >
                  {decision.kicker}
                </span>
              </div>
              <h3 className="font-heading text-xl leading-tight font-semibold tracking-[-0.01em] text-foreground">
                {decision.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {decision.body}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
