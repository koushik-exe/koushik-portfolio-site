import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { BentoCard } from "@/components/home/bento-card";
import { ResumeAction } from "@/components/home/resume-action";
import { AnimatedContent } from "@/components/motion/animated-content";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

const socials = [
  { label: "GitHub", href: siteConfig.social.github },
  { label: "LinkedIn", href: siteConfig.social.linkedin },
];

type ClosingCtaProps = {
  /** Id of the band heading; the section points its accessible name at it. */
  headingId: string;
  eyebrow: ReactNode;
  heading: string;
  body: string;
};

/**
 * The closing contact band shared by Home and About.
 *
 * One component keeps the surface, the two actions and the social row
 * identical across pages, so the site has one closing pattern instead of two
 * copies of the same markup. Each page supplies its own eyebrow, heading and
 * body, which is why the band does not read as the same sentence twice.
 */
export function ClosingCta({
  headingId,
  eyebrow,
  heading,
  body,
}: ClosingCtaProps) {
  return (
    <section aria-labelledby={headingId} className="pb-14 sm:pb-20 lg:pb-24">
      <AnimatedContent distance={16} duration={0.4} wipe="up">
        <div className="mx-auto w-full max-w-content px-5 sm:px-8 lg:px-12">
          <BentoCard className="border-transparent bg-primary text-primary-foreground [--ring:var(--primary-foreground)]">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
              <div className="lg:col-span-7">
                <p className="font-mono text-[0.6875rem] tracking-[0.16em] text-primary-foreground/70 uppercase">
                  {eyebrow}
                </p>
                <h2
                  id={headingId}
                  className="mt-4 font-heading text-3xl leading-[1.12] font-semibold tracking-[-0.015em] text-balance sm:text-4xl"
                >
                  {heading}
                </h2>
                <p className="mt-4 max-w-[54ch] text-[0.9375rem] leading-relaxed text-pretty text-primary-foreground/80 sm:text-base">
                  {body}
                </p>
              </div>

              <div className="border-t border-primary-foreground/20 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-primary-foreground/70 uppercase">
                  Next step
                </p>
                <div className="mt-4 flex flex-col gap-2.5">
                  <Button
                    asChild
                    className="w-full bg-primary-foreground text-primary hover:bg-primary-foreground/90 sm:w-auto lg:w-full"
                  >
                    <Link href="/contact">
                      Contact me
                      <ArrowRight
                        aria-hidden="true"
                        className="transition-transform duration-150 ease-out group-hover/button:translate-x-0.5"
                      />
                    </Link>
                  </Button>
                  <ResumeAction inverse className="px-1.5" />
                </div>

                <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1 border-t border-primary-foreground/20 pt-4">
                  {socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-primary-foreground/80 transition-colors duration-150 ease-out hover:text-primary-foreground"
                      >
                        {social.label}
                        <ArrowUpRight aria-hidden="true" className="size-4" />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </BentoCard>
        </div>
      </AnimatedContent>
    </section>
  );
}
