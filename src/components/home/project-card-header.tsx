type ProjectCardHeaderProps = {
  index: string;
  tools: readonly string[];
  status: string;
};

/**
 * The meta band that opens a project card: the two-digit index on the left,
 * the published tools and status on the right, and a hairline underneath.
 *
 * Both lines are always reserved, so the two cards keep their titles, figure
 * captions and footer rules on the same baseline at every width.
 */
export function ProjectCardHeader({
  index,
  tools,
  status,
}: ProjectCardHeaderProps) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-border pb-3 font-mono text-[0.6875rem] leading-none tracking-[0.12em] uppercase">
      <span className="shrink-0 text-link tabular-nums">{index}</span>
      <span className="flex min-w-0 flex-col items-end gap-1 text-right text-muted-foreground">
        <span>{tools.join(" · ")}</span>
        <span>{status.toLowerCase()}</span>
      </span>
    </div>
  );
}
