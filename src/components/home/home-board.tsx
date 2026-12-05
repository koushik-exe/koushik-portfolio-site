import { HeroCopy } from "@/components/home/hero-copy";
import { HeroLedger } from "@/components/home/hero-ledger";
import { LanyardStage } from "@/components/home/lanyard-stage";
import { getSiteStatus } from "@/lib/data/status";

/**
 * Home hero, "the badge and the cover sheet".
 *
 * One object leads the section: a real three.js ID badge hanging on a woven
 * lanyard, with the analyst facts printed on both faces. The identity copy
 * sits open beside it, and the four record facts close the section as a flat
 * strip. The stage is decorative; the copy carries the same facts as text.
 *
 * Widths: one column below `lg` (badge, then copy, then facts); badge 4 of 12
 * and copy 8 of 12 from `lg`; facts 4 across from `lg`, 2 across below.
 */
export async function HomeBoard() {
  const status = await getSiteStatus();

  return (
    <section
      aria-labelledby="identity-heading"
      className="relative overflow-hidden pt-6 pb-10 sm:pt-8 lg:pt-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[44rem] bg-[radial-gradient(58%_54%_at_24%_14%,color-mix(in_oklab,var(--link)_14%,transparent),transparent_72%)]"
      />

      <div className="mx-auto w-full max-w-content px-5 sm:px-8 lg:px-12">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-8 xl:gap-12">
          <div className="lg:col-span-5">
            <LanyardStage />
          </div>
          <div className="lg:col-span-7">
            <HeroCopy status={status} />
          </div>
        </div>

        <HeroLedger />
      </div>
    </section>
  );
}
