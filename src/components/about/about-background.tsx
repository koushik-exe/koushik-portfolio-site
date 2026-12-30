"use client";

import {
  BadgeCheck,
  ChartNoAxesCombined,
  Check,
  ChevronDown,
  Copy,
  Database,
  FileText,
  GraduationCap,
  Languages,
  LayoutGrid,
  List,
  Table2,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

import { AnimatedContent } from "@/components/motion/animated-content";
import { cn } from "cn";
import { education } from "@/lib/profile";
import { skillGroups } from "@/lib/skills";

type FilterId = "all" | "degree" | "certification";
type ViewId = "bento" | "timeline";

type CredentialMeta = {
  icon: LucideIcon;
  /** Stage label printed beside the date and at the foot of the card. */
  stage: string;
  category: Exclude<FilterId, "all">;
  /** Accent classes for the icon plate. */
  plate: string;
  /** Accent dot beside the date. */
  dot: string;
  /** Accent applied to the card's leading edge. */
  edge?: string;
  /** Accent used on the result read-out. */
  result?: string;
  /** Subject printed as a tag under the institution. */
  tag?: string;
  tools?: readonly { label: string; icon: LucideIcon }[];
  details: readonly { label: string; value: string }[];
  copy: string;
  copyName: string;
};

/**
 * Presentation only. Every value below is a re-statement of PROFILE.md:
 * Business Analytics is the primary MBA subject and Marketing the secondary;
 * the scores are the published CGPA and percentage; no progress bar, level
 * scale or derived score is drawn, because the profile does not publish one.
 */
const credentialMeta: Record<string, CredentialMeta> = {
  "MBA, Business Analytics": {
    icon: ChartNoAxesCombined,
    stage: "Postgraduate",
    category: "degree",
    plate: "border-link/25 bg-link/10 text-link",
    dot: "bg-link",
    edge: "border-l-4 border-l-link",
    result: "border-link/30 bg-link/10 text-link",
    tag: "Business Analytics",
    details: [
      {
        label: "Focus areas",
        value: "Business Analytics (primary), Marketing (secondary)",
      },
      { label: "Stage", value: "Postgraduate degree" },
      { label: "Location", value: "Coimbatore, Tamil Nadu" },
    ],
    copy: "2023–2025 · MBA, Business Analytics — Rathinam Global University, Coimbatore (CGPA 7.64)",
    copyName: "MBA credential",
  },
  BBA: {
    icon: GraduationCap,
    stage: "Undergraduate",
    category: "degree",
    plate: "border-border bg-muted/50 text-muted-foreground",
    dot: "bg-muted-foreground",
    result: "border-border bg-muted/50 text-foreground",
    details: [
      {
        label: "Qualification",
        value: "Bachelor of Business Administration",
      },
      { label: "Result", value: "69.6%" },
      { label: "Location", value: "Karur, Tamil Nadu" },
    ],
    copy: "2020–2023 · BBA — Valluvar College of Science and Management, Karur (69.6%)",
    copyName: "BBA credential",
  },
  "Honor Diploma in Computer Application (HDCA)": {
    icon: Terminal,
    stage: "Certification",
    category: "certification",
    plate: "border-success/30 bg-success/10 text-success",
    dot: "bg-success",
    tools: [
      { label: "Advanced Excel", icon: Table2 },
      { label: "SQL", icon: Database },
      { label: "MS Office", icon: FileText },
    ],
    details: [
      { label: "Awarded", value: "2021" },
      { label: "Provider", value: "Computer Software College" },
      { label: "Tools & skills", value: "Advanced Excel, SQL, MS Office" },
    ],
    copy: "2021 · Honor Diploma in Computer Application (HDCA) — Computer Software College (Advanced Excel, SQL and MS Office)",
    copyName: "HDCA credential",
  },
};

function metaFor(qualification: string): CredentialMeta {
  return (
    credentialMeta[qualification] ?? {
      icon: GraduationCap,
      stage: "Qualification",
      category: "degree",
      plate: "border-border bg-muted/50 text-muted-foreground",
      dot: "bg-muted-foreground",
      details: [],
      copy: "",
      copyName: "credential",
    }
  );
}

const filters: readonly { id: FilterId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "degree", label: "Degrees" },
  { id: "certification", label: "Certifications" },
];

