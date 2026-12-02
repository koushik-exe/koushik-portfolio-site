import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { BentoCard } from "@/components/home/bento-card";
import { SectionOpener } from "@/components/home/section-opener";
import { Reveal } from "@/components/motion/reveal";
import {
  coreStack,
  homeSoftSkills,
  homeTools,
  toolkitGroups,
} from "@/lib/home";

/** The analyst stack: four core names, then the full inventory as mono chips. */
export function ToolkitSection() {
  return (
    <section
      aria-labelledby="toolkit-heading"
      className="py-14 sm:py-16 lg:py-20"
    >
      <Reveal>
        <div className="mx-auto w-full max-w-content px-5 sm:px-8 lg:px-12">
          <SectionOpener
            id="toolkit-heading"
            index="02"
            label="Toolkit"
            title="The analyst stack"
            intro="Tools I use for querying, cleaning, automating and explaining data."
          />

          <div className="mt-10 lg:mt-12">
            <BentoCard className="gap-7">
              <p className="font-mono text-[0.6875rem] tracking-[0.16em] text-muted-foreground uppercase">
                Core stack
              </p>

              <div className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-4">
                {coreStack.map((tool) => (
                  <div key={tool.name} className="bg-card p-4">
                    <p className="font-mono text-sm font-medium tracking-[-0.01em] text-foreground min-[360px]:text-lg">
                      {tool.name}
                    </p>
                    <p className="mt-1 font-mono text-[0.6875rem] leading-snug text-muted-foreground">
                      {tool.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
                {toolkitGroups.map((group) => (
                  <div key={group.label}>
                    <h3 className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase">
                      {group.label}
                    </h3>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <li key={item.name}>
                          <span className="inline-flex min-h-7 items-center rounded-md border border-border px-2.5 font-mono text-[0.6875rem] leading-none text-foreground">
                            {item.name}
                            {item.detail ? (
                              <span className="ml-1 text-muted-foreground">
                                · {item.detail}
                              </span>
                            ) : null}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="grid gap-4 border-t border-border pt-4 sm:grid-cols-2">
                <div>
                  <h3 className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase">
                    Tools
                  </h3>
                  <p className="mt-1 text-[0.8125rem] leading-snug text-foreground">
                    {homeTools.map((item) => item.name).join(" · ")}
                  </p>
                </div>
                <div>
                  <h3 className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase">
                    Working style
                  </h3>
                  <p className="mt-1 text-[0.8125rem] leading-snug text-foreground">
                    {homeSoftSkills.map((item) => item.name).join(" · ")}
                  </p>
                </div>
              </div>

              <Link
                href="/about#about-skills-heading"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-md text-sm font-medium text-foreground transition-colors duration-150 ease-out hover:text-link"
              >
                Full skills inventory
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </BentoCard>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
