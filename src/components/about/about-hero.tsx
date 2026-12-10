import { ArrowRight, ArrowUpRight, CodeXml } from "lucide-react";
import Link from "next/link";

import { aboutHero, aboutLinks } from "@/lib/about";
import { cn } from "cn";

/**
 * About cover, rebuilt from the owner-supplied GitHub-card direction.
 *
 * The working-paper surface, the signal-blue marker pass and the 12-column
 * spine give the page its voice; the card on the right carries the practical
 * toolkit and a real link to the published GitHub profile. The cover answers
 * how the work is done, then hands off to the four numbered parts and their
 * index at the foot of the section.
 *
 * The cadence strip is an illustration, not activity data: it is labelled
 * "Illustrative" and the visible caption says "Sample pattern · not GitHub
 * activity". Nothing here is measured, and no count is claimed. Every other
 * fact traces to PROFILE.md.
 */
const heatCells = [
  0, 1, 0, 3, 2, 1, 0, 3, 3, 2, 0, 1, 3, 2, 2, 3, 1, 3, 2, 0, 3, 2, 1, 3, 0, 2,
  3, 1, 0, 1, 3, 2, 1, 0, 3, 3, 2, 1, 2, 0, 3, 2,
] as const;

const heatLevels = [
  "bg-[var(--heat-0)]",
  "bg-[color-mix(in_oklab,var(--link)_16%,var(--card))]",
  "bg-[color-mix(in_oklab,var(--link)_38%,var(--card))]",
  "bg-link",
] as const;

const skillGroups = [
  {
    index: "01",
    label: "Data & querying",
    accent: false,
    items: ["SQL", "PostgreSQL", "Advanced Excel", "Google Sheets"],
  },
  {
    index: "02",
    label: "Automation & AI",
    accent: false,
    items: ["Python (FileFlow)", "n8n workflows", "Ollama"],
  },
  {
    index: "03",
    label: "AI data quality",
    accent: true,
    items: ["Egocentric image, video & NLP annotation"],
  },
] as const;

const stats = [
  { label: "Current role", value: "ObjectWays" },
  { label: "Degree", value: "MBA Business Analytics" },
  { label: "Location", value: "Karur · Open to relocate" },
] as const;

