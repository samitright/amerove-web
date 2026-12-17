import type { Metadata } from "next";
import Link from "next/link";
import { Page, PageHeader, Prose } from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Why Trust Amerove" };

export default function TrustPage() {
  return (
    <Page narrow>
      <PageHeader title="Why trust Amerove" intro="Buying American shouldn't be a guessing game. Here's how we make sure it isn't." />
      <Prose>
        <h2>Only US makers</h2>
        <p>Every seller on Amerove is a real American maker. We check who they are and where they make their products before they can sell.</p>
        <h2>Only US-made products</h2>
        <p>A product gets the <strong>Verified US Made</strong> badge only if all or virtually all of it is made in the USA. No &quot;assembled here from imported parts&quot;.</p>
        <h2>You see who made it</h2>
        <p>Every product shows the maker&apos;s name, town and state, and their story. No faceless sellers.</p>
        <h2>Your money back if we&apos;re wrong</h2>
        <p>
          If a product turns out not to be US-made, you get a full refund. See our{" "}
          <Link href="/guarantee" className="font-semibold text-ink underline underline-offset-4">Money-Back Guarantee</Link>.
        </p>
      </Prose>
    </Page>
  );
}
