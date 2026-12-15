import { Download, Mail } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { getResumeLink } from "@/lib/resume";

/**
 * Page cover for `/experience`, rebuilt from the owner-supplied Stitch screen.
 *
 * The layout follows the mock: a single rounded cover card with an
 * availability pill, a sans headline, a one-line summary and the two actions
 * pinned to the right at desktop. Both facts in the pill come from PROFILE.md
 * (entry-level target roles, the three relocation cities). Contact goes
 * through the validated `/contact` form; no personal email is printed. The
 * resume action only renders when RESUME_URL is set, so a deploy never links
 * to a missing PDF.
 */
export function ExperienceHero() {
  const resume = getResumeLink();

  return (
    <section id="overview" className="scroll-mt-24 pt-8 sm:pt-10">
      <div className="mx-auto w-full max-w-content px-5 sm:px-8 lg:px-12">
        <div className="rounded-2xl border border-border bg-card/85 p-6 shadow-sm backdrop-blur-sm sm:p-8 lg:p-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <div className="max-w-2xl">
              <p className="inline-flex min-h-8 items-center gap-2 rounded-full border border-border bg-muted/50 px-3 py-1.5 text-xs font-medium text-muted-foreground">
                <span
                  aria-hidden="true"
                  className="relative flex size-2 shrink-0 items-center justify-center"
                >
                  <span className="absolute inline-flex size-full rounded-full bg-[var(--record-3)] opacity-75 motion-safe:animate-signal" />
                  <span className="relative inline-flex size-2 rounded-full bg-[var(--record-3)]" />
                </span>
                Open to entry-level analyst roles · Chennai, Bengaluru, Coimbatore
              </p>

              <h1 className="mt-4 text-3xl leading-[1.1] font-semibold tracking-[-0.02em] text-balance text-foreground sm:text-4xl">
                Work Experience
              </h1>
              <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-pretty text-muted-foreground">
                Junior Analyst at ObjectWays · Former Business Associate at
                Altruist Technologies (Airtel). AI data annotation and quality
                checks for training projects, then four service lines of
                customer operations.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:shrink-0">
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
          </div>
        </div>
      </div>
    </section>
  );
}
