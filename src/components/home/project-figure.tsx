import { cn } from "cn";
import type { ReactNode } from "react";

type ProjectFigureProps = {
  index: string;
  label: string;
  count: string;
  className?: string;
  children: ReactNode;
};

/**
 * The technical plate inside a project card: a ruled caption with the figure
 * number, the system name and the stage count, then the diagram itself.
 *
 * The plate is structure only: no fill, shadow, ring or gradient beyond the
 * card surface (DESIGN 25.1, 25.2, 25.7).
 */
export function ProjectFigure({
  index,
  label,
  count,
  className,
  children,
}: ProjectFigureProps) {
  return (
    <figure className={cn("border-t border-border pt-4", className)}>
      <figcaption className="flex items-baseline justify-between gap-3 font-mono text-[0.6875rem] leading-none tracking-[0.12em] uppercase">
        <span className="flex min-w-0 items-baseline gap-2">
          <span className="shrink-0 text-link tabular-nums">{index}</span>
          <span aria-hidden="true" className="text-border">
            /
          </span>
          <span className="min-w-0 text-muted-foreground">{label}</span>
        </span>
        <span className="shrink-0 text-muted-foreground tabular-nums">
          {count}
        </span>
      </figcaption>
      {children}
    </figure>
  );
}
