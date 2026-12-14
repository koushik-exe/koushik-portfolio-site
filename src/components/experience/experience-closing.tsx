import { ArrowUpRight, Mail } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";

/**
 * Closing call to action. The availability sentence repeats the target roles
 * and relocation line from PROFILE.md; contact still goes through the
 * validated `/contact` form rather than a printed address.
 */
export function ExperienceClosing() {
  return (
    <section aria-labelledby="experience-closing-heading" className="pb-16 sm:pb-20">
      <div className="mx-auto w-full max-w-content px-5 sm:px-8 lg:px-12">
        <div className="rounded-2xl border border-border bg-accent px-6 py-8 sm:px-8 sm:py-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="font-mono text-[0.6875rem] tracking-[0.16em] text-accent-foreground/70 uppercase">
                Next step
              </p>
              <h2
                id="experience-closing-heading"
                className="mt-3 font-heading text-2xl leading-tight font-semibold tracking-[-0.015em] text-balance text-accent-foreground sm:text-3xl"
              >
                Hiring for an entry-level analyst role?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-pretty text-accent-foreground/80 sm:text-base">
                I am open to Data Analyst, Business Analyst and MIS Analyst
                roles in Chennai, Bengaluru and Coimbatore. Tell me what the
                team needs and I will reply through the contact form.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/contact">
                  <Mail aria-hidden="true" />
                  Contact me
                </Link>
              </Button>
              <Button variant="outline" asChild className="bg-transparent">
                <Link href="/projects">
                  View projects
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
