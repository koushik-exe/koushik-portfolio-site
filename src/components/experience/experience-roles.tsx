"use client";

import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import {
  BadgeCheck,
  Brain,
  CalendarClock,
  ChevronDown,
  ClipboardCheck,
  CreditCard,
  History,
  ListChecks,
  MapPin,
  PenTool,
  Phone,
  Router,
  ScanEye,
  Smartphone,
  Tv,
  Video,
} from "lucide-react";

import { AnimatedContent } from "@/components/motion/animated-content";
import { cn } from "@/lib/utils";
import { experience } from "@/lib/profile";

type Filter = "all" | "objectways" | "altruist";

const filters = [
  { id: "all", label: "All experience" },
  { id: "objectways", label: "AI & data (ObjectWays)" },
  { id: "altruist", label: "Customer ops (Altruist / Airtel)" },
] as const;

const summary = [
  { icon: History, before: "", strong: "02", after: " Roles (2025–2026)" },
  { icon: Brain, before: "", strong: "AI data & ops", after: "" },
  { icon: MapPin, before: "Based in ", strong: "Karur, TN", after: "" },
] as const;

/**
 * The four steps restate the three published ObjectWays duties in order: the
 * data, the annotation standard, the quality check and the daily target. The
 * headings follow the supplied screen; the copy claims no volume, accuracy
 * percentage, audit pass count or tool, because PROFILE.md publishes none.
 */
const pipeline = [
  {
    title: "Egocentric frame & NLP input",
    detail:
      "First-person image and video data, plus NLP text, for AI training projects.",
    icon: Video,
  },
  {
    title: "Precision annotation",
    detail:
      "Annotate and review against the detailed project guidelines and annotation standards.",
    icon: PenTool,
  },
  {
    title: "QA & consistency audit",
    detail:
      "Run quality checks, identify inconsistencies and keep accuracy and consistency high.",
    icon: ClipboardCheck,
  },
  {
    title: "Model-ready output",
    detail:
      "Delivered to daily quality and productivity targets for AI training projects.",
    icon: BadgeCheck,
  },
] as const;

const dutyCards = [
  {
    icon: ScanEye,
    title: "Multimodal annotation",
    body: "Annotate and review egocentric image and video data and NLP text data for AI training projects, following the project guidelines and annotation standards.",
  },
  {
    icon: ListChecks,
    title: "Quality assurance",
    body: "Run quality checks, identify inconsistencies and keep accuracy and consistency high across assigned tasks.",
  },
  {
    icon: CalendarClock,
    title: "Delivery & targets",
    body: "Work to daily quality and productivity targets, coordinating with the team to meet project deadlines.",
  },
] as const;

const currentNotes = [
  {
    title: "Project scope & standards",
    body: "Handled egocentric (first-person) image and video data, plus NLP text data, for AI training projects. The work follows the detailed project guidelines and annotation standards for each task.",
  },
  {
    title: "QA & accuracy workflow",
    body: "Quality checks look for inconsistencies across the assigned tasks. The record measures the role on accuracy and consistency, held alongside daily quality and productivity targets.",
  },
  {
    title: "Team & collaboration",
    body: "Worked on-site in Karur, coordinating with the team to meet project deadlines.",
  },
] as const;

const serviceLines = [
  {
    id: "postpaid",
    label: "Postpaid",
    icon: CreditCard,
    title: "Postpaid",
    body: "Resolved queries and complaints on postpaid accounts, one of the four service lines in the role.",
  },
  {
    id: "prepaid",
    label: "Prepaid",
    icon: Smartphone,
    title: "Prepaid",
    body: "Resolved queries and complaints on prepaid accounts, one of the four service lines in the role.",
  },
  {
    id: "dth",
    label: "DTH",
    icon: Tv,
    title: "DTH",
    body: "Resolved queries and complaints on DTH accounts, one of the four service lines in the role.",
  },
  {
    id: "wifi",
    label: "Wi-Fi / Broadband",
    icon: Router,
    title: "Wi-Fi / broadband",
    body: "Resolved queries and complaints on Wi-Fi/broadband accounts, one of the four service lines in the role.",
  },
] as const;

const previousNotes = [
  {
    title: "Email-to-voice transition",
    body: "Trained on the email support process before moving to voice. The role strengthened communication, active listening and problem solving under pressure.",
  },
  {
    title: "High-volume resolution",
    body: "Handled 30 to 100+ inbound calls a day, depending on call flow, across postpaid, prepaid, DTH, and Wi-Fi/broadband.",
  },
  {
    title: "Stakeholder & customer communication",
    body: "Supported Airtel's premium “Airtel Black” customer segment in Bengaluru, building stakeholder communication, active listening and problem solving under pressure.",
  },
] as const;

