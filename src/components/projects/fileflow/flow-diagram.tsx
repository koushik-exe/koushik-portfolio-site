"use client";

import { useState } from "react";
import {
  ArrowRight,
  Archive,
  Copy,
  FileText,
  FolderOpen,
  Highlighter,
  Image as ImageIcon,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";

import {
  fileFlowInbox,
  fileFlowSorted,
  flowNote,
} from "@/lib/fileflow";
import type { FileFlowFlowRow, FileFlowTone } from "@/lib/fileflow";
import { cn } from "@/lib/utils";

const toneText: Record<FileFlowTone, string> = {
  success: "text-success",
  warning: "text-warning",
  link: "text-link",
  muted: "text-muted-foreground",
};

const rowIcons = {
  image: ImageIcon,
  copy: Copy,
  file: FileText,
  archive: Archive,
  folder: FolderOpen,
};

function FlowRow({
  row,
  highlighted,
}: {
  row: FileFlowFlowRow;
  highlighted: boolean;
}) {
  const Icon = rowIcons[row.icon];
  const marked = Boolean(row.duplicate) && highlighted;

  return (
    <div
      className={cn(
        "flex items-center justify-between gap-2 rounded-lg border bg-muted px-3 py-2 font-mono text-xs transition-colors duration-150 ease-out",
        marked ? "border-warning" : "border-border",
      )}
    >
      <span className="flex min-w-0 items-center gap-2">
        <Icon
          aria-hidden="true"
          className={cn(
            "size-3.5 shrink-0",
            marked ? "text-warning" : toneText[row.tone],
          )}
        />
        <span className="break-all text-foreground">{row.name}</span>
      </span>
      <span
        className={cn(
          "shrink-0",
          marked ? "text-warning" : toneText[row.tone],
        )}
      >
        {row.tag}
      </span>
    </div>
  );
}

function FlowPanel({
  title,
  status,
  statusTone,
  rows,
  highlighted,
}: {
  title: string;
  status: string;
  statusTone: string;
  rows: readonly FileFlowFlowRow[];
  highlighted: boolean;
}) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 lg:col-span-5">
      <div className="flex items-center justify-between gap-2 border-b border-border pb-2.5">
        <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-foreground">
          <FolderOpen aria-hidden="true" className="size-4 text-muted-foreground" />
          <span>{title}</span>
        </span>
        <span className={cn("font-mono text-[0.6875rem]", statusTone)}>
          {status}
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {rows.map((row) => (
          <FlowRow key={row.name} row={row} highlighted={highlighted} />
        ))}
      </div>
    </div>
  );
}

/**
 * The before/after picture: a sample inbox, the two-phase pass, and the
 * resulting tree. The toggle highlights the duplicate pair; it changes
 * borders and adds no motion.
 */
export function FlowDiagram() {
  const [highlighted, setHighlighted] = useState(false);

  return (
    <section
      aria-labelledby="fileflow-flow"
      className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="inline-flex items-center gap-1.5 font-mono text-[0.6875rem] tracking-[0.14em] text-link uppercase">
            <ArrowRight aria-hidden="true" className="size-3.5" />
            Visual flow · Before &amp; after
          </span>
          <h2
            id="fileflow-flow"
            className="font-heading text-2xl leading-tight font-semibold tracking-[-0.015em] text-balance text-foreground sm:text-3xl"
          >
            From a flat folder to a sorted tree
          </h2>
        </div>

        <button
          type="button"
          aria-pressed={highlighted}
          onClick={() => setHighlighted((current) => !current)}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-input bg-muted px-4 font-mono text-xs text-foreground transition-colors duration-150 ease-out hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
        >
          {highlighted ? (
            <RotateCcw aria-hidden="true" className="size-4 text-success" />
          ) : (
            <Highlighter aria-hidden="true" className="size-4 text-success" />
          )}
          {highlighted ? "Clear highlights" : "Highlight duplicate paths"}
        </button>
      </div>

      <div className="mt-6 grid items-stretch gap-4 rounded-2xl border border-border bg-background p-4 lg:grid-cols-12 lg:p-6">
        <FlowPanel
          title="./inbox/"
          status="Sample folder"
          statusTone="text-muted-foreground"
          rows={fileFlowInbox}
          highlighted={highlighted}
        />

        <div className="flex flex-col items-center justify-center gap-3 py-2 lg:col-span-2">
          <span
            aria-hidden="true"
            className="inline-flex size-12 items-center justify-center rounded-2xl border border-success bg-card text-success shadow-sm"
          >
            <ShieldCheck className="size-5" />
          </span>
          <span className="flex flex-col items-center gap-1 text-center">
            <span className="font-mono text-[0.6875rem] tracking-[0.14em] text-foreground uppercase">
              2-phase pass
            </span>
            <span className="font-mono text-[0.6875rem] text-muted-foreground">
              EXIF · SHA-256
            </span>
          </span>
          <ArrowRight
            aria-hidden="true"
            className="size-5 rotate-90 text-success lg:rotate-0"
          />
        </div>

        <FlowPanel
          title="./sorted/"
          status="Two-phase verified"
          statusTone="text-success"
          rows={fileFlowSorted}
          highlighted={highlighted}
        />
      </div>

      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
        {flowNote}
      </p>
    </section>
  );
}
