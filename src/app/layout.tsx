import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { CategoryBar } from "@/components/layout/CategoryBar";
import { TrustStrip } from "@/components/layout/TrustStrip";
import { Footer } from "@/components/layout/Footer";
import { getCategories } from "@/lib/data";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Amerove: Everything Made in America",
  description:
    "Shop 100% US-made products from verified American makers. Home, fashion, food, tools, beauty, pets, outdoor and toys. If it's not US-made, full refund.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const categories = await getCategories();
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <header>
          <Header />
          <CategoryBar categories={categories} />
          <TrustStrip />
        </header>
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
