import Link from "next/link";
import { Kicker } from "@/components/ui/Kicker";

const steps = [
  ["01", "Maker check", "Before a maker can list anything, we check who they are, their US workshop, and how and where they make their products. \"Designed in USA, made overseas\" is turned away."],
  ["02", "Origin on every listing", "Every product shows the maker's city and state, so you always know exactly where it was made and by whom."],
  ["03", "Money-back guarantee", "If something you bought turns out not to be made in the USA, report it and you get a full refund."],
];

export function PromiseSection() {
  return (
    <section className="mt-14 bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-4 py-14">
        <Kicker light>The Amerove promise</Kicker>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <h2 className="max-w-2xl font-display text-3xl font-bold leading-tight sm:text-4xl">If it&apos;s not made in the USA, you get a full refund.</h2>
          <Link href="/sell/verification" className="rounded-md border border-cream/40 px-4 py-2 text-sm font-semibold hover:bg-cream hover:text-ink">How verification works</Link>
        </div>
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map(([n, t, d]) => (
            <li key={n} className="border-t border-cream/20 pt-5">
              <p className="font-mono text-xs font-semibold tracking-widest text-cream/60">STEP {n}</p>
              <h3 className="mt-2 font-display text-xl font-bold">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/75">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
