import Link from "next/link";

// Slim banner so products show high on the page.
export function Hero() {
  return (
    <section className="border-b border-sand bg-cream">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-4 py-8">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">Everything Made in America.</h1>
          <p className="mt-2 text-ink/75">
            Bought straight from the people who make it, in their own US workshops. Not US-made? You get your money back.
          </p>
        </div>
        <div className="flex gap-3">
          <Link href="/best-sellers" className="rounded-md bg-ink px-5 py-2.5 font-semibold text-cream hover:bg-ink-soft">Shop best sellers</Link>
          <Link href="/makers" className="rounded-md border border-ink/30 bg-white px-5 py-2.5 font-semibold text-ink hover:border-ink">Meet the makers</Link>
        </div>
      </div>
    </section>
  );
}