const counts: Record<FilterId, number> = {
  all: education.length,
  degree: education.filter(
    (entry) => metaFor(entry.qualification).category === "degree",
  ).length,
  certification: education.filter(
    (entry) => metaFor(entry.qualification).category === "certification",
  ).length,
};

const languageItems =
  skillGroups.find((group) => group.label === "Languages")?.items ?? [];

/**
 * Language notes restate the profile. The level itself is shown verbatim
 * ("professional working", "native"); the note adds no rating or score.
 */
const languageNotes: Record<string, string> = {
  English:
    "Professional working proficiency, used for business and technical communication as stated in the profile.",
  Tamil:
    "Native proficiency, the primary spoken language as stated in the profile.",
};

const fallbackLanguageNote = "Level as stated in the profile.";

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

/**
 * Disclosure sheet. The content stays in the document at all times; closed
 * cards only clip the row track, and `inert` keeps the hidden copy out of the
 * accessibility tree and tab order. Reduced motion lands on the final state
 * through the global 0.01ms override in globals.css.
 */
function Disclosure({
  id,
  open,
  children,
}: {
  id: string;
  open: boolean;
  children: ReactNode;
}) {
  return (
    <div
      id={id}
      className="edu-disclosure"
      data-open={open ? "true" : "false"}
      inert={!open}
    >
      <div>{children}</div>
    </div>
  );
}

