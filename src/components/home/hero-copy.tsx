import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { ResumeAction } from "@/components/home/resume-action";
import { StatusLamp } from "@/components/home/status-lamp";
import { Button } from "@/components/ui/button";
import { Mark, MarkerText } from "@/components/ui/marker-text";
import { homeIdentity } from "@/lib/home";
import { siteConfig } from "@/lib/site";
import type { SiteStatusValue } from "@/lib/status";

/**
 * The identity half of the home cover.
 *
 * The composition is deliberately copy-led: a mono masthead, the name at
 * display scale, one role line, the statement and the summary. The lanyard
 * artifact sits in the opposite column, so nothing here has to compete with
 * it. Target roles use a numbered ruled ledger instead of chips, which keeps
 * them scannable and lets the eye read them as a short list of jobs rather
 * than decorative tags.
 *
 * The statement accent uses the stored MarkerText snippet: a real `<mark>`
 * with one hand-drawn highlighter stroke behind it. The stroke is decorative
 * and the text is complete before JavaScript runs. Under reduced motion the
 * mark renders in its final state immediately.
 *
 * Every fact traces to PROFILE.md: the name and role line from lines 8–9,
 * the statement and summary from lines 18–24 and the target roles from line 12.
 */
export function HeroCopy({ status }: { status: SiteStatusValue }) {
  const [statementLead, statementAccent] = splitStatement();
  const [summaryLead, summaryBackground] = splitSummary();
  const showStatus = status.visible && status.label.trim() !== "";

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-2 border-b border-border pb-3">
        <p className="flex items-center gap-2 font-mono text-[0.6875rem] leading-none tracking-[0.18em] uppercase">
          <span className="text-foreground">Profile</span>
          <span aria-hidden="true" className="text-border">
            /
          </span>
          <span className="text-muted-foreground">2026</span>
        </p>
        {showStatus ? (
          <StatusLamp
            label={status.label}
            tone={status.tone}
            visible={status.visible}
          />
        ) : null}
      </div>

      <div>
        <h1
          id="identity-heading"
          className="mt-7 font-heading text-[clamp(3.4rem,8vw,7rem)] leading-[0.88] font-semibold tracking-[-0.04em] text-foreground"
        >
          {siteConfig.name}
        </h1>

        <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="font-sans text-[1.0625rem] leading-none font-medium tracking-[-0.01em] text-foreground">
            {homeIdentity.coverLine[0]}
          </span>
          <span aria-hidden="true" className="h-3 w-px bg-border" />
          <span className="font-mono text-[0.6875rem] leading-none tracking-[0.14em] text-muted-foreground uppercase">
            {homeIdentity.coverLine[1]}
          </span>
          <span aria-hidden="true" className="h-3 w-px bg-border" />
          <span className="font-mono text-[0.6875rem] leading-none tracking-[0.14em] text-muted-foreground uppercase">
            {homeIdentity.coverLine[2]}
          </span>
        </p>

        <MarkerText
          as="p"
          className="mt-9 max-w-[24ch] font-heading text-[clamp(1.95rem,3.5vw,3rem)] leading-[1.06] font-semibold tracking-[-0.025em] text-balance text-foreground"
        >
          {statementLead}
          {statementAccent ? (
            <Mark color="var(--highlight)" className="italic">
              {statementAccent}
            </Mark>
          ) : null}
        </MarkerText>

        <p className="mt-5 max-w-[58ch] text-[0.9375rem] leading-[1.7] text-pretty text-muted-foreground sm:text-base">
          {summaryLead}
        </p>

        {summaryBackground ? (
          <div className="mt-4 flex flex-col gap-1.5 border-t border-border pt-3.5 sm:flex-row sm:items-baseline sm:gap-4">
            <span className="shrink-0 font-mono text-[0.625rem] leading-none tracking-[0.16em] text-muted-foreground uppercase">
              Background
            </span>
            <p className="max-w-[52ch] text-[0.9375rem] leading-[1.65] text-pretty text-muted-foreground">
              {summaryBackground}
            </p>
          </div>
        ) : null}

        <div className="mt-8 border-t border-border pt-3.5">
          <p
            id="identity-target-roles-label"
            className="font-mono text-[0.625rem] leading-none tracking-[0.16em] text-muted-foreground uppercase"
          >
            Target roles
          </p>
          <ul
            aria-labelledby="identity-target-roles-label"
            className="mt-3 grid border-t border-border xl:grid-cols-3 xl:divide-x xl:divide-border"
          >
            {homeIdentity.targetRoles.map((role, index) => (
              <li
                key={role}
                className="flex items-baseline gap-2.5 border-b border-border py-3 last:border-b-0 xl:border-b-0 xl:px-4 xl:py-3.5 xl:first:pl-0 xl:last:pr-0"
              >
                <span className="font-mono text-[0.625rem] leading-none text-link tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-heading text-[1.125rem] leading-none tracking-[-0.015em] text-foreground">
                  {role}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-2.5">
          <Button asChild size="lg" className="w-full sm:w-auto">
            <Link href="/projects">
              View projects
              <ArrowRight
                aria-hidden="true"
                className="transition-transform duration-150 ease-out group-hover/button:translate-x-0.5"
              />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="w-full sm:w-auto"
          >
            <Link href="/contact">Contact</Link>
          </Button>
          <ResumeAction className="w-full justify-center px-2 sm:w-auto" />
        </div>
      </div>
    </>
  );
}

/** Keeps the statement one sentence for assistive tech while the mark spans it. */
function splitStatement(): [string, string] {
  const accent = homeIdentity.statementAccent;
  const index = homeIdentity.statement.indexOf(accent);
  if (index < 0) return [homeIdentity.statement, ""];
  return [
    homeIdentity.statement.slice(0, index),
    homeIdentity.statement.slice(index),
  ];
}

/**
 * Splits the published summary at its sentence break so the current role and
 * the academic background read as two scannable lines. The text is unchanged.
 */
function splitSummary(): [string, string] {
  const index = homeIdentity.summary.indexOf(". ");
  if (index < 0) return [homeIdentity.summary, ""];
  return [
    homeIdentity.summary.slice(0, index + 1),
    homeIdentity.summary.slice(index + 2),
  ];
}
