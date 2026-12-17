import type { Metadata } from "next";
import { Suspense } from "react";
import { requireUser } from "@/lib/auth";
import { getProducts } from "@/lib/data";
import { CheckoutForm } from "@/components/checkout-form";
import { ApiBoundary } from "@/components/api-boundary";
import { BlockSkeleton } from "@/components/skeletons";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

function Checkout() {
  return (
    <ApiBoundary
      load={async () => {
        const [user, products] = await Promise.all([requireUser("/checkout"), getProducts()]);
        return { user, products };
      }}
      fallback={<BlockSkeleton className="h-96 card" />}
    >
      {({ user, products }) => <CheckoutForm user={user} products={products} />}
    </ApiBoundary>
  );
}

export default function CheckoutPage() {
  return (
    <div className="container-page py-12">
      <h1 className="page-title mb-8">Checkout</h1>
      <Suspense fallback={<BlockSkeleton className="h-96 card" />}>
        <Checkout />
      </Suspense>
    </div>
  );
}
