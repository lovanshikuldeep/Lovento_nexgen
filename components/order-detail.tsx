import type { Order } from "@/lib/types";
import { formatDate, formatPrice, formatWeight } from "@/lib/format";
import { StatusBadge } from "./status-badge";

export function OrderDetail({ order, showCustomer = false }: { order: Order; showCustomer?: boolean }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
      <section className="card overflow-hidden" aria-label="Items">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink-200 px-6 py-4">
          <div>
            <p className="text-xs uppercase tracking-wider text-ink-500">Order</p>
            <p className="font-mono text-lg font-semibold">{order.number}</p>
          </div>
          <StatusBadge status={order.status} />
        </div>
        <ul className="divide-y divide-ink-100">
          {order.items.map((i) => (
            <li key={i.id} className="flex items-center justify-between gap-4 px-6 py-4 text-sm">
              <div>
                <p className="font-medium">{i.product_name}</p>
                <p className="text-ink-500">{formatWeight(i.grams)} × {formatPrice(i.price_per_kg_paise)}/kg</p>
              </div>
              <p className="font-semibold tabular-nums">{formatPrice(i.line_total_paise)}</p>
            </li>
          ))}
        </ul>
        <div className="flex justify-between border-t border-ink-200 bg-ink-50 px-6 py-4 text-lg font-semibold">
          <span>Total</span>
          <span className="tabular-nums">{formatPrice(order.total_paise)}</span>
        </div>
      </section>

      <aside className="card h-fit space-y-4 p-6 text-sm" aria-label="Delivery">
        {showCustomer && order.user && (
          <div>
            <h2 className="mb-1 font-semibold">Customer</h2>
            <p>{order.user.name}</p>
            <p className="text-ink-500">{order.user.email}</p>
          </div>
        )}
        <div>
          <h2 className="mb-1 font-semibold">Deliver to</h2>
          <address className="not-italic text-ink-600">
            {order.shipping_name}<br />
            {order.address_line}<br />
            {order.city}, {order.state} {order.pincode}<br />
            {order.phone}
          </address>
        </div>
        {order.notes && (
          <div>
            <h2 className="mb-1 font-semibold">Notes</h2>
            <p className="whitespace-pre-line text-ink-600">{order.notes}</p>
          </div>
        )}
        <div>
          <h2 className="mb-1 font-semibold">Payment</h2>
          <p className="text-ink-600">Pay on delivery</p>
        </div>
        <p className="text-xs text-ink-500">Placed {formatDate(order.created_at)}</p>
      </aside>
    </div>
  );
}
