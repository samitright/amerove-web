import type { MetadataRoute } from "next";
import { getCategories, getProductHandles, getSellers } from "@/lib/data";
import { US_STATES } from "@/lib/us-states";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://amerove.vercel.app";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [handles, categories, sellers] = await Promise.all([getProductHandles(), getCategories(), getSellers()]);
  const pages = ["", "/categories", "/best-sellers", "/makers", "/states", "/sell", "/sell/verification", "/trust", "/guarantee", "/help", "/contact"];
  return [
    ...pages.map((p) => ({ url: `${base}${p}` })),
    ...categories.map((c) => ({ url: `${base}/c/${c.slug}` })),
    ...handles.map((h) => ({ url: `${base}/p/${h}` })),
    ...sellers.map((s) => ({ url: `${base}/makers/${s.handle}` })),
    ...US_STATES.map((s) => ({ url: `${base}/states/${s.code.toLowerCase()}` })),
  ];
}
