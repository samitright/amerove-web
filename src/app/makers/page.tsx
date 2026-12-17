import type { Metadata } from "next";
import { getSellers } from "@/lib/data";
import { MakerCard } from "@/components/home/MakerCard";
import { Page, PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Meet the Makers | Amerove" };

export default async function MakersPage() {
  const makers = await getSellers();
  return (
    <Page>
      <PageHeader title="Meet the Makers" intro="Real people making real things across America. Every maker is verified before they can sell." />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {makers.map((m) => (
          <MakerCard key={m.id} maker={m} />
        ))}
      </div>
    </Page>
  );
}
