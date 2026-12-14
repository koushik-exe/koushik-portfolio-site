import { Award, BookOpen, GraduationCap } from "lucide-react";

import { SectionOpener } from "@/components/home/section-opener";
import { cn } from "@/lib/utils";
import { education } from "@/lib/profile";

const icons = [GraduationCap, BookOpen, Award] as const;

/**
 * Education and the one diploma, as a three-column ledger. The MBA keeps the
 * CGPA as a plain figure with no scale; the BBA keeps its real percentage;
 * the HDCA keeps its three tools. No card claims a rank.
 */
export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-24 py-10 sm:py-14"
    >
      <div className="mx-auto w-full max-w-content px-5 sm:px-8 lg:px-12">
        <SectionOpener
          id="education-heading"
          index="02"
          label="Education"
          title="Education"
          intro="Two degrees and one diploma, from 2020 to 2025."
        />

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {education.map((entry, index) => {
            const Icon = icons[index] ?? GraduationCap;
            const isMba = entry.qualification.startsWith("MBA");
            const isDiploma = entry.qualification.startsWith(
              "Honor Diploma",
            );
            const isScore =
              entry.note.startsWith("CGPA") || entry.note.endsWith("%");

            return (
              <article
                key={entry.qualification}
                className="rounded-xl border border-border bg-card/85 p-5 shadow-sm backdrop-blur-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[0.625rem] tracking-[0.12em] text-muted-foreground uppercase">
                      {isDiploma ? "Diploma" : `Degree 0${index + 1}`}
                    </p>
                    <p className="mt-1 font-mono text-xs text-muted-foreground tabular-nums">
                      {entry.dateRange}
                    </p>
                  </div>
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-border bg-muted text-link">
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                </div>

                <h3 className="mt-4 font-heading text-lg leading-snug font-semibold tracking-[-0.01em] text-foreground">
                  {entry.qualification}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {entry.institution}
                </p>

                <p
                  className={cn(
                    "mt-3 text-foreground",
                    isScore
                      ? "font-heading text-2xl font-semibold tabular-nums"
                      : "text-xs leading-relaxed text-muted-foreground",
                  )}
                >
                  {entry.note}
                </p>

                {isMba ? (
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Business Analytics (primary), Marketing (secondary)
                  </p>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
