import Link from "next/link";
import type { Seller } from "@/lib/types";
import { VerifiedBadge } from "@/components/product/VerifiedBadge";
import { SectionHeading } from "./SectionHeading";

export function MeetTheMakers({ makers }: { makers: Seller[] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-12">
      <SectionHeading title="Meet The Makers" href="/makers" />
      <div className="grid gap-4 md:grid-cols-3">
        {makers.map((m) => (
          <article key={m.id} className="flex flex-col rounded-lg border border-gray-200 bg-white p-5">
            <div className="flex items-center gap-3">
              {/* PLACEHOLDER avatar until makers upload a photo */}
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#131921] text-xl font-bold text-[#febd69]">
                {m.firstName[0]}
              </span>
              <div>
                <h3 className="font-semibold text-gray-900">{m.shopName}</h3>
                <p className="text-sm text-gray-600">
                  {m.firstName} · {m.city}, {m.stateCode}
                </p>
              </div>
            </div>
            <p className="mt-3 flex-1 text-sm text-gray-700">{m.story}</p>
            <div className="mt-4 flex items-center justify-between">
              {m.verified && <VerifiedBadge />}
              <Link href={`/makers/${m.handle}`} className="text-sm font-medium text-[#007185] hover:text-[#c7511f] hover:underline">
                Visit shop →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
