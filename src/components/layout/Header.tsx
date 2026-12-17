import Link from "next/link";

function CartIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className} aria-hidden>
      <path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L20 8H6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="9" cy="20" r="1.5" />
      <circle cx="17" cy="20" r="1.5" />
    </svg>
  );
}

export function Header({ cartCount = 0 }: { cartCount?: number }) {
  return (
    <div className="bg-[#131921] text-white">
      <div className="mx-auto max-w-7xl px-4 py-2 flex flex-wrap items-center gap-3 sm:flex-nowrap sm:gap-5">
        {/* Logo */}
        <Link href="/" className="shrink-0 rounded px-1 py-1 outline-none hover:ring-1 hover:ring-white focus-visible:ring-2 focus-visible:ring-white">
          <span className="block text-2xl font-extrabold leading-none tracking-tight">Amerove</span>
          <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#febd69]">Made in USA</span>
        </Link>

        {/* Search — submits to /search (built in step 5) */}
        <form action="/search" role="search" className="order-last w-full sm:order-none sm:flex-1">
          <label htmlFor="q" className="sr-only">Search</label>
          <div className="flex h-10 overflow-hidden rounded-md focus-within:ring-3 focus-within:ring-[#febd69]">
            <input
              id="q"
              name="q"
              type="search"
              placeholder="Search 100% US-made..."
              className="min-w-0 flex-1 bg-white px-3 text-gray-900 placeholder:text-gray-500 outline-none"
            />
            <button type="submit" aria-label="Search" className="bg-[#febd69] px-4 text-[#131921] hover:bg-[#f3a847]">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden>
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-4-4" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </form>

        {/* Right side */}
        <nav className="ml-auto flex items-center gap-1 text-sm sm:ml-0">
          <Link href="/account" className="rounded px-2 py-1 leading-tight hover:ring-1 hover:ring-white">
            <span className="block text-xs text-gray-300">Hello, sign in</span>
            <span className="font-bold">Account</span>
          </Link>
          <Link href="/sell" className="rounded px-2 py-1 leading-tight hover:ring-1 hover:ring-white">
            <span className="block text-xs text-gray-300">US makers</span>
            <span className="font-bold">Sell Here</span>
          </Link>
          <Link href="/cart" className="relative flex items-end gap-1 rounded px-2 py-1 hover:ring-1 hover:ring-white">
            <span className="relative">
              <CartIcon className="h-8 w-8" />
              <span className="absolute -top-1 left-1/2 -translate-x-1/2 text-sm font-bold text-[#febd69]">{cartCount}</span>
            </span>
            <span className="font-bold">Cart</span>
          </Link>
        </nav>
      </div>
    </div>
  );
}
