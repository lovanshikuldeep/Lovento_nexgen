import "server-only";
import { cache } from "react";
import { api, ApiError } from "./api";
import type { Product } from "./types";

/**
 * Public catalogue, fetched fresh on every request (server-side rendered) so a rate or image
 * changed in the admin is what customers see immediately, and always matches what the API
 * charges at checkout. `cache()` only de-duplicates calls within a single request, e.g. between
 * generateMetadata and the page.
 */
export const getProducts = cache(async (): Promise<Product[]> => {
  const { products } = await api<{ products: Product[] }>("/products");
  return products;
});

export const getProduct = cache(async (slug: string): Promise<Product | null> => {
  try {
    const { product } = await api<{ product: Product }>(`/products/${encodeURIComponent(slug)}`);
    return product;
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) return null;
    throw e;
  }
});
