import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { CategoryBar } from "@/components/layout/CategoryBar";
import { TrustStrip } from "@/components/layout/TrustStrip";
import { Footer } from "@/components/layout/Footer";
import { getCategories } from "@/lib/data";
import "./globals.css";

const display = Fraunces({ variable: "--font-heading", subsets: ["latin"] });
const body = Plus_Jakarta_Sans({ variable: "--font-body", subsets: ["latin"] });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://amerove.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Amerove: Everything Made in America",
  openGraph: { siteName: "Amerove", type: "website", locale: "en_US" },
  description:
    "Shop 100% US-made products from verified American makers. Home, fashion, food, tools, beauty, pets, outdoor and toys. If it's not US-made, full refund.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const categories = await getCategories();
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-ink focus:ring-2 focus:ring-ink">
          Skip to content
        </a>
        <header>
          <TrustStrip />
          <Header />
          <CategoryBar categories={categories} />
        </header>
        <main id="main" className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
