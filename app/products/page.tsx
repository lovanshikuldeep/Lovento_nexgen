import type { Metadata } from "next";
import { Suspense } from "react";
import { getProducts } from "@/lib/data";
import { ProductCard, ProductGridSkeleton } from "@/components/product-card";
import { ApiBoundary } from "@/components/api-boundary";
import { CATALOGUE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Products",
  description: "Farm-direct fresh mushrooms and frozen green peas for businesses. Order in bulk by the kilogram.",
  alternates: { canonical: "/products" },
};

function ProductGrid() {
  return (
    <ApiBoundary load={getProducts} fallback={<ProductGridSkeleton />}>
      {(products) =>
        products.length === 0 ? (
          <p className="card p-8 text-center text-ink-600">No products available right now. Please check back soon.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p, i) => (
              <ProductCard key={p.id} product={p} priority={i < 3} />
            ))}
          </div>
        )
      }
    </ApiBoundary>
  );
}

export default function ProductsPage() {
  return (
    <div className="container-page py-12">
      <header className="mb-10 max-w-2xl">
        <p className="eyebrow">{CATALOGUE.title}</p>
        <h1 className="page-title mt-2">Products</h1>
        <p className="page-lead">{CATALOGUE.lead}</p>
      </header>
      <Suspense fallback={<ProductGridSkeleton />}>
        <ProductGrid />
      </Suspense>
    </div>
  );
}
