import type { Metadata } from "next";
import { CartView } from "@/components/cart/CartView";
import { Page, PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Your Cart | Amerove" };

export default function CartPage() {
  return (
    <Page>
      <PageHeader title="Your Cart" />
      <CartView />
    </Page>
  );
}
