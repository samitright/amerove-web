import type { Metadata } from "next";
import { Page, PageHeader, Prose } from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "How Verification Works | Amerove" };

export default function VerificationPage() {
  return (
    <Page narrow>
      <PageHeader kicker="For makers" title="How verification works" intro="Every maker is checked before their first product goes live. Here's what we look at." />
      <Prose>
        <h2>1. Who you are</h2>
        <p>Your legal name or business, a US address, and a US bank account for payouts.</p>
        <h2>2. Where you make it</h2>
        <p>Photos or a short video of your workshop, kitchen, studio or factory, and the town and state where the work happens.</p>
        <h2>3. What goes into it</h2>
        <p>For each product, where the main materials and parts come from. To earn the <strong>Verified US Made</strong> badge, all or virtually all of the product must be made in the USA, the same standard the FTC uses.</p>
        <h2>4. Ongoing checks</h2>
        <p>We spot-check makers after launch. If a buyer shows a product isn&apos;t US-made, they get a full refund and the listing comes down.</p>
      </Prose>
    </Page>
  );
}
