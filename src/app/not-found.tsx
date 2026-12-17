import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold text-gray-900">We couldn&apos;t find that page</h1>
      <p className="mt-3 text-gray-700">It may have moved, or it isn&apos;t built yet.</p>
      <Link href="/" className="mt-6 inline-block rounded-full bg-[#ffd814] px-6 py-3 font-semibold text-gray-900 hover:bg-[#f7ca00]">
        Back to the homepage
      </Link>
    </div>
  );
}
