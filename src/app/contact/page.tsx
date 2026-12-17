import type { Metadata } from "next";
import Link from "next/link";
import { Page, PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Contact | Amerove" };

// TODO: add the support email once the amerove.com domain and mailbox exist.
export default function ContactPage() {
  return (
    <Page narrow>
      <PageHeader title="Contact us" intro="Our support inbox opens together with checkout. Most answers are already in the Help Center." />
      <Link href="/help" className="rounded-full bg-ink px-6 py-3 font-semibold text-white hover:bg-ink-soft">Go to the Help Center</Link>
    </Page>
  );
}
