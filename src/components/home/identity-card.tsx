import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { BentoCard } from "@/components/home/bento-card";
import { ResumeAction } from "@/components/home/resume-action";
import { Button } from "@/components/ui/button";
import { homeIdentity } from "@/lib/home";
import { siteConfig } from "@/lib/site";

/**
 * The cover card of the working paper: who this is, what the work is, the
 * role target and the facts a recruiter checks first.
 */
export function IdentityCard() {
  return (
    <BentoCard className="justify-between gap-8">
      <div>
        <p className="flex items-center gap-2.5 font-mono text-[0.6875rem] tracking-[0.16em] text-muted-foreground uppercase">
          <span aria-hidden="true" className="size-1 shrink-0 bg-link" />
          {homeIdentity.eyebrow}
        </p>

        <h1
          id="identity-heading"
          className="mt-5 font-heading text-[2.5rem] leading-[1.02] font-semibold tracking-[-0.02em] text-balance text-foreground md:text-5xl xl:text-[3.5rem]"
        >
          {siteConfig.name}
        </h1>

        <p className="mt-4 max-w-[24ch] font-heading text-[2rem] leading-[1.08] font-semibold tracking-[-0.015em] text-balance text-foreground sm:text-[2.25rem]">
          {homeIdentity.statement}
        </p>

        <p className="mt-5 max-w-[58ch] text-[0.9375rem] leading-[1.65] text-pretty text-muted-foreground sm:text-base">
          {homeIdentity.summary}
        </p>

        <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1.5">
          <span className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase">
            Target roles
          </span>
          <span className="text-[0.8125rem] leading-snug text-foreground">
            {homeIdentity.targetRoles.join(" · ")}
          </span>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-2.5">
          <Button asChild>
            <Link href="/projects">
              View projects
              <ArrowRight
                aria-hidden="true"
                className="transition-transform duration-150 ease-out group-hover/button:translate-x-0.5"
              />
            </Link>
          </Button>
          <Button asChild variant="outline" className="border-muted-foreground">
            <Link href="/contact">Contact</Link>
          </Button>
          <ResumeAction className="px-1.5" />
        </div>
      </div>

      <dl className="grid border-t border-border pt-4 sm:grid-cols-2 sm:divide-x sm:divide-border">
        {homeIdentity.meta.map((item) => (
          <div
            key={item.label}
            className="border-b border-border py-3 last:border-b-0 sm:border-b-0 sm:px-4 sm:py-0 sm:first:pl-0 sm:last:pr-0"
          >
            <dt className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase">
              {item.label}
            </dt>
            <dd className="mt-1 text-[0.8125rem] leading-snug text-foreground">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </BentoCard>
  );
}
