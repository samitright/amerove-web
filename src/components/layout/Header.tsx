import Link from "next/link";

function Icon({ d, className }: { d: React.ReactNode; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      {d}
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="group flex shrink-0 items-center gap-2 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-white">
      {/* Mark: a simple star inside a circle */}
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brick text-white">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
          <path d="M12 3.5l2.47 5.01 5.53.8-4 3.9.94 5.5L12 16.1l-4.94 2.6.94-5.5-4-3.9 5.53-.8z" />
        </svg>
      </span>
      <span className="font-display text-2xl font-extrabold tracking-tight text-white">Amerove</span>
    </Link>
  );
}

export function Header({ cartCount = 0 }: { cartCount?: number }) {
  return (
    <div className="bg-ink">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-4 px-4 py-4 sm:flex-nowrap sm:gap-8">
        <Logo />

        {/* Search: submits to /search (build step 5) */}
        <form action="/search" role="search" className="order-last w-full sm:order-none sm:flex-1">
          <label htmlFor="q" className="sr-only">Search</label>
          <div className="flex h-11 items-center gap-2 rounded-full bg-white px-4 ring-2 ring-transparent focus-within:ring-brick">
            <Icon className="h-5 w-5 text-ink/60" d={<><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></>} />
            <input
              id="q"
              name="q"
              type="search"
              placeholder="Search 100% US-made..."
              className="min-w-0 flex-1 bg-transparent text-ink placeholder:text-ink/50 outline-none"
            />
          </div>
        </form>

        <nav className="ml-auto flex items-center gap-5 text-sm font-semibold text-white sm:ml-0">
          <Link href="/sell" className="hidden rounded-full border border-white/60 px-4 py-2 text-white hover:bg-white hover:text-ink sm:inline-block">
            Sell Here
          </Link>
          <Link href="/sell" className="sm:hidden hover:text-white/75">Sell</Link>
          <Link href="/account" className="flex items-center gap-1 hover:text-white/75">
            <Icon className="h-5 w-5" d={<><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></>} />
            <span>Account</span>
          </Link>
          <Link href="/cart" className="relative flex items-center gap-1 hover:text-white/75">
            <Icon className="h-5 w-5" d={<><path d="M5 8h14l-1.2 11.1a1 1 0 0 1-1 .9H7.2a1 1 0 0 1-1-.9z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>} />
            <span>Cart</span>
            <span className="ml-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-xs font-bold text-ink">
              {cartCount}
            </span>
          </Link>
        </nav>
      </div>
      <div aria-hidden className="stripes h-1" />
    </div>
  );
}
