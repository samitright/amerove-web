import type { Seller } from "@/lib/types";
import { SectionHeading } from "./SectionHeading";
import { MakerCard } from "./MakerCard";

export function MeetTheMakers({ makers }: { makers: Seller[] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-14">
      <SectionHeading title="Meet the Makers" intro="Independent American workshops shipping straight to your door." href="/makers" linkText="All makers" />
      <div className="grid gap-4 md:grid-cols-3">
        {makers.map((m) => (
          <MakerCard key={m.id} maker={m} />
        ))}
      </div>
    </section>
  );
}
