"use client";

import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  Check,
  ChevronDown,
  ScanEye,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { experience } from "@/lib/profile";

type Filter = "all" | "objectways" | "altruist";

const filters = [
  { id: "all", label: "All experience" },
  { id: "objectways", label: "ObjectWays" },
  { id: "altruist", label: "Altruist / Airtel" },
] as const;

const dutySteps = [
  {
    title: "Annotate & review",
    detail: "Egocentric image and video, plus NLP text",
    icon: ScanEye,
  },
  {
    title: "Quality checks",
    detail: "Accuracy and consistency across tasks",
    icon: BadgeCheck,
  },
  {
    title: "Targets & deadlines",
    detail: "Daily quality and productivity targets",
    icon: CalendarDays,
  },
] as const;

const serviceLines = ["postpaid", "prepaid", "DTH", "Wi-Fi/broadband"] as const;

/**
 * The two roles, rebuilt from the supplied dashboard direction with the
 * project's own tokens and only the published PROFILE.md facts.
 *
 * The filter is a small toggle group. The current role keeps its three
 * published duties in a single native `<details>` disclosure, under the
 * summary cards. The previous role uses an accessible tab pattern; each
 * panel repeats one published bullet, and the calls panel shows the real
 * 30–100+ range as a From/To pair, never an average or a needle.
 */
