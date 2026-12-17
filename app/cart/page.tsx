import type { Metadata } from "next";
import { Suspense } from "react";
import { getProducts } from "@/lib/data";
import { CartView } from "@/components/cart-view";
import { ApiBoundary } from "@/components/api-boundary";
import { BlockSkeleton } from "@/components/skeletons";

export const metadata: Metadata = { title: "Your cart", robots: { index: false } };

function Cart() {
  return (
    <ApiBoundary load={getProducts} fallback={<BlockSkeleton />}>
      {(products) => <CartView products={products} />}
    </ApiBoundary>
  );
}

export default function CartPage() {
  return (
    <div className="container-page py-12">
      <h1 className="page-title mb-8">Your cart</h1>
      <Suspense fallback={<BlockSkeleton />}>
        <Cart />
      </Suspense>
    </div>
  );
}
