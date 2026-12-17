"use client";

import Link from "next/link";
import { useActionState } from "react";
import { placeOrder } from "@/app/actions/orders";
import { useCart, useHydrated } from "@/lib/cart";
import { cartTotal, resolveCart } from "@/lib/cart-helpers";
import { formatPrice, formatWeight } from "@/lib/format";
import type { Product, User } from "@/lib/types";
import { Field, SubmitButton } from "./form-bits";
import { useActionToast } from "./toast";

export function CheckoutForm({ user, products }: { user: User; products: Product[] }) {
  const cart = useCart();
  const hydrated = useHydrated();
  const [state, action] = useActionState(placeOrder, {});
  useActionToast(state);

  if (!hydrated) return <div className="card h-96 animate-pulse bg-ink-100" aria-hidden="true" />;

  const rows = resolveCart(cart.lines, products);
  if (rows.length === 0) {
    return (
      <div className="card flex flex-col items-center gap-4 px-6 py-16 text-center">
        <p className="font-display text-2xl font-semibold">Your cart is empty</p>
        <Link href="/products" className="btn-primary">Browse products</Link>
      </div>
    );
  }
  const blocked = rows.some((r) => r.issue);
  const v = state.values ?? {};
  const fe = state.fieldErrors ?? {};
  const items = JSON.stringify(rows.map((r) => ({ product_id: r.line.productId, grams: r.line.grams })));

  return (
    <form action={action} className="grid gap-8 lg:grid-cols-[1fr_22rem]">
      <input type="hidden" name="items" value={items} />

      <div className="card space-y-5 p-6">
        <h2 className="text-xl font-semibold">Delivery details</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Business or contact name" name="shipping_name" error={fe.shipping_name}>
            {(p) => <input {...p} name="shipping_name" required autoComplete="name" defaultValue={v.shipping_name ?? user.name} className="input" />}
          </Field>
          <Field label="Phone" name="phone" error={fe.phone}>
            {(p) => <input {...p} name="phone" type="tel" required autoComplete="tel" inputMode="tel" defaultValue={v.phone ?? user.phone ?? ""} className="input" />}
          </Field>
        </div>
        <Field label="Delivery address" name="address_line" error={fe.address_line}>
          {(p) => <input {...p} name="address_line" required autoComplete="street-address" defaultValue={v.address_line} placeholder="House no, street, area" className="input" />}
        </Field>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="City" name="city" error={fe.city}>
            {(p) => <input {...p} name="city" required autoComplete="address-level2" defaultValue={v.city} className="input" />}
          </Field>
          <Field label="State" name="state" error={fe.state}>
            {(p) => <input {...p} name="state" required autoComplete="address-level1" defaultValue={v.state} className="input" />}
          </Field>
          <Field label="PIN code" name="pincode" error={fe.pincode}>
            {(p) => <input {...p} name="pincode" required inputMode="numeric" pattern="\d{6}" maxLength={6} autoComplete="postal-code" defaultValue={v.pincode} className="input" />}
          </Field>
        </div>
        <Field label="Order notes (optional)" name="notes" error={fe.notes}>
          {(p) => <textarea {...p} name="notes" rows={3} maxLength={1000} defaultValue={v.notes} placeholder="Delivery window, receiving contact, special requests…" className="input" />}
        </Field>
        <div className="rounded-xl bg-ink-100 px-4 py-3 text-sm text-ink-700">
          <strong>Payment:</strong> Cash / UPI on delivery.
        </div>
      </div>

      <aside className="card h-fit space-y-4 p-6 lg:sticky lg:top-24" aria-label="Order summary">
        <h2 className="text-xl font-semibold">Your order</h2>
        <ul className="space-y-3 text-sm">
          {rows.map(({ line, product, total, issue }) => (
            <li key={line.productId} className="flex justify-between gap-3">
              <span>
                {product?.name ?? "Unavailable"} <span className="text-ink-500">× {formatWeight(line.grams)}</span>
                {issue && <span className="block text-xs text-red-600">{issue}</span>}
              </span>
              <span className="tabular-nums">{issue ? "-" : formatPrice(total)}</span>
            </li>
          ))}
        </ul>
        <div className="flex justify-between border-t border-ink-200 pt-4 text-lg font-semibold">
          <span>Total</span><span className="tabular-nums">{formatPrice(cartTotal(rows))}</span>
        </div>
        <SubmitButton className="btn-primary btn-lg w-full" pendingText="Placing order…" disabled={blocked}>
          Place order
        </SubmitButton>
        {blocked && <p className="text-sm text-red-600">Please <Link href="/cart" className="underline">fix your cart</Link> first.</p>}
        <p className="text-center text-xs text-ink-500">Final prices are confirmed by our server when you place the order.</p>
      </aside>
    </form>
  );
}
