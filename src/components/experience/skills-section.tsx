import { SectionOpener } from "@/components/home/section-opener";
import { skillGroups } from "@/lib/skills";

/**
 * The full published skill inventory, as a ruled seven-row ledger. Every row
 * comes from `skillGroups`, so this page cannot drift from About or Home.
 * Details stay attached to their item rather than being flattened into a
 * comma-separated wall.
 */
export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-24 py-10 sm:py-14"
    >
      <div className="mx-auto w-full max-w-content px-5 sm:px-8 lg:px-12">
        <SectionOpener
          id="skills-heading"
          index="03"
          label="Toolkit"
          title="Skills"
          intro="Seven groups, from querying and spreadsheets to automation, tools and languages."
        />

        <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-card/85 shadow-sm backdrop-blur-sm">
          <div
            aria-hidden="true"
            className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-border bg-muted/50 px-4 py-3 sm:grid-cols-[4rem_12rem_1fr] sm:px-6"
          >
            <span className="font-mono text-[0.625rem] tracking-[0.14em] text-muted-foreground uppercase">
              No.
            </span>
            <span className="hidden font-mono text-[0.625rem] tracking-[0.14em] text-muted-foreground uppercase sm:block">
              Group
            </span>
            <span className="font-mono text-[0.625rem] tracking-[0.14em] text-muted-foreground uppercase">
              Includes
            </span>
          </div>

          <dl>
            {skillGroups.map((group, index) => (
              <div
                key={group.label}
                className="grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-3 border-b border-border px-4 py-5 last:border-b-0 sm:grid-cols-[4rem_12rem_1fr] sm:items-start sm:px-6"
              >
                <span
                  aria-hidden="true"
                  className="font-mono text-[0.6875rem] leading-7 text-link tabular-nums"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <dt className="text-sm leading-7 font-semibold text-foreground">
                  {group.label}
                </dt>

                <dd className="col-span-2 flex flex-wrap gap-2 sm:col-span-1">
                  {group.items.map((item) => (
                    <span
                      key={item.name}
                      className="inline-flex min-h-7 flex-wrap items-baseline gap-x-1.5 gap-y-0.5 rounded-md border border-border bg-muted/40 px-2.5 py-1 text-xs text-foreground"
                    >
                      {item.name}
                      {item.detail ? (
                        <span className="text-[0.6875rem] text-muted-foreground">
                          {item.detail}
                        </span>
                      ) : null}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
