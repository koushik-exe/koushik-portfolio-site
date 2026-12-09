import type { ReactNode } from "react";

type AboutSectionHeaderProps = {
  id: string;
  /** Part number, printed before the label like the home section openers. */
  index?: string;
  label: string;
  title: string;
  intro: string;
  children?: ReactNode;
};

/**
 * Ruled opener for every About section. It follows the home page's 12-column
 * spine: the label sits in the left margin and the heading begins at column 5,
 * so inner pages inherit the same reading rhythm as the cover.
 *
 * The optional `index` turns the label into a part marker ("01 / Experience"),
 * which is how the About page presents itself as one record with several
 * parts rather than a second copy of the home sections.
 *
 * The heading carries `scroll-mt` because it is also a cross-page anchor from
 * Home (`/about#about-education-heading`, `/about#about-skills-heading`).
 */
export function AboutSectionHeader({
  id,
  index,
  label,
  title,
  intro,
  children,
}: AboutSectionHeaderProps) {
  return (
    <div className="border-t border-border pt-6 lg:pt-8">
      <div className="grid gap-x-8 gap-y-4 lg:grid-cols-12">
        <p className="font-mono text-[0.6875rem] leading-none tracking-[0.16em] text-muted-foreground uppercase lg:col-span-3 lg:pt-2">
          {index ? (
            <>
              <span className="text-link">{index}</span>
              <span aria-hidden="true"> / </span>
            </>
          ) : null}
          {label}
        </p>
        <div className="lg:col-span-8 lg:col-start-5">
          <h2
            id={id}
            className="scroll-mt-24 font-heading text-3xl leading-[1.15] font-semibold tracking-[-0.015em] text-balance text-foreground sm:text-4xl lg:scroll-mt-28"
          >
            {title}
          </h2>
          <p className="mt-3 max-w-[62ch] text-[0.9375rem] leading-relaxed text-pretty text-muted-foreground sm:text-base">
            {intro}
          </p>
          {children ? <div className="mt-5">{children}</div> : null}
        </div>
      </div>
    </div>
  );
}
