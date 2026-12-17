import type { Product } from "./types";
import { formatWeight, priceForGrams } from "./format";
import type { CartLine } from "./cart";

export type ResolvedLine = {
  line: CartLine;
  product: Product | null;
  total: number;
  /** Human readable reason this line can't be ordered, if any. */
  issue: string | null;
};

export function resolveCart(lines: CartLine[], products: Product[]): ResolvedLine[] {
  const byId = new Map(products.map((p) => [p.id, p]));
  return lines.map((line) => {
    const product = byId.get(line.productId) ?? null;
    let issue: string | null = null;
    if (!product) issue = "This product is no longer available.";
    else if (!product.in_stock) issue = "Currently out of stock.";
    else if (line.grams < product.min_order_grams || (line.grams - product.min_order_grams) % product.step_grams !== 0)
      issue = `Quantity must be at least ${formatWeight(product.min_order_grams)} in steps of ${formatWeight(product.step_grams)}.`;
    return { line, product, issue, total: product && !issue ? priceForGrams(product.price_per_kg_paise, line.grams) : 0 };
  });
}

export const cartTotal = (rows: ResolvedLine[]) => rows.reduce((s, r) => s + r.total, 0);

/**
 * Bulk buyers think in kilograms: the +/- buttons move by 1 kg whenever that is a whole number of
 * the product's order steps (so the result is always a valid quantity), otherwise by one step.
 */
export function bulkStep(stepGrams: number): number {
  return stepGrams <= 1000 && 1000 % stepGrams === 0 ? 1000 : stepGrams;
}
