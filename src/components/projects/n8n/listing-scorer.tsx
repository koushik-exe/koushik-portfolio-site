"use client";

import { useState } from "react";
import { CircleCheck, Cpu, X } from "lucide-react";

import { n8nSampleListings, n8nSampleNote } from "@/lib/n8n-platform";
import { cn } from "@/lib/utils";

/**
 * The owner-supplied interactive scorer. It demonstrates the shape of a fit
 * score against a resume, so the listings and values are sample data and the
 * caption says so. Nothing here is a measured result.
 */
export function ListingScorer() {
  const [active, setActive] = useState(0);
  const listing = n8nSampleListings[active] ?? n8nSampleListings[0];

  return (
    <article className="flex min-w-0 flex-col justify-between gap-6 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8 lg:col-span-7">
      <div className="flex flex-col gap-3">
        <span className="inline-flex items-center gap-1.5 font-mono text-[0.6875rem] tracking-[0.14em] text-success uppercase">
          <Cpu aria-hidden="true" className="size-3.5" />
          Local AI match scoring
        </span>
        <h2 className="font-heading text-2xl leading-tight font-semibold tracking-[-0.015em] text-balance text-foreground sm:text-3xl">
          Interactive listing scorer
        </h2>
        <p className="max-w-[58ch] text-base leading-relaxed text-pretty text-muted-foreground">
          Select a sample listing to see the kind of fit score and skill match
          the pipeline shows.
        </p>

        <div
          role="group"
          aria-label="Sample listings"
          className="flex flex-wrap gap-2 pt-1"
        >
          {n8nSampleListings.map((item, index) => {
            const selected = index === active;

            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setActive(index)}
                className={cn(
                  "inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3.5 font-mono text-xs transition-colors duration-150 ease-out focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card",
                  selected
                    ? "border-success bg-accent text-foreground"
                    : "border-border bg-muted text-foreground hover:border-input",
                )}
              >
                <span>{item.title}</span>
                <span
                  className={cn(
                    "tabular-nums",
                    selected ? "text-success" : "text-muted-foreground",
                  )}
                >
                  · {item.score}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="case-dot-grid flex flex-col gap-3 rounded-lg border border-border bg-background p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
            <span className="inline-flex items-center gap-2 font-medium text-foreground">
              <Cpu aria-hidden="true" className="size-4 text-success" />
              {listing.title}
            </span>
            <span
              aria-live="polite"
              className={cn(
                "tabular-nums",
                listing.tone === "success" ? "text-success" : "text-warning",
              )}
            >
              {listing.score} / 100 · {listing.matched.length} matched
            </span>
          </div>

          <div
            aria-hidden="true"
            className="h-2 w-full overflow-hidden rounded-full bg-muted"
          >
            <div
              className={cn(
                "h-full rounded-full transition-[width] duration-150 ease-out",
                listing.tone === "success" ? "bg-success" : "bg-warning",
              )}
              style={{ width: `${listing.score}%` }}
            />
          </div>

          <div
            aria-live="polite"
            className="flex flex-wrap items-center gap-1.5 font-mono text-[0.6875rem]"
          >
            {listing.matched.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2 py-0.5 text-success"
              >
                <CircleCheck aria-hidden="true" className="size-3" />
                {skill}
              </span>
            ))}
            {listing.missing.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2 py-0.5 text-warning"
              >
                <X aria-hidden="true" className="size-3" />
                {skill}
              </span>
            ))}
          </div>
        </div>

        <p className="text-xs leading-relaxed text-muted-foreground">
          {n8nSampleNote}
        </p>
      </div>
    </article>
  );
}
