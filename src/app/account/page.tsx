import type { Metadata } from "next";
import Link from "next/link";
import { Page, PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Account | Amerove" };

export default function AccountPage() {
  return (
    <Page narrow>
      <PageHeader title="Your Account" intro="Accounts open together with checkout. Until then you can browse everything and save items in your cart on this device." />
      <div className="flex flex-wrap gap-3">
        <Link href="/categories" className="rounded-full bg-ink px-6 py-3 font-semibold text-white hover:bg-ink-soft">Keep shopping</Link>
        <Link href="/cart" className="rounded-full border-2 border-ink px-6 py-3 font-semibold text-ink hover:bg-ink hover:text-white">View cart</Link>
      </div>
    </Page>
  );
}
