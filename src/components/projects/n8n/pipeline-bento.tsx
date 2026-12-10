import { CircleCheck, Clock, Workflow } from "lucide-react";

import { n8nBeforeAfterNote, n8nPipeline } from "@/lib/n8n-platform";

/**
 * The two-card band under the opener. The owner-supplied design put four
 * measured proof numbers and a timed before/after chart here; neither exists
 * in `PROFILE.md`, so the band keeps the shape and states the pipeline and the
 * routine honestly instead.
 */
export function PipelineBento() {
  return (
    <section
      aria-labelledby="n8n-pipeline"
      className="grid items-stretch gap-6 lg:grid-cols-12"
    >
      <article className="flex flex-col justify-between gap-6 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8 lg:col-span-7">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex flex-col gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[0.6875rem] tracking-[0.14em] text-success uppercase">
              <Workflow aria-hidden="true" className="size-3.5" />
              How the pieces fit
            </span>
            <h2
              id="n8n-pipeline"
              className="font-heading text-2xl leading-tight font-semibold tracking-[-0.015em] text-balance text-foreground sm:text-3xl"
            >
              One run, five stages
            </h2>
          </div>
          <span className="inline-flex items-center rounded-full border border-border bg-muted px-2.5 py-1 font-mono text-[0.6875rem] text-muted-foreground">
            5 connected stages
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {n8nPipeline.map((cell) => (
            <div
              key={cell.step}
              className="flex flex-col gap-1 rounded-lg border border-border bg-background p-4"
            >
              <span className="font-mono text-[0.6875rem] tracking-[0.14em] text-success uppercase tabular-nums">
                {cell.step}
              </span>
              <span className="text-sm font-semibold text-foreground">
                {cell.title}
              </span>
              <span className="text-xs leading-relaxed text-muted-foreground">
                {cell.detail}
              </span>
            </div>
          ))}
        </div>
      </article>

      <article className="flex flex-col justify-between gap-5 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8 lg:col-span-5">
        <div className="flex flex-col gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[0.6875rem] tracking-[0.14em] text-warning uppercase">
            <Clock aria-hidden="true" className="size-3.5" />
            Before vs. after automation
          </span>
          <h2 className="font-heading text-2xl leading-tight font-semibold tracking-[-0.015em] text-balance text-foreground sm:text-3xl">
            Review effort
          </h2>
        </div>

        <div className="flex flex-col gap-3 font-mono text-xs">
          <div className="flex flex-col gap-1.5 rounded-lg border border-border bg-background p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                <Clock aria-hidden="true" className="size-3.5 text-warning" />
                Manual triage
              </span>
              <span className="text-warning">Before</span>
            </div>
            <p className="font-sans text-xs leading-relaxed text-muted-foreground">
              Open each listing, read the description and track it by hand.
            </p>
          </div>

          <div className="flex flex-col gap-1.5 rounded-lg border border-success bg-background p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                <CircleCheck
                  aria-hidden="true"
                  className="size-3.5 text-success"
                />
                Pipeline shortlist
              </span>
              <span className="text-success">After</span>
            </div>
            <p className="font-sans text-xs leading-relaxed text-muted-foreground">
              A scored, deduplicated set of listings waits in Google Sheets.
            </p>
          </div>
        </div>

        <p className="text-xs leading-relaxed text-muted-foreground">
          {n8nBeforeAfterNote}
        </p>
      </article>
    </section>
  );
}
