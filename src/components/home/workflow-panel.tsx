import { BentoCard, CardLabel } from "@/components/home/bento-card";
import { workflowSteps } from "@/lib/toolkit";

/**
 * The four verbs from the section intro, drawn as a ruled vertical rail. The
 * tool lists restate the published inventory; they do not add a new claim.
 */
export function WorkflowPanel() {
  return (
    <BentoCard className="gap-5">
      <CardLabel as="h3" index="04 steps">
        Workflow
      </CardLabel>

      <ol
        aria-label="Data workflow"
        className="relative flex flex-1 flex-col"
      >
        {workflowSteps.map((step, index) => {
          const Icon = step.icon;

          return (
            <li
              key={step.title}
              className="relative grid flex-1 grid-cols-[2.5rem_1fr] items-start gap-3 pb-4 last:pb-0"
            >
              {index < workflowSteps.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="absolute top-10 bottom-0 left-5 w-px bg-border"
                />
              ) : null}

              <span
                aria-hidden="true"
                className="relative z-10 flex size-10 items-center justify-center rounded-full border bg-card"
                style={{
                  color: step.accent,
                  borderColor: `color-mix(in oklab, ${step.accent} 38%, var(--border))`,
                }}
              >
                <Icon className="size-4" strokeWidth={1.5} />
              </span>

              <div className="min-w-0 pt-0.5">
                <div className="flex items-baseline justify-between gap-3">
                  <h4 className="text-sm font-medium text-foreground">
                    {step.title}
                  </h4>
                  <span className="font-mono text-[0.625rem] leading-none text-muted-foreground tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[0.625rem] leading-snug text-muted-foreground">
                  {step.tools}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </BentoCard>
  );
}
