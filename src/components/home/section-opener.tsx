import type { ReactNode } from "react";

type SectionOpenerProps = {
  id: string;
  index: string;
  label: string;
  title: string;
  intro: ReactNode;
};

/**
 * Ruled section opener for the home page. The index and label sit in the
 * margin at desktop; the heading and intro begin in the content column.
 */
export function SectionOpener({
  id,
  index,
  label,
  title,
  intro,
}: SectionOpenerProps) {
  return (
    <div className="border-t border-border pt-6 lg:pt-8">
      <div className="grid gap-x-8 gap-y-4 lg:grid-cols-12">
        <p className="font-mono text-[0.6875rem] tracking-[0.16em] text-muted-foreground uppercase lg:col-span-3 lg:pt-2">
          <span className="text-link">{index}</span>
          <span aria-hidden="true"> / </span>
          {label}
        </p>
        <div className="lg:col-span-8 lg:col-start-5">
          <h2
            id={id}
            className="font-heading text-3xl leading-[1.15] font-semibold tracking-[-0.015em] text-balance text-foreground sm:text-4xl"
          >
            {title}
          </h2>
          <p className="mt-3 max-w-[58ch] text-[0.9375rem] leading-relaxed text-pretty text-muted-foreground sm:text-base">
            {intro}
          </p>
        </div>
      </div>
    </div>
  );
}
