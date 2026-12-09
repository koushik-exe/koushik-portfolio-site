import { GraduationCap, Languages, type LucideIcon } from "lucide-react";

import { AboutSectionHeader } from "@/components/about/section-header";
import { education } from "@/lib/profile";
import { skillGroups } from "@/lib/skills";

const languages =
  skillGroups.find((group) => group.label === "Languages")?.items ?? [];

/**
 * Education results are stated exactly as PROFILE.md gives them. The BBA value
 * is a score, not a completion bar, so it is labelled rather than drawn.
 */
function formatResult(note: string) {
  if (note.startsWith("CGPA")) return `${note} / 10`;
  if (note.endsWith("%")) return `Score ${note}`;
  return note;
}

/**
 * Background: the academic record and the language levels, folded into one
 * ruled sheet. It replaces the old Capabilities bento, which repeated the two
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

        <div className="mt-10 overflow-hidden rounded-[1.125rem] border border-border bg-card/80 lg:mt-12 lg:grid lg:grid-cols-[1.65fr_1fr]">
          <div className="border-b border-border lg:border-r lg:border-b-0">
            <PaneBar
              icon={GraduationCap}
              label="Education"
              count={`${String(education.length).padStart(2, "0")} entries`}
            />
            <ul>
              {education.map((entry) => (
                <li
                  key={entry.qualification}
                  className="grid gap-2 border-b border-border px-5 py-5 last:border-b-0 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-5 md:px-6"
                >
                  <p className="font-mono text-[0.6875rem] leading-snug tracking-[0.06em] text-muted-foreground tabular-nums">
                    {entry.dateRange}
                  </p>
                  <div className="min-w-0">
                    <h3 className="font-heading text-lg leading-tight font-semibold tracking-[-0.01em] text-foreground">
                      {entry.qualification}
                    </h3>
                    <p className="mt-1 text-[0.8125rem] leading-snug text-muted-foreground">
                      {entry.institution}
                    </p>
                    <p
                      className={
                        entry.note.startsWith("CGPA") ||
                        entry.note.endsWith("%")
                          ? "mt-2 font-mono text-[0.6875rem] leading-snug text-foreground"
                          : "mt-2 font-mono text-[0.6875rem] leading-snug text-muted-foreground"
                      }
                    >
                      {formatResult(entry.note)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <PaneBar
              icon={Languages}
              label="Languages"
              count={String(languages.length).padStart(2, "0")}
            />
            <ul>
              {languages.map((language) => (
                <li
                  key={language.name}
                  className="border-b border-border px-5 py-5 md:px-6"
                >
                  <p className="font-heading text-lg leading-tight font-semibold tracking-[-0.01em] text-foreground">
                    {language.name}
                  </p>
                  <p className="mt-1.5 font-mono text-[0.6875rem] leading-none tracking-[0.1em] text-muted-foreground uppercase">
                    {language.detail}
                  </p>
                </li>
              ))}
            </ul>
            <p className="px-5 py-5 font-mono text-[0.6875rem] leading-relaxed text-muted-foreground md:px-6">
              Levels as stated in the profile. No proficiency score is invented.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function PaneBar({
  icon: Icon,
  label,
  count,
}: {
  icon: LucideIcon;
  label: string;
  count: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border bg-muted/30 px-5 py-3 md:px-6">
      <p className="flex items-center gap-2 font-mono text-[0.6875rem] leading-none tracking-[0.16em] text-muted-foreground uppercase">
        <Icon aria-hidden="true" className="size-3.5 text-link" />
        {label}
      </p>
      <p className="font-mono text-[0.6875rem] leading-none text-muted-foreground tabular-nums">
        {count}
      </p>
    </div>
  );
}
