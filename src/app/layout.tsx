import type { Metadata } from "next";
import { Fraunces, IBM_Plex_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { CategoryBar } from "@/components/layout/CategoryBar";
import { TrustStrip } from "@/components/layout/TrustStrip";
import { Footer } from "@/components/layout/Footer";
import { getCategories } from "@/lib/data";
import "./globals.css";

const display = Fraunces({ variable: "--font-heading", subsets: ["latin"] });
const body = Plus_Jakarta_Sans({ variable: "--font-body", subsets: ["latin"] });
const mono = IBM_Plex_Mono({ variable: "--font-code", subsets: ["latin"], weight: ["500", "600"] });

export const metadata: Metadata = {
  title: "Amerove: Everything Made in America",
  description:
    "Shop 100% US-made products from verified American makers. Home, fashion, food, tools, beauty, pets, outdoor and toys. If it's not US-made, full refund.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const categories = await getCategories();
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <header>
          <TrustStrip />
          <Header />
          <CategoryBar categories={categories} />
        </header>
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
