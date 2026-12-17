import type { Metadata } from "next";
import Link from "next/link";
import { getStates } from "@/lib/data";
import { US_STATES } from "@/lib/us-states";
import { Page, PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Shop by State | Amerove" };

export default async function StatesPage() {
  const withMakers = new Map((await getStates()).map((s) => [s.stateCode, s.makerCount]));
  return (
    <Page>
      <PageHeader title="Shop by State" intro="Find makers from your home state, or discover what every corner of America makes." />
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {US_STATES.map((s) => {
          const n = withMakers.get(s.code) ?? 0;
          return (
            <li key={s.code}>
              <Link
                href={`/states/${s.code.toLowerCase()}`}
                className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm ${n ? "border-ink/30 bg-white font-semibold text-ink hover:border-ink" : "border-sand text-ink/50 hover:border-ink/40"}`}
              >
                <span>{s.name}</span>
                <span className="text-xs">{n ? `${n} ${n === 1 ? "maker" : "makers"}` : "soon"}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </Page>
  );
}
