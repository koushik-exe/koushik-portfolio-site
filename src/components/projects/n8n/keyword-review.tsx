import { Pencil } from "lucide-react";

import RewriteDiff from "@/components/motion/rewrite-diff/rewrite-diff";
import { n8nKeywordReview } from "@/lib/n8n-platform";

/**
 * Concept keyword review band on the n8n case study. The left column states
 * the published fact (prompt engineering and code-level filtering for more
 * consistent AI keyword extraction); the right column holds the interactive
 * RewriteDiff client leaf with a synthetic keyword line. Illustration only.
 */
export function KeywordReview() {
  const copy = n8nKeywordReview;
  const headingId = `${copy.id}-heading`;

  return (
    <section
      id={copy.id}
      aria-labelledby={headingId}
      className="grid items-center gap-6 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8 lg:grid-cols-12"
    >
      <div className="flex min-w-0 flex-col gap-3 lg:col-span-7">
        <span className="inline-flex items-center gap-1.5 font-mono text-[0.6875rem] tracking-[0.14em] text-success uppercase">
          <Pencil aria-hidden="true" className="size-3.5" />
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

      <div className="flex min-w-0 flex-col items-center gap-3 lg:col-span-5">
        <div className="rewrite-diff-slot">
          <RewriteDiff
            title={copy.title}
            original={copy.original}
            suggestion={copy.suggestion}
            width={408}
            radius={22}
            duration={260}
            fontSize={16}
            strikeThrough
          />
        </div>
        <p className="w-full max-w-[408px] text-xs leading-relaxed text-muted-foreground">
          {copy.note}
        </p>
      </div>
    </section>
  );
}
