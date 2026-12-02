import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { BentoCard, CardLabel } from "@/components/home/bento-card";
import { SectionOpener } from "@/components/home/section-opener";
import { Reveal } from "@/components/motion/reveal";
import { education, experience } from "@/lib/profile";

const degrees = education.filter(
  (entry) => !entry.qualification.startsWith("Honor Diploma"),
);

const certification = education.find((entry) =>
  entry.qualification.startsWith("Honor Diploma"),
);

/**
 * Work and study in ruled columns. The full text stays on `/experience` and
 * `/about`; the home page shows two roles, two degrees and the certification.
 */
export function RecordSection() {
  return (
    <section
      aria-labelledby="record-heading"
      className="py-14 sm:py-16 lg:py-20"
    >
      <Reveal>
        <div className="mx-auto w-full max-w-content px-5 sm:px-8 lg:px-12">
          <SectionOpener
            id="record-heading"
            index="03"
            label="Record"
            title="Work and study"
            intro="Two roles, two degrees and one certification, newest first."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-12 lg:grid-cols-12 lg:gap-6">
            <div className="md:col-span-1 lg:col-span-7">
              <BentoCard className="gap-5">
                <CardLabel as="h3" index="01">
                  Experience
                </CardLabel>

                <div className="divide-y divide-border">
                  {experience.map((entry) => (
                    <article
                      key={entry.title}
                      className="py-5 first:pt-0 last:pb-0"
                    >
                      <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase tabular-nums">
                        {entry.dateRange}
                      </p>
                      <h4 className="mt-2 font-heading text-xl leading-snug font-semibold tracking-[-0.01em] text-foreground">
                        {entry.title}
                      </h4>
                      <p className="mt-1 text-[0.75rem] leading-snug text-muted-foreground">
                        {entry.organization}
                      </p>
                      <ul className="mt-3 space-y-1.5">
                        {entry.bullets.slice(0, 2).map((bullet) => (
                          <li
                            key={bullet}
                            className="flex gap-2 text-[0.8125rem] leading-snug text-foreground"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-[0.45rem] size-1 shrink-0 bg-link"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>

                <Link
                  href="/experience"
                  className="mt-auto inline-flex min-h-11 items-center gap-1.5 rounded-md text-sm font-medium text-foreground transition-colors duration-150 ease-out hover:text-link"
                >
                  Full experience
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </BentoCard>
            </div>

            <div className="md:col-span-1 lg:col-span-5">
              <BentoCard className="gap-5">
                <CardLabel as="h3" index="02">
                  Education
                </CardLabel>

                <div className="divide-y divide-border">
                  {degrees.map((entry) => (
                    <article
                      key={entry.qualification}
                      className="py-5 first:pt-0 last:pb-0"
                    >
                      <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase tabular-nums">
                        {entry.dateRange}
                      </p>
                      <h4 className="mt-2 font-heading text-lg leading-snug font-semibold tracking-[-0.01em] text-foreground">
                        {entry.qualification}
                      </h4>
                      <p className="mt-1 text-[0.75rem] leading-snug text-muted-foreground">
                        {entry.institution}
                      </p>
                      <p className="mt-1 font-mono text-[0.6875rem] leading-snug text-muted-foreground">
                        {entry.qualification.startsWith("MBA")
                          ? `${entry.note} · Marketing (secondary)`
                          : entry.note}
                      </p>
                    </article>
                  ))}
                </div>

                {certification ? (
                  <div className="border-t border-border pt-4">
                    <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase">
                      Certification
                    </p>
                    <h4 className="mt-2 font-heading text-lg leading-snug font-semibold tracking-[-0.01em] text-foreground">
                      {certification.qualification}
                    </h4>
                    <p className="mt-1 text-[0.75rem] leading-snug text-muted-foreground">
                      {certification.institution} · {certification.dateRange}
                    </p>
                    <p className="mt-1 font-mono text-[0.6875rem] leading-snug text-muted-foreground">
                      {certification.note}
                    </p>
                  </div>
                ) : null}

                <Link
                  href="/about#about-education-heading"
                  className="mt-auto inline-flex min-h-11 items-center gap-1.5 rounded-md text-sm font-medium text-foreground transition-colors duration-150 ease-out hover:text-link"
                >
                  Education details
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </BentoCard>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
