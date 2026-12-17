import type { Metadata } from "next";
import { Page, PageHeader, Prose } from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Money-Back Guarantee | Amerove" };

export default function GuaranteePage() {
  return (
    <Page narrow>
      <PageHeader title="Money-Back Guarantee" intro="If it's not US-made, you get a full refund." />
      <Prose>
        <h2>What it covers</h2>
        <p>Any product sold on Amerove with the Verified US Made badge. If it isn&apos;t made in the USA, we refund the full price you paid, shipping included.</p>
        <h2>How to claim</h2>
        <ul>
          <li>Contact us within 90 days of delivery.</li>
          <li>Tell us the order and why you believe the product isn&apos;t US-made, such as a &quot;Made in&quot; label from another country.</li>
          <li>We review every claim and reply within 5 business days.</li>
        </ul>
        <h2>Who pays</h2>
        <p>We refund you first. Then we deal with the maker. You never have to chase anyone.</p>
        <p>This guarantee is in addition to our normal 30-day returns.</p>
      </Prose>
    </Page>
  );
}
