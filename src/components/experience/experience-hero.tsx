import {
  ArrowRight,
  Award,
  Briefcase,
  Download,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  Target,
} from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { getResumeLink } from "@/lib/resume";

const availability = [
  {
    icon: MapPin,
    label: "Based in",
    value: "Karur, Tamil Nadu",
  },
  {
    icon: ArrowRight,
    label: "Open to relocate",
    value: "Chennai, Bengaluru, Coimbatore",
  },
  {
    icon: Target,
    label: "Target roles",
    value: "Data, Business and MIS Analyst",
  },
  {
    icon: Languages,
    label: "Languages",
    value: "English · Tamil",
  },
] as const;

/**
 * Page cover for `/experience`, rebuilt from the supplied dashboard direction.
 *
 * The intro, the availability facts and the three counts are restatements of
 * PROFILE.md. The right-hand panel carries the location, relocation, target
 * role and language facts so the filter bar below stays a single job. The
 * resume action only renders when RESUME_URL is set, so a deploy never links
 * to a missing PDF. Contact goes through the validated `/contact` form; no
 * personal email is printed here.
 */
export function ExperienceHero() {
  const resume = getResumeLink();

  return (
    <section className="pt-8 sm:pt-10">
      <div className="mx-auto w-full max-w-content px-5 sm:px-8 lg:px-12">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card/85 p-6 shadow-sm backdrop-blur-sm sm:p-8 lg:p-10">
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-0.5 bg-link/20"
          />

          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
            <div className="max-w-xl">
              <p className="inline-flex min-h-8 items-center gap-2 rounded-full border border-border bg-muted/60 px-3 py-1 text-xs font-medium text-muted-foreground">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-[var(--record-3)]"
                />
                Open to entry-level analyst roles
              </p>

              <p className="mt-6 font-mono text-[0.6875rem] tracking-[0.16em] text-muted-foreground uppercase">
                Career record
              </p>
              <h1 className="mt-3 font-heading text-4xl leading-[1.05] font-semibold tracking-[-0.02em] text-balance text-foreground sm:text-5xl">
                Experience
              </h1>
              <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-pretty text-muted-foreground">
                Two roles, newest first: AI data annotation and quality at
                ObjectWays, then customer support for Airtel at Altruist
                Technologies.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                MBA in Business Analytics · SQL, Python and Excel.
              </p>
            </div>

            <div className="w-full shrink-0 space-y-4 lg:max-w-sm">
              <div className="flex flex-wrap gap-3">
                {resume ? (
                  <Button asChild>
                    <Link
                      href={resume.href}
                      target={resume.external ? "_blank" : undefined}
                      rel={resume.external ? "noopener noreferrer" : undefined}
                      download={resume.download ? "" : undefined}
                    >
                      <Download aria-hidden="true" />
                      {resume.label}
                    </Link>
                  </Button>
                ) : null}
                <Button variant="outline" asChild>
                  <Link href="/contact">
                    <Mail aria-hidden="true" />
                    Contact
                  </Link>
                </Button>
              </div>

              <dl className="divide-y divide-border rounded-xl border border-border bg-muted/40">
                {availability.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-start gap-3 px-4 py-3"
                    >
                      <Icon
                        aria-hidden="true"
                        className="mt-0.5 size-4 shrink-0 text-link"
                      />
                      <div>
                        <dt className="font-mono text-[0.625rem] tracking-[0.14em] text-muted-foreground uppercase">
                          {item.label}
                        </dt>
                        <dd className="mt-0.5 text-sm leading-snug text-foreground">
                          {item.value}
                        </dd>
                      </div>
                    </div>
                  );
                })}
              </dl>
            </div>
          </div>

          <dl className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-border pt-6 sm:grid sm:grid-cols-3 sm:gap-4">
            <div className="flex items-center gap-2 whitespace-nowrap sm:gap-3">
              <Briefcase
                aria-hidden="true"
                className="hidden size-4 text-link sm:block"
              />
              <dt className="font-mono text-[0.625rem] tracking-[0.14em] text-muted-foreground uppercase">
                Roles
              </dt>
              <dd className="font-heading text-2xl leading-none font-semibold tabular-nums text-foreground">
                02
              </dd>
            </div>
            <div className="flex items-center gap-2 whitespace-nowrap sm:gap-3">
              <GraduationCap
                aria-hidden="true"
                className="hidden size-4 text-link sm:block"
              />
              <dt className="font-mono text-[0.625rem] tracking-[0.14em] text-muted-foreground uppercase">
                Degrees
              </dt>
              <dd className="font-heading text-2xl leading-none font-semibold tabular-nums text-foreground">
                02
              </dd>
            </div>
            <div className="flex items-center gap-2 whitespace-nowrap sm:gap-3">
              <Award
                aria-hidden="true"
                className="hidden size-4 text-link sm:block"
              />
              <dt className="font-mono text-[0.625rem] tracking-[0.14em] text-muted-foreground uppercase">
                Diploma
              </dt>
              <dd className="font-heading text-2xl leading-none font-semibold tabular-nums text-foreground">
                01
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
