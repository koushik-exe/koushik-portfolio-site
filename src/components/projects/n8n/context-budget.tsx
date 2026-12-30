import { Cpu } from "lucide-react";

import ContextMeter from "@/components/motion/context-meter/context-meter";
import { n8nContextBudget } from "@/lib/n8n-platform";

/**
 * Concept context-budget band on the n8n case study. The left column states
 * the published fact (Ollama reads each listing against the resume locally);
 * the right column holds the interactive ContextMeter client leaf with
 * synthetic token counts. Illustration only.
 */
export function ContextBudget() {
  const copy = n8nContextBudget;
  const headingId = `${copy.id}-heading`;

  return (
    <section
      id={copy.id}
      aria-labelledby={headingId}
      className="grid items-center gap-6 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8 lg:grid-cols-12"
    >
      <div className="flex min-w-0 flex-col gap-3 lg:col-span-7">
        <span className="inline-flex items-center gap-1.5 font-mono text-[0.6875rem] tracking-[0.14em] text-link uppercase">
          <Cpu aria-hidden="true" className="size-3.5" />
          {copy.eyebrow}
        </span>
        <h2
          id={headingId}
          className="font-heading text-2xl leading-tight font-semibold tracking-[-0.015em] text-balance text-foreground sm:text-3xl"
        >
          {copy.heading}
        </h2>
        <p className="max-w-[58ch] text-base leading-relaxed text-pretty text-muted-foreground">
          {copy.body}
        </p>
      </div>

      {/*
       * Reserve the expanded column height on the wrapper, not between the card
       * and its caption: the caption stays attached to the card in both states
       * while the content below the section never shifts on toggle.
       */}
      <div className="flex min-h-[27.5rem] min-w-0 flex-col items-center gap-3 min-[360px]:min-h-[25rem] min-[390px]:min-h-[26rem] lg:col-span-5">
        <ContextMeter
          title={copy.title}
          limit={copy.limit}
          segments={copy.segments}
          defaultOpen={copy.defaultOpen}
          showRemaining={copy.showRemaining}
          duration={copy.duration}
          width={copy.width}
          radius={copy.radius}
          items={copy.items}
          describedBy={`${copy.id}-note`}
        />
        <p
          id={`${copy.id}-note`}
          className="w-full max-w-[320px] text-xs leading-relaxed text-muted-foreground"
        >
          {copy.note}
        </p>
      </div>
    </section>
  );
}
