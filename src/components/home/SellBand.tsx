import Link from "next/link";
import { Kicker } from "@/components/ui/Kicker";

export function SellBand() {
  return (
    <section className="mx-auto mt-14 max-w-7xl px-4">
      <div className="grid gap-6 rounded-lg border border-sand bg-white p-8 md:grid-cols-[1.4fr_1fr] md:items-center">
        <div>
          <Kicker>For American makers</Kicker>
          <h2 className="mt-3 font-display text-3xl font-bold text-ink">Make it in America? Keep more of every sale.</h2>
          <p className="mt-2 text-ink/75">
            Big marketplaces take 15% or more and bury you under imports. Founding makers on Amerove pay 8% all-in, locked for 24 months, with no monthly or listing fees.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 md:justify-end">
          <Link href="/sell" className="rounded-md bg-ink px-6 py-3 font-semibold text-cream hover:bg-ink-soft">Sell on Amerove</Link>
          <Link href="/sell/verification" className="rounded-md border border-ink/30 px-6 py-3 font-semibold text-ink hover:border-ink">Verification</Link>
        </div>
      </div>
    </section>
  );
}
