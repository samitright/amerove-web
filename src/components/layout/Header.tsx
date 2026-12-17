import Link from "next/link";
import { CartCount } from "@/components/cart/CartCount";

export function Logo() {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2.5 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ink">
      <span className="flex h-9 w-9 items-center justify-center border-2 border-ink font-[family-name:var(--font-logo)] text-lg font-bold text-ink">A</span>
      <span className="leading-none">
        <span className="block font-[family-name:var(--font-logo)] text-xl font-bold tracking-[0.12em] text-ink">AMEROVE</span>
        <span className="mt-0.5 block text-[9px] font-semibold tracking-[0.3em] text-ink/60">MADE IN U.S.A.</span>
      </span>
    </Link>
  );
}

const nav = [
  ["Shop", "/categories"],
  ["Makers", "/makers"],
  ["By State", "/states"],
  ["Guarantee", "/guarantee"],
] as const;

export function Header() {
  return (
    <div className="border-b border-sand bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3">
        <Logo />

        {/* Big search: the main way to shop */}
        <form action="/search" role="search" className="order-last w-full lg:order-none lg:w-auto lg:flex-1">
          <label htmlFor="q" className="sr-only">Search</label>
          <div className="flex h-11 items-center gap-2 rounded-md border border-sand bg-cream px-3 focus-within:border-ink">
            <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-ink/50" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-4-4" strokeLinecap="round" />
            </svg>
            <input id="q" name="q" type="search" placeholder="Search 100% US-made..." className="min-w-0 flex-1 bg-transparent text-ink placeholder:text-ink/50 outline-none" />
            <button type="submit" className="hidden rounded bg-ink px-3 py-1.5 text-sm font-semibold text-cream hover:bg-ink-soft sm:block">Search</button>
          </div>
        </form>

        <nav className="ml-auto flex items-center gap-1 text-sm font-medium text-ink lg:ml-0">
          {nav.map(([label, href]) => (
            <Link key={href} href={href} className="hidden rounded px-2 py-2 hover:bg-cream xl:block">
              {label}
            </Link>
          ))}
          <Link href="/sell" className="rounded px-2 py-2 font-semibold text-brick hover:bg-cream">Sell</Link>
          <Link href="/account" className="ml-1 rounded-md border border-sand px-3 py-2 hover:border-ink">Account</Link>
          <Link href="/cart" className="ml-1 flex items-center gap-1.5 rounded-md bg-ink px-3 py-2 font-semibold text-cream hover:bg-ink-soft">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
              <path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L20 8H6" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="9" cy="20" r="1.4" />
              <circle cx="17" cy="20" r="1.4" />
            </svg>
            Cart
            <CartCount />
          </Link>
        </nav>
      </div>
    </div>
  );
}
