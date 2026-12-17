import type { Metadata } from "next";
import Link from "next/link";
import { CheckIcon } from "@/components/product/VerifiedBadge";
import { Page, PageHeader, Prose } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Sell on Amerove | For American makers",
  description: "Sell your US-made products to shoppers who want to buy American. 8% founding-maker fee, locked for 24 months.",
};

const perks = [
  ["8% all-in, locked for 24 months", "Founding makers pay 8% per sale including card fees. No monthly fee, no listing fee. Standard rate later is 12%."],
  ["Buyers who want American", "Every shopper here came to buy US-made. You're not competing with imports."],
  ["Your story, front and center", "Your name, your town and your story sit on every product, not buried under a brand."],
  ["You ship, you keep control", "Ship from your own workshop. Payouts go straight to your bank through Stripe."],
];

export default function SellPage() {
  return (
    <Page>
      <PageHeader
        kicker="For American makers"
        title="Sell where buyers want American"
        intro="Amerove is a marketplace only for products made in the USA. We're inviting our first 100 founding makers now."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {perks.map(([t, d]) => (
          <div key={t} className="rounded-2xl bg-cream p-6">
            <p className="flex items-center gap-2 font-semibold text-ink"><CheckIcon className="h-5 w-5 text-pine" />{t}</p>
            <p className="mt-2 text-ink/80">{d}</p>
          </div>
        ))}
      </div>
      <div className="mt-10 max-w-3xl">
        <Prose>
          <h2>Who can sell</h2>
          <ul>
            <li>You make your products in the United States: all or virtually all of the parts and work are American.</li>
            <li>You&apos;re a real US business or maker, and you can show us where and how you make your products.</li>
            <li>You ship your own orders within a few days.</li>
          </ul>
          <h2>How to join</h2>
          <p>
            Seller sign-up opens soon. Founding makers are being invited one by one right now. Read{" "}
            <Link href="/sell/verification" className="font-semibold text-ink underline underline-offset-4">how verification works</Link> to get ready.
          </p>
        </Prose>
      </div>
    </Page>
  );
}
