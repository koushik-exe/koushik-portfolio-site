import { ArrowRight } from "lucide-react";
import Link from "next/link";

function CloseLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="group inline-flex min-h-11 items-center gap-1.5 rounded-md text-[0.875rem] font-medium text-foreground transition-colors duration-150 outline-none hover:text-link focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      {label}
      <ArrowRight
        aria-hidden="true"
        className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
      />
    </Link>
  );
}

/** The ruled exit row closes the broadsheet with the two real next steps. */
export function BlogClose() {
  return (
    <div className="flex flex-col gap-4 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="font-mono text-[0.6875rem] tracking-[0.16em] text-muted-foreground uppercase">
        Continue
      </p>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
        <CloseLink href="/projects" label="Projects" />
        <CloseLink href="/contact" label="Contact" />
      </div>
    </div>
  );
}
