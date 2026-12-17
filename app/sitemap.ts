import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { getProducts } from "@/lib/data";
import { SITE } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection(); // built from live data on each request
  const products = await getProducts().catch(() => []);
  return [
    { url: SITE.url },
    { url: `${SITE.url}/products` },
    ...products.map((p) => ({ url: `${SITE.url}/products/${p.slug}`, lastModified: p.updated_at })),
  ];
}
