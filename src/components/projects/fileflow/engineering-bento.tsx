"use client";

import { useState } from "react";
import { Box, ShieldAlert, TriangleAlert } from "lucide-react";

import { fileFlowModules } from "@/lib/fileflow";
import { cn } from "@/lib/utils";

/**
 * The two engineering cards under the walkthrough: the reliability guard with
 * a sample error state, and the module sketch with a live readout. Both
 * outputs are labelled samples.
 */
export function EngineeringBento() {
  const [showError, setShowError] = useState(false);
  const [moduleKey, setModuleKey] = useState("pathlib");

  const currentModule =
    fileFlowModules.find((module) => module.key === moduleKey) ??
    fileFlowModules[0];

  return (
    <section aria-label="How FileFlow is built" className="grid items-stretch gap-6 lg:grid-cols-12">
      <article className="flex flex-col justify-between gap-6 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8 lg:col-span-7">
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-[0.6875rem] tracking-[0.14em] text-warning uppercase">
              <ShieldAlert aria-hidden="true" className="size-3.5" />
              Reliability &amp; error handling
            </span>

            <button
              type="button"
              aria-pressed={showError}
              onClick={() => setShowError((current) => !current)}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-input bg-muted px-3.5 font-mono text-xs text-foreground transition-colors duration-150 ease-out hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            >
              <TriangleAlert aria-hidden="true" className="size-3.5 text-warning" />
              {showError ? "Reset to a clean pass" : "Show a locked-file error"}
            </button>
          </div>

          <h2 className="font-heading text-2xl leading-tight font-semibold tracking-[-0.015em] text-balance text-foreground sm:text-3xl">
            Why a two-phase pass?
          </h2>
          <p className="max-w-[58ch] text-base leading-relaxed text-pretty text-muted-foreground">
            Moving files blindly risks a half-finished run. FileFlow stages the
            work, then verifies each move before the source is removed, so a
            failed step leaves the original in place.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <div
            aria-live="polite"
            className="case-dot-grid flex flex-col gap-2 rounded-lg border border-border bg-background p-4 font-mono text-[0.8125rem] leading-relaxed"
          >
            {showError ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-foreground">
                    PermissionError · locked file
                  </span>
                  <span className="text-warning">SKIPPED, ORIGINAL KEPT</span>
                </div>
                <div className="text-muted-foreground">
                  Logged, and the pass continues.
                </div>
              </>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-foreground">
                    Phase 1 → Phase 2 integrity check
                  </span>
                  <span className="text-success">VERIFIED</span>
                </div>
                <div className="text-muted-foreground">
                  Source and destination compared before the original is
                  removed.
                </div>
              </>
            )}
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Sample state. No real files are touched.
          </p>
        </div>
      </article>

      <article className="flex flex-col justify-between gap-5 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8 lg:col-span-5">
        <div className="flex flex-col gap-3">
          <span className="inline-flex items-center gap-1.5 font-mono text-[0.6875rem] tracking-[0.14em] text-link uppercase">
            <Box aria-hidden="true" className="size-3.5" />
            Tools &amp; modules
          </span>
          <h2 className="font-heading text-2xl leading-tight font-semibold tracking-[-0.015em] text-balance text-foreground sm:text-3xl">
            Python modules
          </h2>
          <p className="max-w-[52ch] text-base leading-relaxed text-pretty text-muted-foreground">
            The sketch leans on the standard library, with Pillow reading image
            metadata. Pick a module to see its role.
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {fileFlowModules.map((module) => {
              const active = module.key === moduleKey;

              return (
                <button
                  key={module.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setModuleKey(module.key)}
                  className={cn(
                    "inline-flex min-h-11 items-center rounded-full border px-3 font-mono text-xs transition-colors duration-150 ease-out focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card",
                    active
                      ? "border-success bg-accent text-foreground"
                      : "border-border bg-muted text-foreground hover:border-input",
                  )}
                >
                  {module.chip}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div
            aria-live="polite"
            className="rounded-lg border border-border bg-background p-4 font-mono text-[0.8125rem] leading-relaxed text-muted-foreground"
          >
            <strong className="mb-1 block font-mono font-medium text-foreground">
              {currentModule.title}
            </strong>
            {currentModule.description}
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Illustrative module sketch.
          </p>
        </div>
      </article>
    </section>
  );
}
