import { CurrentCard } from "@/components/home/current-card";
import { IdentityCard } from "@/components/home/identity-card";
import { ProofLedger } from "@/components/home/proof-ledger";
import { getSiteStatus } from "@/lib/data/status";

/**
 * The 12-column hero board: identity and current work share the first row,
 * then the proof ledger runs full width underneath. One column below 768px,
 * two columns at 768px and twelve at 1280px (DESIGN 25.3).
 */
export async function HomeBoard() {
  const status = await getSiteStatus();

  return (
    <section
      aria-labelledby="identity-heading"
      className="pt-10 pb-6 sm:pt-14 lg:pt-16"
    >
      <div className="mx-auto w-full max-w-content px-5 sm:px-8 lg:px-12">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          <div className="md:col-span-2 lg:col-span-7">
            <IdentityCard status={status} />
          </div>
          <div className="lg:col-span-5">
            <CurrentCard />
          </div>
          <div className="md:col-span-1 lg:col-span-12">
            <ProofLedger />
          </div>
        </div>
      </div>
    </section>
  );
}
