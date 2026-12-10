"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

type Tone = "success" | "warning" | "link";

type RunRow = {
  file: string;
  result: string;
  tone: Tone;
};

type RunView = {
  id: string;
  label: string;
  rows?: readonly RunRow[];
  code?: string;
  note: string;
};

/**
 * All three views are sample output, not a measured result. File names and
 * dates are synthetic, and the audit view shows the shape of the report
 * without inventing a count. The panel says so in plain words.
 */
const views: readonly RunView[] = [
  {
    id: "tree",
    label: "01 · Tree diff",
    rows: [
      {
        file: "IMG_4021.jpg",
        result: "EXIF 2026-04-12 → /2026/04/Images/",
        tone: "success",
      },
      {
        file: "IMG_4021_copy.jpg",
        result: "SHA-256 match → /_duplicates/",
        tone: "warning",
      },
      {
        file: "Q3_statement.pdf",
        result: "PDF → /2026/10/Documents/",
        tone: "link",
      },
    ],
    note: "Synthetic file names and dates, shown to illustrate the organization pass.",
  },
  {
    id: "verify",
    label: "02 · Verify pass",
    rows: [
      {
        file: "hash 9f86d0…884c",
        result: "checksum match",
        tone: "success",
      },
      {
        file: "hash 4b2277…1fc6",
        result: "checksum match",
        tone: "success",
      },
      {
        file: "rollback guard",
        result: "ready · atomic pass",
        tone: "link",
      },
    ],
    note: "Illustration of the second pass: every move is checked before the run closes.",
  },
  {
    id: "audit",
    label: "03 · Audit log",
    code: `{
  "run": "sample",
  "status": "ok",
  "files_organized": [],
  "duplicates_flagged": [],
  "exif_parsed": []
}`,
    note: "The shape of the report FileFlow writes. Counts depend on the folder you run it on, so none are shown here.",
  },
];

const toneClass: Record<Tone, string> = {
  success: "text-success",
  warning: "text-warning",
  link: "text-link",
};

/** The FileFlow card's interactive workbench: three labelled sample views. */
export function FileFlowWorkbench() {
  const [activeId, setActiveId] = useState(views[0].id);
  const activeView = views.find((view) => view.id === activeId) ?? views[0];

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-background">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted px-4 py-3">
        <div
          role="group"
          aria-label="FileFlow sample views"
          className="flex flex-wrap items-center gap-1"
        >
          {views.map((view) => {
            const active = view.id === activeId;

            return (
              <button
                key={view.id}
                type="button"
                aria-pressed={active}
                aria-controls="fileflow-workbench"
                onClick={() => setActiveId(view.id)}
                className={cn(
                  "inline-flex min-h-11 items-center rounded-lg px-3 font-mono text-[0.75rem] transition-colors duration-150 ease-out focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-muted",
                  active
                    ? "bg-foreground font-medium text-background"
                    : "text-muted-foreground hover:bg-background hover:text-foreground",
                )}
              >
                {view.label}
              </button>
            );
          })}
        </div>
        <span className="font-mono text-[0.6875rem] tracking-[0.08em] text-success uppercase">
          Sample run · synthetic names
        </span>
      </div>

      <div
        id="fileflow-workbench"
        role="region"
        aria-label="FileFlow sample run"
        className="flex flex-col gap-2 p-5 font-mono text-[0.8125rem] leading-relaxed text-muted-foreground sm:text-sm"
      >
        {activeView.code ? (
          <pre className="overflow-x-auto rounded-lg border border-border bg-card p-3 text-[0.75rem] leading-relaxed text-foreground">
            <code>{activeView.code}</code>
          </pre>
        ) : null}

        {activeView.rows?.map((row) => (
          <div
            key={row.file}
            className="grid grid-cols-1 gap-1 border-b border-border py-1.5 last:border-b-0 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-4"
          >
            <span className="truncate text-foreground">{row.file}</span>
            <span className={cn("tabular-nums", toneClass[row.tone])}>
              {row.result}
            </span>
          </div>
        ))}

        <p className="mt-1 border-t border-border pt-2.5 font-sans text-[0.75rem] leading-relaxed text-muted-foreground">
          {activeView.note}
        </p>
      </div>
    </div>
  );
}
