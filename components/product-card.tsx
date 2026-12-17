import Link from "next/link";
import type { Product } from "@/lib/types";
import { formatPrice, formatWeight } from "@/lib/format";
import { ProductImage } from "./product-image";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const unavailable = !product.in_stock;
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group card flex flex-col overflow-hidden transition hover:border-ink-300 hover:shadow-md"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-ink-100">
        <ProductImage
          name={product.name}
          src={product.image_url}
          sizes="(min-width: 1280px) 400px, (min-width: 640px) 50vw, 100vw"
          priority={priority}
          className="transition duration-500 group-hover:scale-[1.03]"
        />
        <span
          className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold backdrop-blur ${
            unavailable ? "bg-ink-900/85 text-white" : "bg-white/90 text-brand-800"
          }`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${unavailable ? "bg-red-400" : "bg-brand-500"}`} aria-hidden="true" />
          {unavailable ? "Out of stock" : "In stock"}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-5">
        <h3 className="text-lg font-semibold text-ink-900">{product.name}</h3>
        {product.tagline && <p className="text-sm text-ink-600">{product.tagline}</p>}
        <dl className="mt-4 grid grid-cols-2 gap-4 border-t border-ink-100 pt-4">
          <div>
            <dt className="text-xs text-ink-500">Rate</dt>
            <dd className="text-xl font-semibold text-ink-900">
              {formatPrice(product.price_per_kg_paise)}
              <span className="text-sm font-normal text-ink-500"> / kg</span>
            </dd>
          </div>
          <div>
            <dt className="text-xs text-ink-500">Minimum order</dt>
            <dd className="text-xl font-semibold text-ink-900">{formatWeight(product.min_order_grams)}</dd>
          </div>
        </dl>
      </div>
    </Link>
  );
}

export function ProductGridSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="card overflow-hidden">
          <div className="aspect-[16/10] animate-pulse bg-ink-100" />
          <div className="space-y-3 p-5">
            <div className="h-6 w-2/3 animate-pulse rounded bg-ink-100" />
            <div className="h-4 w-full animate-pulse rounded bg-ink-100" />
            <div className="h-10 w-full animate-pulse rounded bg-ink-100" />
          </div>
        </div>
      ))}
    </div>
  );
}
