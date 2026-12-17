import type { Metadata } from "next";
import Link from "next/link";
import { authedApi } from "@/lib/auth";
import type { Product } from "@/lib/types";
import { formatPrice, formatWeight } from "@/lib/format";
import { ProductImage } from "@/components/product-image";
import { ApiBoundary } from "@/components/api-boundary";
import { BlockSkeleton } from "@/components/skeletons";

export const metadata: Metadata = { title: "Products" };

export default function AdminProducts() {
  return (
    <ApiBoundary
      load={async () => (await authedApi<{ products: Product[] }>("/admin/products")).products}
      fallback={<BlockSkeleton className="h-80 rounded-xl" />}
    >
      {(products) => <ProductList products={products} />}
    </ApiBoundary>
  );
}

function ProductList({ products }: { products: Product[] }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-semibold text-ink-900">Products</h1>
        <Link href="/admin/products/new" className="btn-primary">+ New product</Link>
      </div>
      <ul className="space-y-3">
        {products.map((p) => (
          <li key={p.id}>
            <Link href={`/admin/products/${p.id}`} className="card flex items-center gap-4 p-4 transition hover:shadow-md">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-ink-100">
                <ProductImage name={p.name} src={p.image_url} sizes="64px" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{p.name}</p>
                <p className="text-sm text-ink-500">{formatPrice(p.price_per_kg_paise)}/kg · min {formatWeight(p.min_order_grams)}</p>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1 text-xs font-semibold">
                <span className={`rounded-full px-2.5 py-1 ${p.active ? "bg-brand-100 text-brand-700" : "bg-ink-200 text-ink-700"}`}>{p.active ? "Listed" : "Hidden"}</span>
                {!p.in_stock && <span className="rounded-full bg-amber-100 px-2.5 py-1 text-amber-800">Out of stock</span>}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
