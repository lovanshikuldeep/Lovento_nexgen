import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ApiError } from "@/lib/api";
import { authedApi, requireUser } from "@/lib/auth";
import type { Order } from "@/lib/types";
import { OrderDetail } from "@/components/order-detail";
import { ClearCart } from "@/components/clear-cart";
import { CancelOrderForm } from "@/components/cancel-order-form";
import { ApiBoundary } from "@/components/api-boundary";
import { BlockSkeleton } from "@/components/skeletons";

export const metadata: Metadata = { title: "Order details", robots: { index: false } };

type Props = { params: Promise<{ number: string }>; searchParams: Promise<{ placed?: string }> };

function OrderContent({ params, searchParams }: Props) {
  return (
    <ApiBoundary
      load={async () => {
        const [{ number }, { placed }] = await Promise.all([params, searchParams]);
        await requireUser(`/orders/${number}`);
        try {
          const { order } = await authedApi<{ order: Order }>(`/orders/${encodeURIComponent(number)}`);
          return { order, placed };
        } catch (e) {
          if (e instanceof ApiError && e.status === 404) notFound();
          throw e;
        }
      }}
      fallback={<BlockSkeleton className="h-72 card" />}
    >
      {({ order, placed }) => <OrderBody order={order} placed={placed} />}
    </ApiBoundary>
  );
}

function OrderBody({ order, placed }: { order: Order; placed?: string }) {
  const cancellable = order.status === "pending" || order.status === "confirmed";

  return (
    <>
      {placed && (
        <div role="status" className="mb-8 rounded-xl border border-brand-200 bg-brand-50 p-6">
          <ClearCart />
          <h1 className="text-3xl font-semibold text-brand-800">Thank you! Your order is placed 🎉</h1>
          <p className="mt-1 text-brand-800/80">We&apos;ll confirm it shortly. You can pay when it arrives.</p>
        </div>
      )}
      {!placed && <h1 className="page-title mb-8">Order details</h1>}
      <OrderDetail order={order} />
      {cancellable && (
        <CancelOrderForm number={order.number} />
      )}
    </>
  );
}

export default function OrderPage(props: Props) {
  return (
    <div className="container-page max-w-5xl py-12">
      <Link href="/orders" className="mb-4 inline-block text-sm text-ink-500 hover:text-brand-700">← All orders</Link>
      <Suspense fallback={<BlockSkeleton className="h-72 card" />}>
        <OrderContent {...props} />
      </Suspense>
    </div>
  );
}