const parts = [
  { index: "01", label: "Experience", href: "#about-experience-heading" },
  { index: "02", label: "Skills", href: "#about-skills-heading" },
  { index: "03", label: "Education", href: "#about-education-heading" },
  { index: "04", label: "Selected work", href: "#about-projects-heading" },
] as const;

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export function AboutHero() {
  const accentIndex = aboutHero.statement.indexOf(aboutHero.statementAccent);
  const statementLead =
    accentIndex < 0
      ? aboutHero.statement
      : aboutHero.statement.slice(0, accentIndex);
  const statementAccent =
    accentIndex < 0
      ? ""
      : aboutHero.statement.slice(
          accentIndex,
          accentIndex + aboutHero.statementAccent.length,
        );
  const statementTrail =
    accentIndex < 0
      ? ""
      : aboutHero.statement.slice(
          accentIndex + aboutHero.statementAccent.length,
        );

  return (
    <section
      aria-labelledby="about-heading"
      className="about-wash relative isolate flex flex-col overflow-hidden border-b border-border"
    >
      <span
        aria-hidden="true"
        className="about-grid pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto w-full max-w-content px-5 pt-14 pb-16 sm:px-8 lg:px-12 lg:pt-16">
        <header className="flex flex-wrap items-center justify-between gap-y-2 border-b border-border pb-4 font-mono text-[0.6875rem] leading-none font-medium tracking-[0.16em] uppercase">
          <div className="flex items-center gap-2 whitespace-nowrap">
            <span className="text-foreground">{aboutHero.eyebrow}</span>
            <span
              aria-hidden="true"
              className="font-normal text-muted-foreground"
            >
              /
            </span>
            <span className="text-muted-foreground">Koushik C</span>
          </div>
          <div className="whitespace-nowrap text-muted-foreground">
            Open to relocate
          </div>
        </header>

        <div className="grid grid-cols-1 items-start gap-y-12 pt-12 lg:grid-cols-12 lg:gap-x-12 lg:pt-16">
          <div className="lg:col-span-6">
            <div className="mb-6 inline-flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex size-8 items-center justify-center rounded bg-link font-mono text-[12px] font-medium tracking-[0.08em] text-primary-foreground shadow-sm"
              >
                KC
              </span>
              <span className="font-mono text-[0.6875rem] leading-none tracking-[0.16em] text-muted-foreground uppercase">
                Junior Analyst · ObjectWays
              </span>
            </div>

            <h1
              id="about-heading"
              className="max-w-[16ch] font-heading text-[36px] leading-[1.1] font-semibold tracking-[-0.025em] text-balance text-primary md:text-[44px] lg:text-[52px]"
            >
              {statementLead}
              {statementAccent ? (
                <span className="cobalt-marker">{statementAccent}</span>
              ) : null}
              {statementTrail}
            </h1>

            <p className="mt-6 max-w-[52ch] border-l-2 border-[var(--link)] pl-4 text-[17px] leading-[1.72] text-muted-foreground">
              {aboutHero.lead}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-border pt-6 sm:grid-cols-3 sm:gap-6">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={cn(
                    index < stats.length - 1 &&
                      "sm:border-r sm:border-border sm:pr-4",
                  )}
                >
                  <div className="mb-1 font-mono text-[0.6875rem] leading-none tracking-[0.16em] text-muted-foreground uppercase">
                    {stat.label}
                  </div>
                  <div className="text-[15px] font-semibold text-foreground">
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href="#about-projects-heading"
                className={cn(
                  "inline-flex min-h-11 items-center gap-2 rounded-lg bg-link px-5 py-2.5 font-mono text-[0.6875rem] leading-none font-medium tracking-[0.16em] text-primary-foreground uppercase transition-[background-color,transform,box-shadow] duration-150 ease-out hover:-translate-y-0.5 hover:bg-[var(--link-hover)] hover:shadow-lg active:translate-y-px motion-reduce:transition-none motion-reduce:hover:translate-y-0",
                  focusRing,
                )}
              >
                View selected work
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
            </div>
          </div>

          <div className="w-full lg:col-span-6">
            <div className="about-bento-card overflow-hidden shadow-[0_18px_40px_-24px_rgb(0_0_0/0.28)] transition-shadow duration-200 ease-out hover:shadow-[0_24px_50px_-26px_rgb(0_0_0/0.34)]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/60 px-6 py-3">
                <div className="flex items-center gap-2.5">
                  <CodeXml
                    aria-hidden="true"
                    className="size-[18px] text-link"
                  />
                  <h2 className="font-mono text-[0.6875rem] leading-none font-medium tracking-[0.16em] text-foreground uppercase">
                    GitHub &amp; technical skills
                  </h2>
                </div>
                <a
                  href={aboutLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Koushik C on GitHub (opens in a new tab)"
                  className={cn(
                    "inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-muted/80 px-3 font-mono text-[0.6875rem] leading-none tracking-[0.16em] text-muted-foreground uppercase transition-colors duration-150 ease-out hover:border-link hover:text-link",
                    focusRing,
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full bg-link ring-2 ring-link/20"
                  />
                  <span>Public profile</span>
                  <ArrowUpRight aria-hidden="true" className="size-3" />
                </a>
              </div>

              <div className="border-b border-border px-6 py-5">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span className="font-mono text-[0.6875rem] leading-none tracking-[0.16em] text-muted-foreground uppercase">
                    Commit &amp; QA cadence
                  </span>
                  <span className="font-mono text-[0.625rem] leading-none tracking-[0.12em] text-muted-foreground uppercase">
                    Illustrative
                  </span>
                </div>

                <div
                  role="img"
                  aria-label="Decorative commit and QA cadence grid: an illustrative sample pattern, not GitHub activity data."
                  className="grid w-full gap-1.5"
                  style={{
                    gridTemplateColumns: "repeat(14, minmax(0, 1fr))",
                  }}
                >
                  {heatCells.map((level, index) => (
                    <span
                      key={index}
                      aria-hidden="true"
                      className={cn(
                        "h-2.5 w-full rounded-[2px] transition-transform duration-150 ease-out hover:scale-110 hover:ring-1 hover:ring-link/40 motion-reduce:transition-none motion-reduce:hover:scale-100",
                        heatLevels[level],
                      )}
                    />
                  ))}
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[0.625rem] leading-none tracking-[0.1em] text-muted-foreground uppercase">
                    Sample pattern · not GitHub activity
                  </span>
                  <span className="flex items-center gap-1.5 font-mono text-[0.625rem] leading-none tracking-[0.12em] text-muted-foreground uppercase">
                    Less
                    <span
                      aria-hidden="true"
                      className="flex items-center gap-1"
                    >
                      {heatLevels.map((level) => (
                        <span
                          key={level}
                          className={cn("size-2 rounded-[2px]", level)}
                        />
                      ))}
                    </span>
                    More
                  </span>
                </div>
              </div>

              <div className="space-y-5 px-6 py-5">
                {skillGroups.map((group, index) => (
                  <div
                    key={group.label}
                    className={cn(
                      index > 0 && "border-t border-border pt-4",
                      group.accent && "border-l-2 border-l-[var(--link)] pl-3",
                    )}
                  >
                    <div className="mb-2.5 flex items-center justify-between gap-3">
                      <span className="font-mono text-[0.6875rem] leading-none tracking-[0.16em] text-muted-foreground uppercase">
                        {group.label}
                      </span>
                      <span className="font-mono text-[0.6875rem] leading-none text-muted-foreground">
                        {group.index}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className={cn(
                            "inline-flex items-center rounded-full border px-3 py-1 font-mono text-[12px] leading-5 text-foreground",
                            group.accent
                              ? "border-[color-mix(in_oklab,var(--link)_34%,var(--border))] bg-[color-mix(in_oklab,var(--link)_10%,var(--card))]"
                              : "border-border bg-muted",
                          )}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-content px-5 pb-10 sm:px-8 lg:px-12">
        <nav
          aria-label="Sections on this page"
          className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5 font-mono text-[0.6875rem] leading-none tracking-[0.16em] uppercase"
        >
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-2">
            {parts.map((part) => (
              <li key={part.index}>
                <Link
                  href={part.href}
                  className={cn(
                    "-mb-px inline-flex min-h-11 items-center gap-1.5 border-b-2 border-transparent pb-1 text-muted-foreground transition-[color,border-color,transform] duration-150 ease-out hover:translate-x-0.5 hover:border-[var(--link)] hover:text-foreground motion-reduce:transition-none motion-reduce:hover:translate-x-0",
                    focusRing,
                  )}
                >
                  <span className="text-link">{part.index}</span>
                  {part.label}
                </Link>
              </li>
            ))}
          </ul>
          <span className="text-muted-foreground">
            Karur, IN · MBA Business Analytics
          </span>
        </nav>
      </div>
    </section>
  );
}
