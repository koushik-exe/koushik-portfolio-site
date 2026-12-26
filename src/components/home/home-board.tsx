import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { HeroCopy } from "@/components/home/hero-copy";
import { HeroLedger } from "@/components/home/hero-ledger";
import { HeroMeta } from "@/components/home/hero-meta";
import { LanyardStage } from "@/components/home/lanyard-stage";
import { homeCurrent } from "@/lib/home";
import { getSiteStatus } from "@/lib/data/status";

/**
 * Home cover, "the analyst's dossier".
 *
 * Copy leads on the left at display scale; the lanyard artifact anchors the
 * right with the current post printed beneath it like a record entry. The
 * practical facts then run as one ruled band, and the evidence ledger closes
 * the section as a flat annual-report table. Nothing is boxed twice, and the
 * first screen belongs to the name, the pitch and the two actions.
 *
 * Widths: one column below `md` (copy, then artifact, then current post);
 * copy 7 of 12 and artifact 5 of 12 from `md`; the meta band is 3 across and
 * the ledger 4 across from `lg`, both 2 across below.
 */
export async function HomeBoard() {
  const status = await getSiteStatus();

  return (
    <section
      aria-labelledby="identity-heading"
      className="relative overflow-x-clip pt-5 pb-12 sm:pt-7 lg:pt-9"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-28 right-[-8rem] h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--link)_11%,transparent),transparent_76%)] blur-2xl" />
        <div className="absolute top-24 left-[38%] h-[26rem] w-[32rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--surface-glow-warm)_38%,transparent),transparent_74%)] blur-3xl" />
      </div>

      <div className="mx-auto w-full max-w-content px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:grid-rows-[auto_1fr] md:gap-x-8 md:gap-y-0 xl:gap-x-12">
          <div className="md:col-span-7 md:row-span-2 md:grid md:grid-rows-subgrid">
            <HeroCopy status={status} />
          </div>

          <div className="md:col-span-5 md:row-span-2 md:grid md:grid-rows-subgrid">
            <div className="flex items-start justify-between border-b border-border pb-3 font-mono text-[0.6875rem] leading-none tracking-[0.16em] uppercase">
              <span className="text-foreground">Identity card</span>
              <span className="text-muted-foreground">01 / 01</span>
            </div>
            <div className="mx-auto w-full md:ml-auto md:max-w-[30rem]">
              <LanyardStage />
              <CurrentPost />
            </div>
          </div>
        </div>

        <HeroMeta />
        <HeroLedger />
      </div>
    </section>
  );
}

/**
 * PROFILE.md lines 10 and 36–42. The card under the badge answers "what does
 * he do now?" in three lines and links to the full record.
 */
function CurrentPost() {
  return (
    <div className="mt-8 border-t border-border pt-4 md:mt-9">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <span className="flex items-center gap-2 font-mono text-[0.625rem] leading-none tracking-[0.16em] text-muted-foreground uppercase">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-success"
          />
          Currently
        </span>
        <span className="font-mono text-[0.625rem] leading-none text-muted-foreground tabular-nums">
          {homeCurrent.dateRange}
        </span>
      </div>

      <p className="mt-3 font-heading text-[1.375rem] leading-tight font-semibold tracking-[-0.015em] text-foreground">
        {homeCurrent.title}
      </p>
      <p className="mt-1 text-[0.8125rem] leading-snug text-muted-foreground">
        {homeCurrent.organization}
      </p>

      <Link
        href="/experience"
        className="group mt-2 inline-flex min-h-11 items-center gap-1.5 rounded-md text-[0.8125rem] font-medium text-foreground transition-colors duration-150 ease-out outline-none hover:text-link focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        Full experience
        <ArrowRight
          aria-hidden="true"
          className="size-3.5 transition-transform duration-150 ease-out group-hover:translate-x-0.5"
        />
      </Link>
    </div>
  );
}
