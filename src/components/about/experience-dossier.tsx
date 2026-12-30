"use client";

import {
  ArrowRight,
  BadgeCheck,
  BookOpenCheck,
  ChevronDown,
  ChevronRight,
  CreditCard,
  History,
  ListFilter,
  MapPin,
  Satellite,
  ScanEye,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Wifi,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { AboutSectionHeader } from "@/components/about/section-header";
import { AnimatedContent } from "@/components/motion/animated-content";
import { cn } from "cn";
import { experience } from "@/lib/profile";

type RoleFilter = "all" | "current" | "past";

type RoleMeta = {
  category: string;
  status: "Current" | "Past";
  filter: Exclude<RoleFilter, "all">;
  /** Static scan keywords, each a short paraphrase of a published bullet. */
  tags: readonly string[];
  figure: {
    index: string;
    label: string;
    count: string;
    kind: "duties" | "services";
  };
};

/**
 * Presentation-only metadata for the two published roles, in the same order as
 * `experience`. Every string below paraphrases a line in PROFILE.md; nothing is
 * added. The figures restate the published duties, they are not measured data.
 */
const roleMeta: readonly RoleMeta[] = [
  {
    category: "Analyst",
    status: "Current",
    filter: "current",
    tags: [
      "Egocentric image & video",
      "NLP text annotation",
      "QA & consistency",
    ],
    figure: {
      index: "Fig. 01",
      label: "Duty sequence",
      count: "03 steps",
      kind: "duties",
    },
  },
  {
    category: "Customer-facing",
    status: "Past",
    filter: "past",
    tags: ["30–100+ calls a day", "Voice & email support", "Active listening"],
    figure: {
      index: "Fig. 02",
      label: "Service lines",
      count: "04 lines",
      kind: "services",
    },
  },
];

/** The three duties from the published current-role bullets, in their order. */
const dutySteps = [
  {
    label: "Annotate",
    note: "image, video, text",
    icon: ScanEye,
  },
  {
    label: "Review",
    note: "quality checks",
    icon: ShieldCheck,
  },
  {
    label: "Standard",
    note: "project guidelines",
    icon: BookOpenCheck,
  },
] as const;

/** The four service lines named in the published past-role bullet. */
const serviceLines = [
  { label: "Postpaid", icon: Smartphone },
  { label: "Prepaid", icon: CreditCard },
  { label: "DTH", icon: Satellite },
  { label: "Wi-Fi/broadband", icon: Wifi },
] as const;

const filters: readonly {
  id: RoleFilter;
  label: string;
  shortLabel: string;
  dot?: string;
}[] = [
  { id: "all", label: "All roles", shortLabel: "All" },
  {
    id: "current",
    label: "Current",
    shortLabel: "Current",
    dot: "bg-[var(--heat-1)]",
  },
  { id: "past", label: "Past", shortLabel: "Past", dot: "bg-[var(--heat-2)]" },
];

/**
 * The three at-a-glance facts above the record. Each one restates the published
 * roles: how many there are, the current title, and the published focus on AI
 * data annotation and quality. "Open to relocate" already appears twice on the
 * cover, so it is not repeated here.
 */
const facts = [
  {
    label: "Roles",
    value: String(experience.length).padStart(2, "0"),
    icon: History,
  },
  { label: "Current", value: experience[0].title, icon: BadgeCheck },
  { label: "Focus", value: "AI data quality", icon: ScanEye },
] as const;

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/**
 * The small plate inside each role card: a ruled figure caption, then either
 * the three published duties as a short rail or the four published service
 * lines as instrument tiles plus the stated call range. It mirrors the home
 * project figures; every label restates PROFILE.md and the rail is decorative.
 */
function RoleFigure({ meta }: { meta: RoleMeta }) {
  const accentText =
    "text-[color-mix(in_oklab,var(--role-accent)_68%,var(--foreground))]";

  return (
    <figure className="pt-2">
      <figcaption className="flex items-baseline justify-between gap-3 font-mono text-[0.6875rem] leading-none tracking-[0.12em] uppercase">
        <span className="flex min-w-0 items-baseline gap-2">
          <span className={cn("shrink-0 tabular-nums", accentText)}>
            {meta.figure.index}
          </span>
          <span aria-hidden="true" className="text-border">
            /
          </span>
          <span className="min-w-0 text-muted-foreground">
            {meta.figure.label}
          </span>
        </span>
        <span className="shrink-0 text-muted-foreground tabular-nums">
          {meta.figure.count}
        </span>
      </figcaption>

      {meta.figure.kind === "duties" ? (
        <>
          <div className="relative mt-4 max-w-[32rem]">
            <span
              aria-hidden="true"
              className="absolute top-4 right-[16.67%] left-[16.67%] h-px bg-diagram"
            />
            {[33.333, 66.667].map((left) => (
              <span
                key={left}
                aria-hidden="true"
                className="absolute top-4 z-20 -translate-x-1/2 -translate-y-1/2 bg-card p-0.5"
                style={{ left: `${left}%` }}
              >
                <ChevronRight
                  className="size-3 text-muted-foreground"
                  strokeWidth={1.5}
                />
              </span>
            ))}
            <ol
              aria-label="Current role duties, in the published order"
              className="relative z-10 grid grid-cols-3"
            >
              {dutySteps.map((step) => (
                <li
                  key={step.label}
                  className="relative z-10 flex min-w-0 flex-col items-center text-center"
                >
                  <span className="flex size-8 items-center justify-center rounded-full border border-diagram bg-card text-[var(--role-accent)]">
                    <step.icon
                      aria-hidden="true"
                      className="size-4"
                      strokeWidth={1.5}
                    />
                  </span>
                  <span className="mt-2 text-[0.75rem] leading-snug text-foreground">
                    {step.label}
                  </span>
                  <span className="mt-0.5 max-w-[14ch] text-[0.6875rem] leading-snug text-pretty text-muted-foreground">
                    {step.note}
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="mt-3 flex items-center gap-3 border-t border-border/60 pt-3">
            <span className="shrink-0 font-mono text-[0.625rem] leading-none tracking-[0.12em] text-muted-foreground uppercase">
              Daily targets
            </span>
            <span aria-hidden="true" className="h-px flex-1 bg-border" />
            <span className="text-[0.75rem] leading-snug text-foreground">
              Quality + productivity
            </span>
          </div>
        </>
      ) : (
        <div className="mt-4">
          <ul
            aria-label="Service lines covered"
            className="grid grid-cols-2 gap-2"
          >
            {serviceLines.map((line) => (
              <li
                key={line.label}
                className="flex items-center gap-2 rounded-lg border border-border/80 bg-muted/40 px-2.5 py-2"
              >
                <line.icon
                  aria-hidden="true"
                  className="size-3.5 shrink-0 text-[var(--role-accent)]"
                  strokeWidth={1.6}
                />
                <span className="text-[0.75rem] leading-snug text-foreground">
                  {line.label}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-4">
            <div className="flex items-baseline justify-between gap-3 font-mono text-[0.625rem] leading-none tracking-[0.12em] uppercase">
              <span className="text-muted-foreground">Calls a day</span>
              <span className="text-muted-foreground">Range</span>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <span
                className={cn(
                  "font-mono text-[0.6875rem] leading-none tabular-nums",
                  accentText,
                )}
              >
                30
              </span>
              <div aria-hidden="true" className="relative h-3 flex-1">
                <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-diagram" />
                <span className="absolute top-1/2 left-0 size-1.5 -translate-y-1/2 rounded-full bg-[var(--role-accent)]" />
                <span className="absolute top-1/2 right-0 size-1.5 -translate-y-1/2 rounded-full bg-[var(--role-accent)]" />
              </div>
              <span
                className={cn(
                  "font-mono text-[0.6875rem] leading-none tabular-nums",
                  accentText,
                )}
              >
                100+
              </span>
            </div>
          </div>
        </div>
      )}
    </figure>
  );
}

export function ExperienceDossier() {
  const [filter, setFilter] = useState<RoleFilter>("all");

  const visible = roleMeta
    .map((meta, index) => ({ meta, role: experience[index] }))
    .filter(({ meta }) => filter === "all" || meta.filter === filter);

  const counts: Record<RoleFilter, number> = {
    all: experience.length,
    current: roleMeta.filter((meta) => meta.filter === "current").length,
    past: roleMeta.filter((meta) => meta.filter === "past").length,
  };

  return (
    <section
      aria-labelledby="about-experience-heading"
      className="border-t border-border py-14 sm:py-16 lg:py-20"
    >
      <AnimatedContent
        className="mx-auto w-full max-w-content px-5 sm:px-8 lg:px-12"
        distance={16}
        blur={6}
        duration={0.4}
      >
        <AboutSectionHeader
          id="about-experience-heading"
          index="01"
          label="Experience"
          title="Two roles, one throughline"
          intro="Annotation quality at ObjectWays, and a customer-facing record at Altruist: both are about listening closely, following a standard and keeping detail consistent."
        />

        <ul className="mt-8 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {facts.map((fact) => (
            <li
              key={fact.label}
              className="flex items-center gap-3 rounded-lg border border-border bg-card/70 px-3.5 py-3"
            >
              <span
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-md border border-border bg-muted/50 text-link"
              >
                <fact.icon className="size-4" strokeWidth={1.6} />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[0.625rem] leading-none tracking-[0.12em] text-muted-foreground uppercase">
                  {fact.label}
                </p>
                <p className="mt-1 text-[0.9375rem] leading-snug font-medium text-foreground">
                  {fact.value}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 lg:mt-8">
          <div className="flex items-center gap-2 font-mono text-[0.6875rem] leading-none tracking-[0.12em] text-muted-foreground uppercase">
            <ListFilter aria-hidden="true" className="size-4 text-link" />
            Filter roles
          </div>
          <div
            role="group"
            aria-label="Filter experience roles"
            className="grid w-full grid-cols-3 items-center gap-1 rounded-full border border-border bg-muted/60 p-1 sm:inline-flex sm:w-auto"
          >
            {filters.map((item) => {
              const active = item.id === filter;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(item.id)}
                  className={cn(
                    "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full px-2 font-mono text-[0.6875rem] leading-none tracking-[0.06em] whitespace-nowrap transition-colors duration-150 ease-out sm:px-3.5",
                    active
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground",
                    focusRing,
                  )}
                >
                  {item.dot ? (
                    <span
                      aria-hidden="true"
                      className={cn("size-1.5 rounded-full", item.dot)}
                    />
                  ) : null}
                  <span className="min-[360px]:hidden">{item.shortLabel}</span>
                  <span className="hidden min-[360px]:inline">
                    {item.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="ml-1 border-l border-current/30 pl-1.5 text-[0.625rem] tabular-nums"
                  >
                    {counts[item.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <p role="status" className="sr-only">
          Showing {visible.length} of {experience.length} roles.
        </p>

        <ol
          className={cn(
            "mt-6 grid grid-cols-1 gap-4 lg:mt-8",
            filter === "all" && "lg:grid-cols-2",
            filter !== "all" && "lg:mx-auto lg:max-w-[40rem]",
          )}
        >
          {visible.map(({ meta, role }) => {
            const current = meta.status === "Current";
            return (
              <li key={role.title}>
                <article
                  className={cn(
                    "about-bento-card about-role-card flex h-full flex-col justify-between p-6 transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-18px_rgb(0_0_0/0.28)] md:p-8",
                    !current && "about-role-card--past",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="about-role-edge absolute inset-x-0 top-0 h-[3px]"
                  />
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center rounded-full border border-[color-mix(in_oklab,var(--role-accent)_34%,var(--border))] bg-[color-mix(in_oklab,var(--role-tint)_42%,var(--card))] px-2.5 py-1 font-mono text-[0.6875rem] leading-none tracking-[0.12em] text-foreground uppercase">
                          {meta.category}
                        </span>
                        <span
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[0.6875rem] leading-none tracking-[0.12em] uppercase",
                            current
                              ? "border-[color-mix(in_oklab,var(--warning)_45%,var(--border))] bg-[color-mix(in_oklab,var(--highlight)_30%,var(--card))] text-foreground"
                              : "border-border bg-muted/60 text-muted-foreground",
                          )}
                        >
                          <span className="relative flex size-2">
                            {current ? (
                              <span className="absolute inline-flex size-full animate-ping rounded-full bg-warning opacity-60 motion-reduce:hidden" />
                            ) : null}
                            <span
                              className={cn(
                                "relative inline-flex size-2 rounded-full",
                                current ? "bg-warning" : "bg-muted-foreground",
                              )}
                            />
                          </span>
                          {meta.status}
                        </span>
                      </div>
                      <span className="font-mono text-[0.6875rem] leading-none tracking-[0.04em] text-muted-foreground tabular-nums">
                        {role.dateRange}
                      </span>
                    </div>

                    <div className="mt-5">
                      <h3 className="font-heading text-xl leading-tight font-semibold tracking-[-0.01em] text-foreground sm:text-2xl">
                        {role.title}
                      </h3>
                      <p className="mt-1.5 flex items-start gap-1.5 text-[0.8125rem] leading-snug text-muted-foreground">
                        <MapPin
                          aria-hidden="true"
                          className="mt-0.5 size-4 shrink-0 text-muted-foreground/70"
                        />
                        {role.organization}
                      </p>
                    </div>

                    <ol className="mt-5 divide-y divide-border/60 border-t border-border/60">
                      {role.bullets.map((bullet, index) => (
                        <li
                          key={bullet}
                          className="grid grid-cols-[2rem_1fr] gap-2 py-3"
                        >
                          <span
                            aria-hidden="true"
                            className="font-mono text-[0.6875rem] leading-6 font-semibold tabular-nums text-[color-mix(in_oklab,var(--role-accent)_68%,var(--foreground))]"
                          >
                            {String(index + 1).padStart(2, "0")}.
                          </span>
                          <p
                            className={cn(
                              "text-[0.875rem] leading-relaxed text-pretty",
                              current
                                ? "text-foreground"
                                : "text-muted-foreground",
                            )}
                          >
                            {bullet}
                          </p>
                        </li>
                      ))}
                    </ol>

                    <ul
                      aria-label={`${role.title} highlights`}
                      className="mt-5 flex flex-wrap gap-2 border-t border-border/60 pt-4"
                    >
                      {meta.tags.map((tag) => (
                        <li
                          key={tag}
                          className="inline-flex items-center rounded-lg border border-border bg-muted/40 px-2.5 py-1 text-[0.8125rem] leading-snug text-foreground"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <details className="group mt-5 border-t border-border/60 pt-2">
                    <summary
                      className={cn(
                        "flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-md text-[0.8125rem] leading-none font-medium text-muted-foreground transition-colors duration-150 ease-out hover:text-foreground [&::-webkit-details-marker]:hidden",
                        focusRing,
                      )}
                    >
                      <span className="flex items-center gap-1.5">
                        <SlidersHorizontal
                          aria-hidden="true"
                          className="size-4 text-link"
                          strokeWidth={1.6}
                        />
                        Role details
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className="size-4 transition-transform duration-200 ease-out group-open:rotate-180 motion-reduce:transition-none"
                      />
                    </summary>
                    <RoleFigure meta={meta} />
                  </details>
                </article>
              </li>
            );
          })}
        </ol>

        <div className="mt-6 flex justify-end border-t border-border/60 pt-2">
          <Link
            href="/experience"
            className={cn(
              "group inline-flex min-h-11 items-center gap-1.5 rounded-md text-[0.8125rem] font-medium text-foreground transition-colors duration-150 ease-out hover:text-link",
              focusRing,
            )}
          >
            Full experience
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </AnimatedContent>
    </section>
  );
}
