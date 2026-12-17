import Link from "next/link";

export function SellBand() {
  return (
    <section className="mx-auto mt-12 max-w-7xl px-4">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg bg-ink px-6 py-6 text-cream">
        <div>
          <h2 className="text-xl font-bold">Do you make things in the USA?</h2>
          <p className="mt-1 text-cream/75">Founding makers pay 8% per sale, no monthly fees.</p>
        </div>
        <Link href="/sell" className="rounded-md bg-cream px-5 py-2.5 font-semibold text-ink hover:bg-white">Sell on Amerove</Link>
      </div>
    </section>
  );
}
