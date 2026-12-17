import Link from "next/link";

export function PromiseSection() {
  return (
    <section className="mx-auto mt-12 max-w-7xl px-4">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-sand bg-cream px-6 py-5">
        <p className="text-ink">
          <strong>Our guarantee:</strong> if anything you buy here turns out not to be made in the USA, we refund you in full.
        </p>
        <Link href="/guarantee" className="text-sm font-semibold text-ink underline underline-offset-4 hover:text-brick">How it works</Link>
      </div>
    </section>
  );
}
