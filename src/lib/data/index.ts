// Single entry point for storefront data. Pages import ONLY from here.
// Switch backends with the DATA_SOURCE env var ("mock" | "medusa").
import { cacheLife } from "next/cache";
import { mockSource } from "./mock";
import { medusaSource } from "./medusa";
import type { DataSource, ProductFilter } from "./source";

const source: DataSource = process.env.DATA_SOURCE === "medusa" ? medusaSource : mockSource;

export async function getCategories() {
  "use cache";
  cacheLife("hours");
  return source.listCategories();
}

export async function getBestSellers(limit?: number) {
  "use cache";
  cacheLife("hours");
  return source.listBestSellers(limit);
}

export async function getProductsByState(stateCode: string, limit?: number) {
  "use cache";
  cacheLife("hours");
  return source.listProductsByState(stateCode, limit);
}

export async function getStates() {
  "use cache";
  cacheLife("hours");
  return source.listStates();
}

export async function getFeaturedMakers(limit?: number) {
  "use cache";
  cacheLife("hours");
  return source.listFeaturedMakers(limit);
}

export async function getProductHandles() {
  "use cache";
  cacheLife("hours");
  return source.listProductHandles();
}

export async function getProduct(handle: string) {
  "use cache";
  cacheLife("hours");
  return source.getProduct(handle);
}

export async function getProductsBySeller(sellerId: string, excludeId?: string, limit?: number) {
  "use cache";
  cacheLife("hours");
  return source.listProductsBySeller(sellerId, excludeId, limit);
}

export async function getReviews(productId: string) {
  "use cache";
  cacheLife("hours");
  return source.listReviews(productId);
}

export async function getProducts(filter?: ProductFilter) {
  "use cache";
  cacheLife("hours");
  return source.listProducts(filter);
}

export async function getSellers() {
  "use cache";
  cacheLife("hours");
  return source.listSellers();
}

export async function getSeller(handle: string) {
  "use cache";
  cacheLife("hours");
  return source.getSeller(handle);
}
