import { cn } from "cn";
import Link from "next/link";
import type { ReactNode } from "react";

type BentoCardProps = {
  children: ReactNode;
  className?: string;
  href?: string;
  external?: boolean;
  ariaLabelledBy?: string;
  as?: "div" | "article";
};

const cardBase =
  "relative flex h-full flex-col rounded-2xl border border-border bg-card p-5 text-card-foreground md:p-6 xl:p-7";

/**
 * Hairline card primitive for the home board (DESIGN 25.2).
 *
 * No shadow, ring, gradient or nested card. A linked card is one anchor with
 * one accessible name and one focus ring; it never contains another link.
 */
export function BentoCard({
  children,
  className,
  href,
  external = false,
  ariaLabelledBy,
  as = "div",
}: BentoCardProps) {
  if (href) {
    const linkedClassName = cn(
      cardBase,
      "group/card transition-colors duration-200 ease-out hover:border-muted-foreground",
      className,
    );

    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-labelledby={ariaLabelledBy}
          className={linkedClassName}
        >
          {children}
        </a>
      );
    }

    return (
      <Link
        href={href}
        aria-labelledby={ariaLabelledBy}
        className={linkedClassName}
      >
        {children}
      </Link>
    );
  }

  const Tag = as;

  return <Tag className={cn(cardBase, className)}>{children}</Tag>;
}

type CardLabelProps = {
  children: ReactNode;
  index?: string;
  as?: "p" | "h2" | "h3";
  className?: string;
};

/** The small ruled label that opens a card. */
export function CardLabel({
  children,
  index,
  as = "p",
  className,
}: CardLabelProps) {
  const Tag = as;

  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4 border-b border-border pb-3",
        className,
      )}
    >
      <Tag className="font-mono text-[0.6875rem] tracking-[0.16em] text-muted-foreground uppercase">
        {children}
      </Tag>
      {index ? (
        <span className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground tabular-nums">
          {index}
        </span>
      ) : null}
    </div>
  );
}
