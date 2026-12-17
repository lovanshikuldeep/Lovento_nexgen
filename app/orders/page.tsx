import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { authedApi, requireUser } from "@/lib/auth";
import type { Order, PageMeta } from "@/lib/types";
import { formatDate, formatPrice } from "@/lib/format";
import { StatusBadge } from "@/components/status-badge";
import { Pagination } from "@/components/pagination";
import { ApiBoundary } from "@/components/api-boundary";
import { BlockSkeleton } from "@/components/skeletons";

export const metadata: Metadata = { title: "Orders", robots: { index: false } };

function Orders({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  return (
    <ApiBoundary
      load={async () => {
        await requireUser("/orders");
        const { page } = await searchParams;
        return authedApi<{ orders: Order[]; meta: PageMeta }>(`/orders?page=${Number(page) || 1}`);
      }}
      fallback={<BlockSkeleton className="h-40 card" />}
    >
      {({ orders, meta }) => <OrderList orders={orders} meta={meta} />}
    </ApiBoundary>
  );
}

function OrderList({ orders, meta }: { orders: Order[]; meta: PageMeta }) {
  if (orders.length === 0) {
    return (
      <div className="card flex flex-col items-center gap-4 px-6 py-16 text-center">
        <p className="font-display text-2xl font-semibold">No orders yet</p>
        <p className="text-ink-600">When you place an order it will show up here.</p>
        <Link href="/products" className="btn-primary">Start shopping</Link>
      </div>
    );
  }

  return (
    <>
      <ul className="space-y-3">
        {orders.map((o) => (
          <li key={o.id}>
            <Link href={`/orders/${o.number}`} className="card flex flex-wrap items-center justify-between gap-3 p-5 transition hover:shadow-md">
              <div>
                <p className="font-mono font-semibold">{o.number}</p>
                <p className="text-sm text-ink-500">
                  {formatDate(o.created_at)} · {o.items.map((i) => i.product_name).join(", ")}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <StatusBadge status={o.status} />
                <span className="font-semibold tabular-nums">{formatPrice(o.total_paise)}</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <Pagination meta={meta} basePath="/orders" />
    </>
  );
}

export default function OrdersPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  return (
    <div className="container-page max-w-3xl py-12">
      <h1 className="page-title mb-8">Orders</h1>
      <Suspense fallback={<BlockSkeleton className="h-40 card" />}>
        <Orders searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