function CredentialCard({
  qualification,
  institution,
  dateRange,
  note,
  meta,
  lead,
  hidden,
  className,
  onCopy,
}: {
  qualification: string;
  institution: string;
  dateRange: string;
  note: string;
  meta: CredentialMeta;
  lead: boolean;
  hidden?: boolean;
  className?: string;
  onCopy: (message: string) => void;
}) {
  const [open, setOpen] = useState(true);
  const [copied, setCopied] = useState(false);
  const panelId = useId();
  const Icon = meta.icon;

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1600);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function handleCopy() {
    const ok = await copyToClipboard(meta.copy);
    setCopied(ok);
    onCopy(
      ok ? "Copied to clipboard" : "Copy is not available in this browser",
    );
  }

  return (
    <article
      data-category={meta.category}
      data-lead={lead ? "true" : "false"}
      hidden={hidden}
      className={cn(
        "flex h-full flex-col rounded-xl border border-border bg-card p-5 transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_10px_28px_-16px_rgb(0_0_0/0.2)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:p-6",
        meta.edge ?? "",
        className,
      )}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span
              aria-hidden="true"
              className={`flex size-8 shrink-0 items-center justify-center rounded-lg border ${meta.plate}`}
            >
              <Icon className="size-[1.125rem]" strokeWidth={1.7} />
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[0.6875rem] leading-none text-muted-foreground tabular-nums">
              <span
                aria-hidden="true"
                className={cn("size-1.5 rounded-full", meta.dot)}
              />
              {dateRange}
            </span>
            {lead ? (
              <>
                <span aria-hidden="true" className="text-border">
                  •
                </span>
                <span className="font-mono text-[0.625rem] leading-none font-medium tracking-[0.12em] text-link uppercase">
                  {meta.stage}
                </span>
              </>
            ) : null}
          </div>

          <h3 className="mt-3 font-heading text-xl leading-tight font-semibold tracking-[-0.01em] text-foreground">
            {qualification}
          </h3>
          <p className="mt-1 text-[0.8125rem] leading-snug text-muted-foreground">
            {institution}
          </p>

          {meta.tag ? (
            <span className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border border-border bg-muted/50 px-2 py-1 font-mono text-[0.625rem] leading-none text-muted-foreground">
              <ChartNoAxesCombined
                aria-hidden="true"
                className="size-3 text-link"
              />
              {meta.tag}
            </span>
          ) : null}
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-end">
          {meta.result ? (
            <span
              className={cn(
                "inline-flex items-center rounded-lg border px-3 py-1 font-mono text-[0.6875rem] leading-none font-medium tabular-nums",
                meta.result,
              )}
            >
              {note}
            </span>
          ) : null}

          <button
            type="button"
            onClick={handleCopy}
            className={cn(
              "inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 py-1 font-mono text-[0.6875rem] leading-none text-muted-foreground transition-colors duration-150 ease-out hover:bg-muted hover:text-foreground",
              focusRing,
            )}
            aria-label={`Copy ${meta.copyName} summary`}
            title="Copy credential summary"
          >
            {copied ? (
              <Check aria-hidden="true" className="size-3.5 text-success" />
            ) : (
              <Copy aria-hidden="true" className="size-3.5" />
            )}
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>
      </div>

      {meta.tools ? (
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {meta.tools.map((tool) => {
            const ToolIcon = tool.icon;
            return (
              <li
                key={tool.label}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-muted/40 px-2 py-1 font-mono text-[0.625rem] leading-none text-muted-foreground"
              >
                <ToolIcon aria-hidden="true" className="size-3 text-success" />
                {tool.label}
              </li>
            );
          })}
        </ul>
      ) : null}

      <div className="mt-auto pt-5">
        <div className="flex items-center justify-between gap-3 border-t border-border/60 pt-2.5">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((value) => !value)}
            className={cn(
              "inline-flex min-h-11 items-center gap-1.5 rounded-lg font-mono text-[0.6875rem] leading-none text-link transition-colors duration-150 ease-out hover:text-link-hover",
              focusRing,
            )}
          >
            <span>{open ? "Hide details" : "View details"}</span>
            <ChevronDown
              aria-hidden="true"
              className={cn(
                "size-4 transition-transform duration-200 ease-out motion-reduce:transition-none",
                open && "rotate-180",
              )}
            />
          </button>
          <span className="font-mono text-[0.625rem] leading-none tracking-[0.1em] text-muted-foreground uppercase">
            {meta.stage}
          </span>
        </div>

        <Disclosure id={panelId} open={open}>
          <dl
            className={cn(
              "grid gap-2.5 pt-3",
              lead ? "sm:grid-cols-3" : "sm:grid-cols-1",
            )}
          >
            {meta.details.map((detail) => (
              <div
                key={detail.label}
                className="rounded-lg border border-border/60 bg-muted/40 p-3"
              >
                <dt className="font-mono text-[0.625rem] leading-none tracking-[0.12em] text-muted-foreground uppercase">
                  {detail.label}
                </dt>
                <dd className="mt-1.5 text-[0.8125rem] leading-snug text-foreground">
                  {detail.value}
                </dd>
              </div>
            ))}
          </dl>
        </Disclosure>
      </div>
    </article>
  );
}

