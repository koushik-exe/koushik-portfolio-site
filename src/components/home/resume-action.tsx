import { cn } from "cn";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { getResumeLink } from "@/lib/resume";

type ResumeActionProps = {
  className?: string;
  inverse?: boolean;
};

/**
 * Conditional resume action (DESIGN 8.5, 25.9). Nothing renders when
 * `RESUME_URL` is unset, so a deploy never links to a missing PDF.
 */
export function ResumeAction({
  className,
  inverse = false,
}: ResumeActionProps) {
  const resume = getResumeLink();
  if (!resume) return null;

  const Icon = resume.external ? ArrowUpRight : ArrowDownToLine;

  return (
    <Link
      href={resume.href}
      target={resume.external ? "_blank" : undefined}
      rel={resume.external ? "noopener noreferrer" : undefined}
      download={resume.download ? "" : undefined}
      className={cn(
        "inline-flex min-h-11 items-center gap-1.5 rounded-md text-sm font-medium transition-colors duration-150 ease-out",
        inverse
          ? "text-primary-foreground hover:text-primary-foreground/80"
          : "text-foreground hover:text-link",
        className,
      )}
    >
      {resume.label}
      <Icon aria-hidden="true" className="size-4" />
      {resume.external ? (
        <span className="sr-only">(opens in a new tab)</span>
      ) : null}
    </Link>
  );
}
