import { ArrowUpRight } from "lucide-react";

import { BentoCard } from "@/components/home/bento-card";
import { siteConfig } from "@/lib/site";

/** The slim GitHub row that closes the selected-work section. */
export function MoreOnGithub() {
  return (
    <BentoCard
      href={siteConfig.social.github}
      external
      ariaLabelledBy="more-on-github-heading"
      className="justify-center"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div>
          <p className="font-mono text-[0.6875rem] tracking-[0.16em] text-muted-foreground uppercase">
            More on GitHub
          </p>
          <h3
            id="more-on-github-heading"
            className="mt-2 font-heading text-xl leading-snug font-semibold text-foreground transition-colors duration-200 ease-out group-hover/card:text-link"
          >
            Additional Python practice projects
          </h3>
        </div>
        <p className="inline-flex items-center gap-2 font-mono text-[0.8125rem] text-foreground transition-colors duration-200 ease-out group-hover/card:text-link">
          github.com/koushik-exe
          <ArrowUpRight aria-hidden="true" className="size-4" />
          <span className="sr-only">(opens in a new tab)</span>
        </p>
      </div>
    </BentoCard>
  );
}
