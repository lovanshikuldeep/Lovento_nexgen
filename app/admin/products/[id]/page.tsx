import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ApiError } from "@/lib/api";
import { authedApi } from "@/lib/auth";
import type { Product } from "@/lib/types";
import { ProductForm } from "@/components/admin/product-form";
import { ApiBoundary } from "@/components/api-boundary";
import { BlockSkeleton } from "@/components/skeletons";

export const metadata: Metadata = { title: "Edit product" };

export default function EditProductPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ created?: string }>;
}) {
  return (
    <ApiBoundary
      load={async () => {
        const [{ id }, { created }] = await Promise.all([params, searchParams]);
        if (!/^\d+$/.test(id)) notFound();
        try {
          const { product } = await authedApi<{ product: Product }>(`/admin/products/${id}`);
          return { product, created };
        } catch (e) {
          if (e instanceof ApiError && e.status === 404) notFound();
          throw e;
        }
      }}
      fallback={<BlockSkeleton className="h-80 rounded-xl" />}
    >
      {({ product, created }) => <EditView product={product} created={Boolean(created)} />}
    </ApiBoundary>
  );
}

function EditView({ product, created }: { product: Product; created: boolean }) {
  return (
    <div className="space-y-6">
      <div>
        <Link href="/admin/products" className="text-sm text-ink-500 hover:text-brand-700">← Products</Link>
        <h1 className="mt-1 text-3xl font-semibold text-ink-900">{product.name}</h1>
      </div>
      <ProductForm product={product} created={created} />
    </div>
  );
}
