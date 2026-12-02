type PipelineProps = {
  stages: readonly string[];
  descriptions?: readonly string[];
  orientation?: "horizontal" | "vertical";
};

/**
 * A real process diagram built from an ordered list, so the stage names are
 * the text equivalent. No SVG fills, gradients or animation.
 */
export function Pipeline({
  stages,
  descriptions,
  orientation = "horizontal",
}: PipelineProps) {
  if (orientation === "vertical") {
    return (
      <ol className="mt-3">
        {stages.map((stage, index) => (
          <li
            key={stage}
            className="relative grid grid-cols-[1.75rem_1fr] gap-3 pb-3 last:pb-0"
          >
            {index < stages.length - 1 ? (
              <span
                aria-hidden="true"
                className="absolute top-7 bottom-0 left-[0.875rem] w-px bg-border"
              />
            ) : null}
            <span className="relative z-10 flex size-7 items-center justify-center rounded-full border border-border bg-card font-mono text-[0.6875rem] text-muted-foreground tabular-nums">
              {index + 1}
            </span>
            <span className="pt-1 text-[0.8125rem] leading-snug text-foreground">
              {stage}
              {descriptions?.[index] ? (
                <span className="mt-0.5 block text-[0.6875rem] leading-snug text-muted-foreground">
                  {descriptions[index]}
                </span>
              ) : null}
            </span>
          </li>
        ))}
      </ol>
    );
  }

  return (
    <ol className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 lg:grid-cols-4">
      {stages.map((stage, index) => (
        <li key={stage} className="border-t border-border pt-2">
          <span className="font-mono text-[0.6875rem] text-link tabular-nums">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="mt-1 block text-[0.75rem] leading-snug text-foreground">
            {stage}
          </span>
          {descriptions?.[index] ? (
            <span className="mt-1 block text-[0.6875rem] leading-snug text-muted-foreground">
              {descriptions[index]}
            </span>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
