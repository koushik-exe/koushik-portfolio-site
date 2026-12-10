import {
  ChartNoAxesCombined,
  Database,
  FileText,
  GraduationCap,
  Languages,
  Table2,
  Terminal,
  type LucideIcon,
} from "lucide-react";

import { AboutSectionHeader } from "@/components/about/section-header";
import { education } from "@/lib/profile";
import { skillGroups } from "@/lib/skills";

const languages =
  skillGroups.find((group) => group.label === "Languages")?.items ?? [];

/**
 * The academic record is a bento of one spine card (MBA) over two half cards
 * (BBA, HDCA) with the language register beside it. Results are read-outs,
 * printed exactly as PROFILE.md states them: no scale, no percentage bar and
 * no derived score is drawn, because the profile does not publish one.
 */
type Presentation = {
  icon: LucideIcon;
  stage: string;
  /** Accent classes for the icon plate. */
  plate: string;
  /** Accent applied to the card's leading edge. */
  edge?: string;
  /** Accent used on the result read-out. */
  result?: string;
};

const presentation: Record<string, Presentation> = {
  "MBA, Business Analytics": {
    icon: ChartNoAxesCombined,
    stage: "Postgraduate",
    plate: "border-link/25 bg-link/10 text-link",
    edge: "border-l-[3px] border-l-link",
    result: "border-link/30 bg-link/10 text-link",
  },
  BBA: {
    icon: GraduationCap,
    stage: "Undergraduate",
    plate: "border-border bg-muted/50 text-muted-foreground",
  },
  "Honor Diploma in Computer Application (HDCA)": {
    icon: Terminal,
    stage: "Diploma",
    plate: "border-success/30 bg-success/10 text-success",
    result: "border-success/30 bg-success/10 text-success",
  },
};

function fallbackFor(qualification: string): Presentation {
  return (
    presentation[qualification] ?? {
      icon: GraduationCap,
      stage: "Qualification",
      plate: "border-border bg-muted/50 text-muted-foreground",
    }
  );
}

const hdcaTools: readonly { label: string; icon: LucideIcon }[] = [
  { label: "Advanced Excel", icon: Table2 },
  { label: "SQL", icon: Database },
  { label: "MS Office", icon: FileText },
];

/**
 * Background: the academic record and the language levels, folded into one
 * bento sheet. It replaces the old Capabilities bento, which repeated the two
 * roles already covered by Experience and gave education, location and
 * languages five separate cards.
 */
export function AboutBackground() {
  return (
    <section
      aria-labelledby="about-education-heading"
      className="border-t border-border py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-content px-5 sm:px-8 lg:px-12">
        <AboutSectionHeader
          id="about-education-heading"
          index="03"
          label="Education"
          title="Education and languages"
          intro="The academic record behind the analyst work, and the language levels exactly as the profile states them."
        />

        <div className="mt-10 grid gap-4 lg:mt-12 lg:grid-cols-12 lg:gap-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {education.map((entry, index) => {
              const meta = fallbackFor(entry.qualification);
              const Icon = meta.icon;

              return (
                <article
                  key={entry.qualification}
                  className={[
                    "flex h-full flex-col rounded-[0.75rem] border border-border bg-card/80 p-5 transition-colors duration-200 hover:border-foreground/20 md:p-6",
                    meta.edge ?? "",
                    index === 0 ? "sm:col-span-2" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      aria-hidden="true"
                      className={`flex size-8 shrink-0 items-center justify-center rounded-md border ${meta.plate}`}
                    >
                      <Icon className="size-[1.125rem]" />
                    </span>
                    <p className="font-mono text-[0.6875rem] leading-none tracking-[0.08em] text-muted-foreground tabular-nums">
                      {entry.dateRange}
                    </p>
                  </div>

                  <div
                    className={`mt-4 flex flex-col gap-3 ${
                      index === 0
                        ? "sm:flex-row sm:items-start sm:justify-between"
                        : ""
                    }`}
                  >
                    <div className="min-w-0">
                      <h3 className="font-heading text-lg leading-tight font-semibold tracking-[-0.01em] text-foreground">
                        {entry.qualification}
                      </h3>
                      <p className="mt-1 text-[0.8125rem] leading-snug text-muted-foreground">
                        {entry.institution}
                      </p>
                    </div>

                    {entry.qualification.startsWith("Honor Diploma") ? null : (
                      <p
                        className={`inline-flex w-fit shrink-0 items-center rounded-md border px-2.5 py-1 font-mono text-[0.6875rem] leading-none tabular-nums ${
                          meta.result ??
                          "border-border bg-muted/40 text-foreground"
                        }`}
                      >
                        {entry.note}
                      </p>
                    )}
                  </div>

                  {entry.qualification.startsWith("Honor Diploma") ? (
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {hdcaTools.map((tool) => {
                        const ToolIcon = tool.icon;
                        return (
                          <li
                            key={tool.label}
                            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/40 px-2 py-1 font-mono text-[0.6875rem] leading-none text-muted-foreground"
                          >
                            <ToolIcon
                              aria-hidden="true"
                              className="size-3 text-success"
                            />
                            {tool.label}
                          </li>
                        );
                      })}
                    </ul>
                  ) : null}

                  <p className="mt-auto border-t border-border pt-3 font-mono text-[0.625rem] leading-none tracking-[0.14em] text-muted-foreground uppercase">
                    {meta.stage}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="lg:col-span-4 lg:self-start">
            <div className="rounded-[0.75rem] border border-border bg-card/80 p-5 md:p-6">
              <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
                <h3 className="flex items-center gap-2 font-mono text-[0.6875rem] leading-none tracking-[0.16em] text-muted-foreground uppercase">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-success"
                  />
                  Languages
                </h3>
                <Languages
                  aria-hidden="true"
                  className="size-4 text-success"
                />
              </div>

              <dl>
                {languages.map((language) => (
                  <div
                    key={language.name}
                    className="flex items-baseline justify-between gap-4 border-b border-border py-4 last:border-b-0"
                  >
                    <dt className="font-heading text-lg leading-tight font-semibold tracking-[-0.01em] text-foreground">
                      {language.name}
                    </dt>
                    <dd className="font-mono text-[0.6875rem] leading-none tracking-[0.1em] text-muted-foreground uppercase">
                      {language.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        <p className="mt-8 border-t border-border pt-4 font-mono text-[0.6875rem] leading-relaxed text-muted-foreground">
          Levels as stated in the profile. No proficiency score is invented.
        </p>
      </div>
    </section>
  );
}