export function AboutBackground() {
  const [filter, setFilter] = useState<FilterId>("all");
  const [view, setView] = useState<ViewId>("bento");
  const [openLanguage, setOpenLanguage] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (toastTimer.current !== null) {
        window.clearTimeout(toastTimer.current);
      }
    },
    [],
  );

  function showToast(message: string) {
    setToast(message);
    if (toastTimer.current !== null) {
      window.clearTimeout(toastTimer.current);
    }
    toastTimer.current = window.setTimeout(() => setToast(null), 1800);
  }

  const status =
    filter === "all"
      ? `Showing all ${counts.all} credentials`
      : filter === "degree"
        ? `Showing ${counts.degree} degrees`
        : `Showing ${counts.certification} certification`;

  return (
    <section
      aria-labelledby="about-education-heading"
      className="border-t border-border py-14 sm:py-16 lg:py-20"
    >
      <AnimatedContent
        className="mx-auto w-full max-w-content px-5 sm:px-8 lg:px-12"
        distance={16}
        blur={6}
        duration={0.4}
      >
        <header className="border-t border-border pt-6 lg:pt-8">
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="flex items-center gap-2 lg:col-span-4">
              <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-muted/60 px-2.5 py-1 font-mono text-[0.6875rem] leading-none tracking-tight text-muted-foreground">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-link"
                />
                03 / Education
              </span>
            </div>

            <div className="lg:col-span-8">
              <h2
                id="about-education-heading"
                className="scroll-mt-24 font-heading text-3xl leading-[1.15] font-semibold tracking-[-0.015em] text-balance text-foreground sm:text-4xl lg:scroll-mt-28"
              >
                Education and languages
              </h2>
              <p className="mt-3 max-w-2xl text-[0.9375rem] leading-relaxed text-pretty text-muted-foreground sm:text-base">
                The academic record behind the analyst work, and the language
                levels exactly as the profile states them.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border/70 pt-4">
                <div
                  role="group"
                  aria-label="Filter education credentials"
                  className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-border bg-muted/60 p-1"
                >
                  {filters.map((entry) => {
                    const active = entry.id === filter;
                    return (
                      <button
                        key={entry.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setFilter(entry.id)}
                        className={cn(
                          "inline-flex min-h-11 items-center rounded-lg border px-3 py-1 font-mono text-[0.6875rem] leading-none transition-colors duration-150 ease-out",
                          active
                            ? "border-border/60 bg-card text-foreground shadow-sm"
                            : "border-transparent text-muted-foreground hover:text-foreground",
                          focusRing,
                        )}
                      >
                        {entry.label}
                        <span
                          aria-hidden="true"
                          className="ml-1 text-muted-foreground tabular-nums"
                        >
                          ({counts[entry.id]})
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div
                  role="group"
                  aria-label="Switch layout view"
                  className="inline-flex items-center gap-1 rounded-xl border border-border bg-muted/60 p-1"
                >
                  <button
                    type="button"
                    aria-pressed={view === "bento"}
                    onClick={() => setView("bento")}
                    className={cn(
                      "inline-flex min-h-11 items-center gap-1.5 rounded-lg border px-3 py-1 font-mono text-[0.6875rem] leading-none transition-colors duration-150 ease-out",
                      view === "bento"
                        ? "border-border/60 bg-card text-link shadow-sm"
                        : "border-transparent text-muted-foreground hover:text-foreground",
                      focusRing,
                    )}
                  >
                    <LayoutGrid aria-hidden="true" className="size-3.5" />
                    Bento grid
                  </button>
                  <button
                    type="button"
                    aria-pressed={view === "timeline"}
                    onClick={() => setView("timeline")}
                    className={cn(
                      "inline-flex min-h-11 items-center gap-1.5 rounded-lg border px-3 py-1 font-mono text-[0.6875rem] leading-none transition-colors duration-150 ease-out",
                      view === "timeline"
                        ? "border-border/60 bg-card text-link shadow-sm"
                        : "border-transparent text-muted-foreground hover:text-foreground",
                      focusRing,
                    )}
                  >
                    <List aria-hidden="true" className="size-3.5" />
                    Timeline
                  </button>
                </div>
              </div>

              <p role="status" className="sr-only">
                {status}. {view === "bento" ? "Bento grid" : "Timeline"} view.
              </p>
            </div>
          </div>
        </header>

        <div className="mt-8 grid gap-4 lg:mt-10 lg:grid-cols-12 lg:gap-6">
          <div
            className={cn(
              "lg:col-span-8",
              view === "bento"
                ? "grid grid-cols-1 gap-4 md:grid-cols-2"
                : "edu-spine flex flex-col gap-5",
            )}
          >
            {education.map((entry) => {
              const meta = metaFor(entry.qualification);
              const lead = entry.qualification === "MBA, Business Analytics";
              const visible = filter === "all" || meta.category === filter;

              return (
                <CredentialCard
                  key={entry.qualification}
                  qualification={entry.qualification}
                  institution={entry.institution}
                  dateRange={entry.dateRange}
                  note={entry.note}
                  meta={meta}
                  lead={lead}
                  hidden={!visible}
                  className={cn(view === "bento" && lead && "md:col-span-2")}
                  onCopy={showToast}
                />
              );
            })}
          </div>

          <aside
            aria-labelledby="about-languages-heading"
            className="lg:col-span-4 lg:self-start"
          >
            <div className="flex h-full flex-col rounded-xl border border-border bg-card p-5 md:p-6">
              <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
                <h3
                  id="about-languages-heading"
                  className="flex items-center gap-2 font-mono text-[0.6875rem] leading-none font-medium tracking-[0.16em] text-muted-foreground uppercase"
                >
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-success"
                  />
                  Languages
                </h3>
                <Languages
                  aria-hidden="true"
                  className="size-4 text-muted-foreground"
                />
              </div>

              <ul className="mt-1 divide-y divide-border">
                {languageItems.map((language) => {
                  const open = openLanguage === language.name;
                  const panelId = `about-language-${language.name
                    .toLowerCase()
                    .replace(/\s+/g, "-")}`;
                  const accent =
                    language.name === "Tamil"
                      ? "bg-link"
                      : "bg-[var(--record-3)]";

                  return (
                    <li key={language.name}>
                      <button
                        type="button"
                        aria-expanded={open}
                        aria-controls={panelId}
                        onClick={() =>
                          setOpenLanguage(open ? null : language.name)
                        }
                        className={cn(
                          "group -mx-2 flex min-h-14 w-full items-center justify-between gap-3 rounded-lg px-2 py-4 text-left transition-colors duration-150 ease-out",
                          open ? "bg-muted/40" : "hover:bg-muted/40",
                          focusRing,
                        )}
                      >
                        <span className="flex items-center gap-2 text-[0.9375rem] leading-snug font-medium text-foreground">
                          <span
                            aria-hidden="true"
                            className={cn(
                              "size-1.5 rounded-full transition-opacity",
                              accent,
                              open
                                ? "opacity-100"
                                : "opacity-0 group-hover:opacity-100",
                            )}
                          />
                          {language.name}
                        </span>
                        <span className="flex items-center gap-2">
                          <span
                            className={cn(
                              "rounded-lg border px-2.5 py-1 font-mono text-[0.625rem] leading-none text-foreground",
                              language.name === "Tamil"
                                ? "border-link/25 bg-link/10"
                                : "border-[color-mix(in_oklab,var(--record-3)_30%,var(--border))] bg-[color-mix(in_oklab,var(--record-3)_12%,var(--card))]",
                            )}
                          >
                            {language.detail}
                          </span>
                          <ChevronDown
                            aria-hidden="true"
                            className={cn(
                              "size-3.5 text-muted-foreground transition-transform duration-200 ease-out motion-reduce:transition-none",
                              open && "rotate-180",
                            )}
                          />
                        </span>
                      </button>

                      <Disclosure id={panelId} open={open}>
                        <p className="pb-4 pl-3.5 text-[0.75rem] leading-relaxed text-pretty text-muted-foreground">
                          {languageNotes[language.name] ?? fallbackLanguageNote}
                        </p>
                      </Disclosure>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-auto flex flex-col items-start gap-1 border-t border-border pt-3 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
                <p className="flex items-center gap-1.5 font-mono text-[0.625rem] leading-none tracking-[0.08em] text-muted-foreground uppercase">
                  <BadgeCheck
                    aria-hidden="true"
                    className="size-3.5 text-success"
                  />
                  Profile-stated proficiency
                </p>
                <span className="font-mono text-[0.625rem] leading-none text-muted-foreground">
                  Click to inspect
                </span>
              </div>
            </div>
          </aside>
        </div>

        <footer className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <p className="font-mono text-[0.6875rem] leading-relaxed text-muted-foreground">
            Levels as stated in the profile. No proficiency score is invented.
          </p>
          <span
            role="status"
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg bg-primary px-2.5 py-1 font-mono text-[0.6875rem] leading-none text-primary-foreground transition-opacity duration-200",
              toast ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          >
            {toast?.startsWith("Copied") ? (
              <Check aria-hidden="true" className="size-3.5" />
            ) : (
              <Copy aria-hidden="true" className="size-3.5" />
            )}
            {toast}
          </span>
        </footer>
      </AnimatedContent>
    </section>
  );
}
