import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { ResumeAction } from "@/components/home/resume-action";
import { StatusLamp } from "@/components/home/status-lamp";
import { Button } from "@/components/ui/button";
import { homeIdentity } from "@/lib/home";
import { experience } from "@/lib/profile";
import { siteConfig } from "@/lib/site";
import type { SiteStatusValue } from "@/lib/status";

/**
 * The identity column of the home hero. It keeps the dossier header and the
 * real facts of the old cover card, but drops the card surface: the lanyard
 * badge beside it is the object, so the copy stays open on the page and the
 * whole block reads as one cover sheet rather than a second panel.
 *
 * Every fact traces to PROFILE.md: the name and role line from lines 8–9,
 * the statement and summary from lines 18–24, the current role from
 * `experience[0]` (lines 36–42), the target roles from line 12 and the
 * location facts from line 11.
 */
export function HeroCopy({ status }: { status: SiteStatusValue }) {
  const [statementLead, statementAccent] = splitStatement();
  const current = experience[0];
  const showStatus = status.visible && status.label.trim() !== "";

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-border pb-4">
        <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-[0.6875rem] leading-relaxed tracking-[0.16em] uppercase">
          <span className="text-muted-foreground">Profile</span>
          {showStatus ? (
            <>
              <span aria-hidden="true" className="hidden text-border sm:inline">
                /
              </span>
              <StatusLamp
                label={status.label}
                tone={status.tone}
                visible={status.visible}
              />
            </>
          ) : null}
        </p>
      </div>

      <h1
        id="identity-heading"
        className="mt-6 font-heading text-[3rem] leading-[0.95] font-semibold tracking-[-0.03em] text-balance text-foreground sm:text-[3.75rem] xl:text-[4.5rem]"
      >
        {siteConfig.name}
      </h1>

      <p className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1 font-mono text-[0.6875rem] tracking-[0.14em] uppercase">
        <span className="text-foreground">{homeIdentity.coverLine[0]}</span>
        <span aria-hidden="true" className="text-border">
          /
        </span>
        <span className="text-muted-foreground">
          {homeIdentity.coverLine[1]}
        </span>
        <span aria-hidden="true" className="text-border">
          /
        </span>
        <span className="text-muted-foreground">
          {homeIdentity.coverLine[2]}
        </span>
      </p>

      <p className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[0.8125rem] leading-snug">
        <span className="inline-flex items-center gap-1.5 font-mono text-[0.625rem] tracking-[0.14em] text-muted-foreground uppercase">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-success" />
          Currently
        </span>
        <span className="text-foreground">
          {current.title}, {current.organization}
        </span>
        <span className="font-mono text-[0.6875rem] text-muted-foreground tabular-nums">
          {current.dateRange}
        </span>
      </p>

      <p className="mt-6 max-w-[21ch] font-heading text-[2rem] leading-[1.06] font-semibold tracking-[-0.02em] text-balance text-foreground sm:text-[2.5rem] xl:text-[2.75rem]">
        {statementLead}
        <span className="hero-highlight">{statementAccent}</span>
      </p>

      <p className="mt-4 max-w-[60ch] text-[0.9375rem] leading-[1.65] text-pretty text-muted-foreground sm:text-base">
        {homeIdentity.summary}
      </p>

      <div className="mt-5">
        <p
          id="identity-target-roles-label"
          className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase"
        >
          Target roles
        </p>
        <ul
          aria-labelledby="identity-target-roles-label"
          className="mt-2 flex flex-wrap gap-2"
        >
          {homeIdentity.targetRoles.map((role, index) => (
            <li
              key={role}
              className="inline-flex items-baseline gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5 backdrop-blur-sm"
            >
              <span className="font-mono text-[0.625rem] text-link tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-[0.8125rem] leading-none text-foreground">
                {role}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2.5">
        <Button asChild>
          <Link href="/projects">
            View projects
            <ArrowRight
              aria-hidden="true"
              className="transition-transform duration-150 ease-out group-hover/button:translate-x-0.5"
            />
          </Link>
        </Button>
        <Button asChild variant="outline" className="border-muted-foreground">
          <Link href="/contact">Contact</Link>
        </Button>
        <ResumeAction className="px-1.5" />
      </div>

      <dl className="mt-7 grid gap-px overflow-hidden border-t border-border pt-0 sm:grid-cols-3">
        {[
          { label: "Based in", value: siteConfig.location },
          { label: "Open to relocate", value: "Chennai, Bengaluru, Coimbatore" },
          { label: "Languages", value: "English, Tamil" },
        ].map((item, index) => (
          <div
            key={item.label}
            className={`py-3.5 sm:py-4 ${
              index > 0 ? "border-t border-border sm:border-t-0 sm:border-l sm:pl-5" : ""
            }`}
          >
            <dt className="font-mono text-[0.625rem] tracking-[0.14em] text-muted-foreground uppercase">
              {item.label}
            </dt>
            <dd className="mt-1 text-[0.8125rem] leading-snug text-foreground">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** Keeps the statement one sentence for assistive tech while the marker spans it. */
function splitStatement(): [string, string] {
  const accent = homeIdentity.statementAccent;
  const index = homeIdentity.statement.indexOf(accent);
  if (index < 0) return [homeIdentity.statement, ""];
  return [
    homeIdentity.statement.slice(0, index),
    homeIdentity.statement.slice(index),
  ];
}