export function ExperienceRoles() {
  const [filter, setFilter] = useState<Filter>("all");
  const [activeTab, setActiveTab] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const [current, previous] = experience;
  if (!current || !previous) return null;

  const publishedDuties = current.bullets.filter(Boolean);

  const previousDetails = [
    { id: "calls", label: "Calls", body: previous.bullets[0] },
    { id: "services", label: "Service lines", body: previous.bullets[1] },
    { id: "training", label: "Email → voice", body: previous.bullets[2] },
  ];
  const activeDetail = previousDetails[activeTab] ?? previousDetails[0];

  function onTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    const last = previousDetails.length - 1;
    let next: number | null = null;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = index === last ? 0 : index + 1;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = index === 0 ? last : index - 1;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = last;
    }

    if (next === null) return;
    event.preventDefault();
    setActiveTab(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <section
      id="experience"
      aria-labelledby="experience-roles-heading"
      className="scroll-mt-24 py-10 sm:py-14"
    >
      <div className="mx-auto w-full max-w-content px-5 sm:px-8 lg:px-12">
        <h2 id="experience-roles-heading" className="sr-only">
          Roles
        </h2>

        <div className="rounded-xl border border-border bg-card/85 p-4 shadow-sm backdrop-blur-sm sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="group"
              aria-label="Filter roles by employer"
              className="flex flex-wrap gap-2"
            >
              {filters.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={filter === option.id}
                  onClick={() => setFilter(option.id)}
                  className={cn(
                    "inline-flex min-h-11 items-center justify-center rounded-full border px-4 text-xs font-medium transition-colors duration-150 ease-out focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none",
                    filter === option.id
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-muted/50 text-muted-foreground hover:text-foreground",
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>

            <p className="font-mono text-[0.625rem] tracking-[0.12em] text-muted-foreground uppercase">
              Two roles · newest first
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-6">
          <article
            aria-labelledby="role-current-heading"
            hidden={filter !== "all" && filter !== "objectways"}
            className="overflow-hidden rounded-2xl border border-border bg-card/85 shadow-sm backdrop-blur-sm"
          >
            <div className="p-5 sm:p-6 lg:p-8">
              <div className="flex flex-col gap-4 border-b border-border pb-5 md:flex-row md:items-start md:justify-between">
                <div>
                  <Badge
                    variant="outline"
                    className="h-auto border-link/30 bg-accent py-1 text-accent-foreground"
                  >
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full bg-link"
                    />
                    Current role
                  </Badge>
                  <h3
                    id="role-current-heading"
                    className="mt-3 font-heading text-2xl leading-tight font-semibold tracking-[-0.015em] text-foreground"
                  >
                    {current.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {current.organization}
                  </p>
                </div>
                <Badge
                  variant="outline"
                  className="h-auto py-1 font-mono text-[0.6875rem] tracking-[0.06em] text-muted-foreground tabular-nums"
                >
                  {current.dateRange}
                </Badge>
              </div>

              <div className="mt-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase">
                    Duties
                  </h4>
                  <p className="text-xs text-muted-foreground">As published</p>
                </div>
                <ol className="mt-3 grid list-none gap-3 sm:grid-cols-3">
                  {dutySteps.map((step, index) => {
                    const Icon = step.icon;
                    return (
                      <li
                        key={step.title}
                        className="rounded-xl border border-border bg-muted/40 p-4"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[0.625rem] tracking-[0.14em] text-link tabular-nums">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <Icon
                            aria-hidden="true"
                            className="size-4 text-link"
                          />
                        </div>
                        <p className="mt-3 text-sm leading-snug font-semibold text-foreground">
                          {step.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                          {step.detail}
                        </p>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <details className="group mt-4 rounded-xl border border-border bg-muted/30">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-medium text-foreground transition-colors duration-150 ease-out select-none hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none motion-reduce:transition-none [&::-webkit-details-marker]:hidden">
                  <span>
                    Exact duties as published
                    <span className="ml-2 font-mono text-[0.625rem] tracking-[0.08em] text-muted-foreground uppercase">
                      3 items
                    </span>
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className="size-4 shrink-0 text-muted-foreground transition-transform duration-150 ease-out group-open:rotate-180 motion-reduce:transition-none"
                  />
                </summary>
                <ol className="list-decimal space-y-2 border-t border-border py-3 pr-4 pl-9 text-sm leading-relaxed text-muted-foreground marker:text-link">
                  {publishedDuties.map((duty) => (
                    <li key={duty} className="pl-1">
                      {duty}
                    </li>
                  ))}
                </ol>
              </details>
            </div>
          </article>

          <article
            aria-labelledby="role-previous-heading"
            hidden={filter !== "all" && filter !== "altruist"}
            className="overflow-hidden rounded-2xl border border-border bg-card/85 shadow-sm backdrop-blur-sm"
          >
            <div className="p-5 sm:p-6 lg:p-8">
              <div className="flex flex-col gap-4 border-b border-border pb-5 md:flex-row md:items-start md:justify-between">
                <div>
                  <Badge
                    variant="outline"
                    className="h-auto border-border bg-muted/50 py-1 text-muted-foreground"
                  >
                    Previous role
                  </Badge>
                  <h3
                    id="role-previous-heading"
                    className="mt-3 font-heading text-2xl leading-tight font-semibold tracking-[-0.015em] text-foreground"
                  >
                    {previous.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {previous.organization}
                  </p>
                </div>
                <Badge
                  variant="outline"
                  className="h-auto py-1 font-mono text-[0.6875rem] tracking-[0.06em] text-muted-foreground tabular-nums"
                >
                  {previous.dateRange}
                </Badge>
              </div>

              <div className="mt-6 rounded-xl border border-border bg-muted/30 p-4 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h4 className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase">
                      Role details
                    </h4>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Select a published duty.
                    </p>
                  </div>
                </div>

                <div
                  role="tablist"
                  aria-label="Business Associate role details"
                  className="mt-4 flex flex-wrap gap-2"
                >
                  {previousDetails.map((detail, index) => (
                    <button
                      key={detail.id}
                      ref={(element) => {
                        tabRefs.current[index] = element;
                      }}
                      type="button"
                      role="tab"
                      id={`previous-tab-${detail.id}`}
                      aria-selected={activeTab === index}
                      aria-controls="previous-role-panel"
                      tabIndex={activeTab === index ? 0 : -1}
                      onClick={() => setActiveTab(index)}
                      onKeyDown={(event) => onTabKeyDown(event, index)}
                      className={cn(
                        "inline-flex min-h-11 items-center justify-center rounded-full border px-4 text-xs font-medium transition-colors duration-150 ease-out focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none",
                        activeTab === index
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-card text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {detail.id === "training" ? (
                        <>
                          Email{" "}
                          <span aria-hidden="true">→</span> voice
                        </>
                      ) : (
                        detail.label
                      )}
                    </button>
                  ))}
                </div>

                <div
                  id="previous-role-panel"
                  role="tabpanel"
                  aria-labelledby={`previous-tab-${activeDetail.id}`}
                  tabIndex={0}
                  className="mt-3 rounded-lg border border-border bg-card p-4 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
                >
                  <p className="font-mono text-[0.625rem] tracking-[0.12em] text-muted-foreground uppercase">
                    Published duty
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-foreground">
                    {activeDetail.body}
                  </p>

                  {activeDetail.id === "services" ? (
                    <ul className="mt-3 grid list-none grid-cols-2 gap-2 sm:grid-cols-4">
                      {serviceLines.map((line) => (
                        <li
                          key={line}
                          className="flex items-center gap-1.5 rounded-lg border border-border bg-muted/40 px-2.5 py-2 text-xs text-foreground"
                        >
                          <Check
                            aria-hidden="true"
                            className="size-3 text-[var(--record-3)]"
                          />
                          {line}
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {activeDetail.id === "calls" ? (
                    <dl className="mt-4 grid max-w-xs grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-lg border border-border bg-muted/40 px-4 py-3">
                      <div>
                        <dt className="font-mono text-[0.625rem] tracking-[0.12em] text-muted-foreground uppercase">
                          From
                        </dt>
                        <dd className="mt-1 font-heading text-2xl leading-none font-semibold tabular-nums text-foreground">
                          30
                        </dd>
                      </div>
                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 text-muted-foreground"
                      />
                      <div>
                        <dt className="font-mono text-[0.625rem] tracking-[0.12em] text-muted-foreground uppercase">
                          To
                        </dt>
                        <dd className="mt-1 font-heading text-2xl leading-none font-semibold tabular-nums text-foreground">
                          100+
                        </dd>
                      </div>
                    </dl>
                  ) : null}
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
