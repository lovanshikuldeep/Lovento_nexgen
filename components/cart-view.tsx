"use client";

import Link from "next/link";
import { useCart, useHydrated } from "@/lib/cart";
import { resolveCart, cartTotal, bulkStep } from "@/lib/cart-helpers";
import { formatPrice, formatWeight } from "@/lib/format";
import type { Product } from "@/lib/types";
import { ProductImage } from "./product-image";

export function CartView({ products }: { products: Product[] }) {
  const cart = useCart();
  const hydrated = useHydrated();

  if (!hydrated) return <div className="card h-64 animate-pulse bg-ink-100" aria-hidden="true" />;

  const rows = resolveCart(cart.lines, products);

  if (rows.length === 0) {
    return (
      <div className="card flex flex-col items-center gap-4 px-6 py-16 text-center">
        <p className="text-xl font-semibold">Your cart is empty</p>
        <p className="text-ink-600">Add products by the kilogram to start your order.</p>
        <Link href="/products" className="btn-primary">Browse products</Link>
      </div>
    );
  }

  const blocked = rows.some((r) => r.issue);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
      <ul className="space-y-4">
        {rows.map(({ line, product, issue, total }) => (
          <li key={line.productId} className="card flex gap-4 p-4">
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-ink-100 sm:h-28 sm:w-28">
              {product && <ProductImage name={product.name} src={product.image_url} sizes="112px" />}
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate font-semibold">{product?.name ?? "Unavailable product"}</p>
                  {product && <p className="text-sm text-ink-500">{formatPrice(product.price_per_kg_paise)} / kg</p>}
                </div>
                <p className="font-semibold tabular-nums">{issue ? "-" : formatPrice(total)}</p>
              </div>
              {issue && <p className="text-sm text-red-600" role="alert">{issue}</p>}
              <div className="mt-auto flex items-center justify-between">
                {product ? (
                  <div className="inline-flex items-center rounded-lg border border-ink-200 bg-white">
                    <button
                      type="button"
                      className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-ink-100 disabled:opacity-30"
                      disabled={line.grams <= product.min_order_grams}
                      onClick={() => cart.set(line.productId, Math.max(product.min_order_grams, line.grams - bulkStep(product.step_grams)))}
                      aria-label={`Decrease ${product.name}`}
                    >−</button>
                    <span className="min-w-16 text-center text-sm font-medium tabular-nums">{formatWeight(line.grams)}</span>
                    <button
                      type="button"
                      className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-ink-100"
                      onClick={() => cart.set(line.productId, line.grams + bulkStep(product.step_grams))}
                      aria-label={`Increase ${product.name}`}
                    >+</button>
                  </div>
                ) : (
                  <span />
                )}
                <button type="button" onClick={() => cart.remove(line.productId)} className="text-sm text-ink-500 underline underline-offset-4 hover:text-red-700">
                  Remove
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <aside className="card h-fit space-y-4 p-6 lg:sticky lg:top-24" aria-label="Order summary">
        <h2 className="text-xl font-semibold">Summary</h2>
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between"><dt className="text-ink-600">Subtotal</dt><dd className="tabular-nums">{formatPrice(cartTotal(rows))}</dd></div>
          <div className="flex justify-between"><dt className="text-ink-600">Delivery</dt><dd className="text-ink-500">Confirmed on order</dd></div>
        </dl>
        <div className="flex justify-between border-t border-ink-200 pt-4 text-lg font-semibold">
          <span>Total</span><span className="tabular-nums">{formatPrice(cartTotal(rows))}</span>
        </div>
        {blocked ? (
          <p className="text-sm text-red-600">Fix or remove the highlighted items to continue.</p>
        ) : (
          <Link href="/checkout" className="btn-primary w-full">Checkout</Link>
        )}
        <p className="text-center text-xs text-ink-500">Pay on delivery</p>
      </aside>
    </div>
  );
}
