import type { LucideIcon } from "lucide-react";

import { BentoCard, CardLabel } from "@/components/home/bento-card";
import { homeSoftSkills, homeTools, toolkitGroups } from "@/lib/home";
import {
  fallbackGroupIcon,
  fallbackItemIcon,
  fallbackSoftSkillIcon,
  fallbackToolIcon,
  groupIcons,
  itemIcons,
  softSkillIcons,
  toolIcons,
} from "@/lib/toolkit";

type GroupHeadingProps = {
  id: string;
  label: string;
  icon: LucideIcon;
  count: number;
};

function GroupHeading({ id, label, icon: Icon, count }: GroupHeadingProps) {
  return (
    <div className="flex items-center justify-between gap-2 border-t border-border pt-3">
      <div className="flex min-w-0 items-center gap-2">
        <span className="flex size-7 shrink-0 items-center justify-center rounded-md border border-border bg-muted text-link">
          <Icon aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
        </span>
        <h4
          id={id}
          className="text-[0.8125rem] leading-snug font-medium text-foreground"
        >
          {label}
        </h4>
      </div>
      <span className="font-mono text-[0.625rem] leading-none text-muted-foreground tabular-nums">
        {String(count).padStart(2, "0")}
      </span>
    </div>
  );
}

/**
 * The rest of the published inventory as three icon-led groups, then Tools and
 * Working style as compact labelled chips. Every value comes from
 * `PROFILE.md`; the icons only help scanning.
 */
export function InventoryPanel() {
  return (
    <BentoCard className="gap-5">
      <CardLabel as="h3" index="05 groups">
        Full inventory
      </CardLabel>

      <div className="grid grid-cols-2 gap-x-4 gap-y-5 sm:gap-x-6 sm:gap-y-6 lg:grid-cols-3">
        {toolkitGroups.map((group) => {
          const GroupIcon = groupIcons[group.label] ?? fallbackGroupIcon;
          const headingId = `toolkit-group-${group.label
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")}`;

          return (
            <section key={group.label} aria-labelledby={headingId}>
              <GroupHeading
                id={headingId}
                label={group.label}
                icon={GroupIcon}
                count={group.items.length}
              />

              <ul className="mt-2 divide-y divide-border">
                {group.items.map((item) => {
                  const ItemIcon = itemIcons[item.name] ?? fallbackItemIcon;

                  return (
                    <li
                      key={item.name}
                      className="flex items-start gap-2 py-1.5 sm:py-2"
                    >
                      <ItemIcon
                        aria-hidden="true"
                        className="mt-0.5 size-3.5 shrink-0 text-muted-foreground"
                        strokeWidth={1.5}
                      />
                      <div className="min-w-0">
                        <p className="text-[0.8125rem] leading-snug text-foreground">
                          {item.name}
                        </p>
                        {item.detail ? (
                          <p className="mt-0.5 font-mono text-[0.625rem] leading-snug text-muted-foreground">
                            {item.detail}
                          </p>
                        ) : null}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-4 border-t border-border pt-5 sm:gap-5">
        <section aria-labelledby="toolkit-tools-heading">
          <GroupHeading
            id="toolkit-tools-heading"
            label="Tools"
            icon={toolIcons["MS Word"] ?? fallbackToolIcon}
            count={homeTools.length}
          />

          <ul className="mt-3 flex flex-wrap gap-1.5">
            {homeTools.map((item) => {
              const ToolIcon = toolIcons[item.name] ?? fallbackToolIcon;

              return (
                <li key={item.name}>
                  <span className="inline-flex min-h-7 items-center gap-1.5 rounded-md border border-border px-2.5 font-mono text-[0.625rem] leading-none text-foreground">
                    <ToolIcon
                      aria-hidden="true"
                      className="size-3.5 text-link"
                      strokeWidth={1.5}
                    />
                    {item.name}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="toolkit-working-style-heading">
          <GroupHeading
            id="toolkit-working-style-heading"
            label="Working style"
            icon={fallbackSoftSkillIcon}
            count={homeSoftSkills.length}
          />

          <ul className="mt-3 flex flex-wrap gap-1.5">
            {homeSoftSkills.map((item) => {
              const SkillIcon = softSkillIcons[item.name] ?? fallbackSoftSkillIcon;

              return (
                <li key={item.name}>
                  <span className="inline-flex min-h-7 items-center gap-1.5 rounded-md border border-border px-2.5 font-mono text-[0.625rem] leading-none text-foreground">
                    <SkillIcon
                      aria-hidden="true"
                      className="size-3.5 text-link"
                      strokeWidth={1.5}
                    />
                    {item.name}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </BentoCard>
  );
}