function Disclosure({ title, body }: { title: string; body: string }) {
  return (
    <details className="group rounded-xl border border-border bg-muted/30">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-medium text-foreground transition-colors duration-150 ease-out select-none hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none motion-reduce:transition-none [&::-webkit-details-marker]:hidden">
        <span>{title}</span>
        <ChevronDown
          aria-hidden="true"
          className="size-4 shrink-0 text-muted-foreground transition-transform duration-150 ease-out group-open:rotate-180 motion-reduce:transition-none"
        />
      </summary>
      <div className="border-t border-border px-4 py-3">
        <p className="text-xs leading-relaxed text-muted-foreground">{body}</p>
      </div>
    </details>
  );
}

/**
 * The two roles, following the owner-supplied Work Experience screen.
 *
 * The filter is a toggle group and the summary row restates role count, the
 * two kinds of work and the home city. The current role carries the four-step
 * pipeline, three duty cards and three disclosures. The previous role keeps
 * the service-line explorer and its three disclosures. Every panel repeats a
 * PROFILE.md fact; per-line volumes, resolution rates, account detail and tool
 * names are not in the record, so none is shown.
 */
export function ExperienceRoles() {
  const [filter, setFilter] = useState<Filter>("all");
  const [activeTab, setActiveTab] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const [current, previous] = experience;
  if (!current || !previous) return null;

  const activeLine = serviceLines[activeTab] ?? serviceLines[0];
  const ActiveIcon = activeLine.icon;

  function onTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    const last = serviceLines.length - 1;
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
      aria-labelledby="experience-heading"
      className="scroll-mt-24 pt-8 pb-14 sm:pt-10 sm:pb-20"
    >
      <div className="mx-auto w-full max-w-content px-5 sm:px-8 lg:px-12">
        <h2 id="experience-heading" className="sr-only">
          Roles
        </h2>

        <div className="rounded-2xl border border-border bg-card/85 p-4 shadow-sm backdrop-blur-sm sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="group"
              aria-label="Filter experience by domain"
              className="flex flex-wrap items-center gap-2"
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

            <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-3 text-xs text-muted-foreground lg:border-t-0 lg:pt-0 md:gap-x-6">
              {summary.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.strong} className="flex items-center gap-2">
                    <Icon aria-hidden="true" className="size-4 text-link" />
                    <span>
                      {item.before}
                      <strong className="font-semibold text-foreground">
                        {item.strong}
                      </strong>
                      {item.after}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <p aria-live="polite" className="sr-only">
            Showing {filter === "all" ? 2 : 1} of 2 roles.
          </p>
        </div>

        <div className="mt-6 space-y-8">
          <AnimatedContent
            hidden={filter !== "all" && filter !== "objectways"}
            distance={16}
            blur={6}
            duration={0.4}
          >
            <article
              aria-labelledby="role-current-heading"
              className="rounded-2xl border border-border bg-card/85 p-6 shadow-sm backdrop-blur-sm sm:p-8"
            >
              <header className="flex flex-col gap-4 border-b border-border pb-6 md:flex-row md:items-start md:justify-between">
                <div className="space-y-2">
                  <p className="inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground">
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full bg-link"
                    />
                    Current role
                  </p>
                  <h3
                    id="role-current-heading"
                    className="text-2xl leading-tight font-semibold tracking-tight text-foreground"
                  >
                    {current.title}
                  </h3>
                  <p className="text-sm leading-relaxed font-medium text-muted-foreground">
                    ObjectWays · Karur, Tamil Nadu (on-site)
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 md:shrink-0">
                  <span className="rounded-full bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground">
                    {current.dateRange}
                  </span>
                  <span className="rounded-full border border-border bg-muted/50 px-3 py-1.5 text-xs font-medium text-muted-foreground">
                    On-site
                  </span>
                </div>
              </header>

              <div className="mt-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase">
                    AI data quality pipeline
                  </h4>
                  <p className="font-mono text-xs text-muted-foreground">
                    End-to-end workflow
                  </p>
                </div>

                <ol className="mt-3 grid list-none gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {pipeline.map((step, index) => {
                    const Icon = step.icon;
                    const isFinal = index === pipeline.length - 1;
                    return (
                      <li
                        key={step.title}
                        className={cn(
                          "rounded-xl border p-4",
                          isFinal
                            ? "border-link/30 bg-accent/60"
                            : "border-border bg-muted/40",
                        )}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={cn(
                              "rounded px-2 py-0.5 font-mono text-[0.6875rem] font-semibold tabular-nums",
                              isFinal
                                ? "bg-primary text-primary-foreground"
                                : "bg-accent text-accent-foreground",
                            )}
                          >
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

              <div className="mt-4 grid gap-4 md:grid-cols-3">
                {dutyCards.map((card) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.title}
                      className="rounded-xl border border-border bg-card p-4"
                    >
                      <div className="flex items-center gap-2 text-link">
                        <Icon aria-hidden="true" className="size-4" />
                        <h4 className="text-sm font-semibold text-foreground">
                          {card.title}
                        </h4>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                        {card.body}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 space-y-2">
                {currentNotes.map((note) => (
                  <Disclosure
                    key={note.title}
                    title={note.title}
                    body={note.body}
                  />
                ))}
              </div>
            </article>
          </AnimatedContent>

          <AnimatedContent
            hidden={filter !== "all" && filter !== "altruist"}
            distance={16}
            blur={6}
            duration={0.4}
          >
            <article
              aria-labelledby="role-previous-heading"
              className="rounded-2xl border border-border bg-card/85 p-6 shadow-sm backdrop-blur-sm sm:p-8"
            >
              <header className="flex flex-col gap-4 border-b border-border pb-6 md:flex-row md:items-start md:justify-between">
                <div className="space-y-2">
                  <p className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/50 px-2.5 py-1 text-xs font-medium text-muted-foreground">
                    Customer operations
                  </p>
                  <h3
                    id="role-previous-heading"
                    className="text-2xl leading-tight font-semibold tracking-tight text-foreground"
                  >
                    {previous.title}
                  </h3>
                  <p className="text-sm leading-relaxed font-medium text-muted-foreground">
                    Altruist Technologies Pvt. Ltd. · Client: Airtel, Bengaluru
                    (on-site)
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 md:shrink-0">
                  <span className="rounded-full border border-border bg-muted/50 px-3 py-1.5 text-xs font-medium text-muted-foreground tabular-nums">
                    {previous.dateRange}
                  </span>
                  <span className="rounded-full bg-accent px-3 py-1.5 text-xs font-medium text-accent-foreground">
                    Airtel Black
                  </span>
                </div>
              </header>

              <div className="mt-6 rounded-xl border border-border bg-muted/30 p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h4 className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase">
                      Service line explorer
                    </h4>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Select a service line to view the published focus.
                    </p>
                  </div>
                  <p className="inline-flex items-center gap-2 self-start rounded-full bg-accent px-3 py-1.5 text-xs font-medium text-accent-foreground">
                    <Phone aria-hidden="true" className="size-3.5" />
                    30–100+ inbound calls a day
                  </p>
                </div>

                <div
                  role="tablist"
                  aria-label="Airtel service lines"
                  className="mt-4 flex flex-wrap gap-2"
                >
                  {serviceLines.map((line, index) => (
                    <button
                      key={line.id}
                      ref={(element) => {
                        tabRefs.current[index] = element;
                      }}
                      type="button"
                      role="tab"
                      id={`service-tab-${line.id}`}
                      aria-selected={activeTab === index}
                      aria-controls="service-line-panel"
                      tabIndex={activeTab === index ? 0 : -1}
                      onClick={() => setActiveTab(index)}
                      onKeyDown={(event) => onTabKeyDown(event, index)}
                      className={cn(
                        "inline-flex min-h-11 items-center justify-center rounded-lg border px-3.5 text-xs font-medium transition-colors duration-150 ease-out focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none",
                        activeTab === index
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-card text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {line.label}
                    </button>
                  ))}
                </div>

                <div
                  id="service-line-panel"
                  role="tabpanel"
                  aria-labelledby={`service-tab-${activeLine.id}`}
                  tabIndex={0}
                  className="mt-3 grid items-center gap-4 rounded-xl border border-border bg-card p-4 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none md:grid-cols-3"
                >
                  <div className="space-y-1.5 md:col-span-2">
                    <div className="flex items-center gap-2">
                      <ActiveIcon
                        aria-hidden="true"
                        className="size-4 text-link"
                      />
                      <h4 className="text-sm font-semibold text-foreground">
                        {activeLine.title}
                      </h4>
                    </div>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {activeLine.body}
                    </p>
                  </div>

                  <div className="rounded-lg border border-border/70 bg-muted/40 p-3">
                    <p className="font-mono text-[0.625rem] tracking-[0.12em] text-muted-foreground uppercase">
                      Primary focus
                    </p>
                    <p className="mt-1 text-xs font-semibold text-foreground">
                      Queries &amp; complaints
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                {previousNotes.map((note) => (
                  <Disclosure
                    key={note.title}
                    title={note.title}
                    body={note.body}
                  />
                ))}
              </div>
            </article>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}
