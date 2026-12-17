import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct } from "@/lib/data";
import { ApiError } from "@/lib/api";
import { ApiBoundary } from "@/components/api-boundary";
import { ProductDetailSkeleton } from "@/components/skeletons";
import type { Product } from "@/lib/types";
import { formatPrice, formatWeight } from "@/lib/format";
import { AddToCart } from "@/components/add-to-cart";
import { ProductImage } from "@/components/product-image";
import { SITE } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };


export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  let product: Product | null;
  try {
    product = await getProduct(slug);
  } catch (e) {
    if (e instanceof ApiError) return {}; // API down: fall back to the site defaults
    throw e;
  }
  if (!product) return { title: "Product not found" };
  const description = product.tagline ?? product.description ?? SITE.description;
  return {
    title: product.name,
    description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { title: product.name, description, images: product.image_url ? [product.image_url] : undefined },
  };
}

export default function ProductPage({ params }: Props) {
  return (
    <ApiBoundary
      load={async () => {
        const { slug } = await params;
        const product = await getProduct(slug);
        if (!product) notFound();
        return product;
      }}
      fallback={<ProductDetailSkeleton />}
    >
      {(product) => <ProductDetail product={product} />}
    </ApiBoundary>
  );
}

function ProductDetail({ product }: { product: Product }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description ?? product.tagline ?? undefined,
    image: product.image_url ?? undefined,
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: (product.price_per_kg_paise / 100).toFixed(2),
      availability: product.in_stock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };

  const specs: [string, React.ReactNode][] = [
    ["Rate", <><span className="font-semibold text-ink-900">{formatPrice(product.price_per_kg_paise)}</span> per kg</>],
    ["Minimum order", formatWeight(product.min_order_grams)],
    ["Order increment", formatWeight(product.step_grams)],
    ["Payment", "On delivery"],
  ];

  return (
    <div className="container-page py-10">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink-500">
        <Link href="/products" className="hover:text-brand-700">Products</Link> <span aria-hidden="true">/</span>{" "}
        <span className="text-ink-700">{product.name}</span>
      </nav>

      <div className="grid gap-10 md:grid-cols-2 lg:gap-14">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-ink-200 bg-ink-100 md:aspect-square md:sticky md:top-24 md:self-start">
          <ProductImage name={product.name} src={product.image_url} sizes="(min-width: 768px) 50vw, 100vw" priority />
        </div>

        <div className="space-y-6">
          <div>
            <span
              className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold ${
                product.in_stock ? "bg-brand-50 text-brand-800 ring-1 ring-brand-100" : "bg-ink-100 text-ink-700 ring-1 ring-ink-200"
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${product.in_stock ? "bg-brand-500" : "bg-red-400"}`} aria-hidden="true" />
              {product.in_stock ? "In stock" : "Out of stock"}
            </span>
            <h1 className="mt-3 text-3xl font-semibold text-ink-900 sm:text-4xl">{product.name}</h1>
            {product.tagline && <p className="mt-2 text-lg text-ink-600">{product.tagline}</p>}
          </div>

          <dl className="card divide-y divide-ink-100 text-sm">
            {specs.map(([k, v]) => (
              <div key={k} className="flex items-center justify-between gap-4 px-5 py-3">
                <dt className="text-ink-500">{k}</dt>
                <dd className="text-ink-700">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="card p-5">
            <AddToCart product={product} />
          </div>

          {product.description && (
            <section aria-labelledby="about">
              <h2 id="about" className="text-lg font-semibold">About this product</h2>
              <p className="mt-2 whitespace-pre-line leading-relaxed text-ink-600">{product.description}</p>
            </section>
          )}
        </div>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </div>
  );
}
