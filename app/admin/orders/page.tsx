import type { Metadata } from "next";
import Link from "next/link";
import { authedApi } from "@/lib/auth";
import { ORDER_STATUSES, type Order, type PageMeta } from "@/lib/types";
import { STATUS_LABELS, formatDate, formatPrice } from "@/lib/format";
import { StatusBadge } from "@/components/status-badge";
import { Pagination } from "@/components/pagination";
import { StatusForm } from "@/components/admin/status-form";
import { ApiBoundary } from "@/components/api-boundary";
import { BlockSkeleton } from "@/components/skeletons";

export const metadata: Metadata = { title: "Orders" };

type SearchParams = Promise<{ status?: string; page?: string }>;

export default function AdminOrders({ searchParams }: { searchParams: SearchParams }) {
  return (
    <ApiBoundary
      load={async () => {
        const { status, page } = await searchParams;
        const filter = ORDER_STATUSES.find((s) => s === status);
        const q = new URLSearchParams({ page: String(Number(page) || 1) });
        if (filter) q.set("status", filter);
        const { orders, meta } = await authedApi<{ orders: Order[]; meta: PageMeta }>(`/admin/orders?${q}`);
        return { orders, meta, filter };
      }}
      fallback={<BlockSkeleton className="h-80 rounded-xl" />}
    >
      {({ orders, meta, filter }) => <OrdersView orders={orders} meta={meta} filter={filter} />}
    </ApiBoundary>
  );
}

function OrdersView({ orders, meta, filter }: { orders: Order[]; meta: PageMeta; filter?: (typeof ORDER_STATUSES)[number] }) {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold text-ink-900">Orders</h1>
      <nav aria-label="Filter by status" className="flex gap-2 overflow-x-auto pb-1">
        {[undefined, ...ORDER_STATUSES].map((s) => (
          <Link
            key={s ?? "all"}
            href={s ? `/admin/orders?status=${s}` : "/admin/orders"}
            aria-current={filter === s ? "page" : undefined}
            className={`whitespace-nowrap rounded-full border px-4 py-1.5 text-sm font-medium ${
              filter === s ? "border-brand-600 bg-brand-600 text-white" : "border-ink-200 bg-white text-ink-700 hover:bg-ink-100"
            }`}
          >
            {s ? STATUS_LABELS[s] : "All"}
          </Link>
        ))}
      </nav>

      {orders.length === 0 ? (
        <p className="card px-6 py-12 text-center text-ink-500">No orders found.</p>
      ) : (
        <ul className="space-y-3">
          {orders.map((o) => (
            <li key={o.id} className="card flex flex-wrap items-center justify-between gap-4 p-5">
              <Link href={`/admin/orders/${o.number}`} className="min-w-0 flex-1">
                <p className="font-mono font-semibold">{o.number}</p>
                <p className="truncate text-sm text-ink-500">{o.user?.name} · {formatDate(o.created_at)}</p>
                <p className="truncate text-sm text-ink-600">{o.items.map((i) => i.product_name).join(", ")}</p>
              </Link>
              <div className="flex items-center gap-4">
                <span className="font-semibold tabular-nums">{formatPrice(o.total_paise)}</span>
                <StatusBadge status={o.status} />
                <StatusForm number={o.number} current={o.status} />
              </div>
            </li>
          ))}
        </ul>
      )}
      <Pagination meta={meta} basePath="/admin/orders" params={filter ? { status: filter } : {}} />
    </div>
  );
}
