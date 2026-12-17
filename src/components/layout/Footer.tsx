import Link from "next/link";

export async function Footer() {
  "use cache"; // lets us read the current year under Cache Components
  return (
    <footer className="mt-16 bg-ink text-gray-300 text-sm">
      <div className="mx-auto max-w-7xl px-4 py-10 grid grid-cols-2 gap-8 sm:grid-cols-4">
        <div>
          <h3 className="mb-2 font-bold text-white">Shop</h3>
          <ul className="space-y-1">
            <li><Link href="/categories" className="hover:underline">All Categories</Link></li>
            <li><Link href="/states" className="hover:underline">Shop by State</Link></li>
            <li><Link href="/makers" className="hover:underline">Meet the Makers</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-2 font-bold text-white">Sell</h3>
          <ul className="space-y-1">
            <li><Link href="/sell" className="hover:underline">Sell on Amerove</Link></li>
            <li><Link href="/sell/verification" className="hover:underline">How Verification Works</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-2 font-bold text-white">Trust</h3>
          <ul className="space-y-1">
            <li><Link href="/trust" className="hover:underline">Why Trust Amerove</Link></li>
            <li><Link href="/guarantee" className="hover:underline">Money-Back Guarantee</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-2 font-bold text-white">Help</h3>
          <ul className="space-y-1">
            <li><Link href="/help" className="hover:underline">Help Center</Link></li>
            <li><Link href="/contact" className="hover:underline">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="bg-ink py-4 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} Amerove Group Inc. · Every product made in the USA by verified American makers.
        <span className="mt-1 block">Preview store: makers and products shown are examples. Photos from Pexels.</span>
      </div>
    </footer>
  );
}
