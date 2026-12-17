import type { Metadata } from "next";
import Link from "next/link";
import { Page, PageHeader, Prose } from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Help Center | Amerove" };

const faqs: [string, React.ReactNode][] = [
  ["Is everything really made in the USA?", <>Yes. Every maker and product is checked first. See <Link href="/trust" className="font-semibold underline underline-offset-4">why trust Amerove</Link>.</>],
  ["How fast is shipping?", "Each maker ships from their own workshop. The delivery time is shown on every product, usually 2 to 5 days. Shipping is free."],
  ["What if it isn't US-made?", <>You get a full refund. See the <Link href="/guarantee" className="font-semibold underline underline-offset-4">Money-Back Guarantee</Link>.</>],
  ["Can I return something?", "Yes, within 30 days of delivery."],
  ["Can I place an order today?", "Not yet. Checkout opens soon while we onboard our first makers. You can already add items to your cart."],
  ["I make products in the USA. Can I sell here?", <>Yes. See <Link href="/sell" className="font-semibold underline underline-offset-4">Sell on Amerove</Link>.</>],
];

export default function HelpPage() {
  return (
    <Page narrow>
      <PageHeader title="Help Center" />
      <Prose>
        {faqs.map(([q, a]) => (
          <div key={q}>
            <h2>{q}</h2>
            <p>{a}</p>
          </div>
        ))}
      </Prose>
    </Page>
  );
}
