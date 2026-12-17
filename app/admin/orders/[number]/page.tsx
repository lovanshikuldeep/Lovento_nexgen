import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ApiError } from "@/lib/api";
import { authedApi } from "@/lib/auth";
import type { Order } from "@/lib/types";
import { OrderDetail } from "@/components/order-detail";
import { StatusForm } from "@/components/admin/status-form";
import { ApiBoundary } from "@/components/api-boundary";
import { BlockSkeleton } from "@/components/skeletons";

export const metadata: Metadata = { title: "Order" };

export default function AdminOrderPage({ params }: { params: Promise<{ number: string }> }) {
  return (
    <ApiBoundary
      load={async () => {
        const { number } = await params;
        try {
          return (await authedApi<{ order: Order }>(`/admin/orders/${encodeURIComponent(number)}`)).order;
        } catch (e) {
          if (e instanceof ApiError && e.status === 404) notFound();
          throw e;
        }
      }}
      fallback={<BlockSkeleton className="h-80 rounded-xl" />}
    >
      {(order) => <OrderView order={order} />}
    </ApiBoundary>
  );
}

function OrderView({ order }: { order: Order }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link href="/admin/orders" className="text-sm text-ink-500 hover:text-brand-700">← Orders</Link>
          <h1 className="mt-1 text-3xl font-semibold text-ink-900">Order {order.number}</h1>
        </div>
        <StatusForm number={order.number} current={order.status} />
      </div>
      <OrderDetail order={order} showCustomer />
    </div>
  );
}
