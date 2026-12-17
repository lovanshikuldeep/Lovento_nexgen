import Link from "next/link";
import { Suspense } from "react";
import type { Metadata } from "next";
import { getProducts } from "@/lib/data";
import { ProductCard, ProductGridSkeleton } from "@/components/product-card";
import { ProductArt } from "@/components/product-art";
import { SITE } from "@/lib/site";
import { HERO, PERKS, SEGMENTS, STEPS } from "@/lib/content";
import { ApiBoundary } from "@/components/api-boundary";

export const metadata: Metadata = {
  title: { absolute: `${SITE.name} | ${SITE.tagline}` },
  alternates: { canonical: "/" },
};

function FeaturedProducts() {
  return (
    <ApiBoundary load={getProducts} fallback={<ProductGridSkeleton />}>
      {(products) =>
        products.length === 0 ? (
          <p className="card p-8 text-center text-ink-600">Our shelves are being restocked. Please check back soon.</p>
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

function Check({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m4.5 10.5 3.5 3.5 7.5-8" />
    </svg>
  );
}

function SectionHead({ eyebrow, title, id, children }: { eyebrow: string; title: string; id?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={id} className="mt-2 text-2xl font-semibold text-ink-900 sm:text-3xl">{title}</h2>
      </div>
      {children}
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-ink-200">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-50 via-white to-white" />
        <div className="container-page grid items-center gap-12 py-16 md:grid-cols-[1.15fr_1fr] md:py-24">
          <div className="space-y-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-3 py-1 text-xs font-semibold text-brand-700">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" aria-hidden="true" />
              {HERO.eyebrow}
            </p>
            <h1 className="text-4xl font-semibold text-ink-900 sm:text-5xl lg:text-[3.5rem]">{HERO.title}</h1>
            <p className="max-w-xl text-lg text-ink-600">{HERO.lead}</p>
            <div className="flex flex-wrap gap-3">
              <Link href={HERO.primaryCta.href} className="btn-primary btn-lg">{HERO.primaryCta.label}</Link>
              <Link href={HERO.secondaryCta.href} className="btn-secondary btn-lg">{HERO.secondaryCta.label}</Link>
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-600">
              {HERO.highlights.map((h) => (
                <li key={h} className="flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-brand-600" /> {h}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative mx-auto grid w-full max-w-md grid-cols-2 gap-3">
            <ProductArt name="Mushroom" className="aspect-[4/5] rounded-2xl border border-ink-200 shadow-sm" />
            <ProductArt name="Green peas" className="mt-10 aspect-[4/5] rounded-2xl border border-ink-200 shadow-sm" />
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="container-page pt-16" aria-labelledby="segments-heading">
        <SectionHead eyebrow="Built for" title="Businesses that buy produce in volume" id="segments-heading" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SEGMENTS.map((s) => (
            <li key={s.title} className="card p-6">
              <h3 className="text-base font-semibold text-ink-900">{s.title}</h3>
              <p className="mt-2 text-sm text-ink-600">{s.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Products */}
      <section className="container-page py-16" aria-labelledby="products-heading">
        <SectionHead eyebrow="Catalogue" title="Our produce" id="products-heading">
          <Link href="/products" className="text-sm font-semibold text-brand-700 hover:text-brand-800">View all products →</Link>
        </SectionHead>
        <Suspense fallback={<ProductGridSkeleton />}>
          <FeaturedProducts />
        </Suspense>
      </section>

      {/* Why us */}
      <section id="why-us" className="scroll-mt-24 border-y border-ink-200 bg-white py-16">
        <div className="container-page">
          <SectionHead eyebrow="Why Lovento" title="A dependable farm-direct supplier" />
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {PERKS.map((p) => (
              <div key={p.title}>
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                  <Check className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-ink-900">{p.title}</h3>
                <p className="mt-2 text-sm text-ink-600">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="container-page scroll-mt-24 py-16">
        <SectionHead eyebrow="Simple ordering" title="How it works" />
        <ol className="grid gap-4 md:grid-cols-3">
          {STEPS.map((s) => (
            <li key={s.n} className="card p-6">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-sm font-semibold text-white">{s.n}</span>
              <h3 className="mt-4 text-lg font-semibold text-ink-900">{s.title}</h3>
              <p className="mt-2 text-sm text-ink-600">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Closing call to action */}
      <section className="container-page pb-4">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-brand-900 px-8 py-10 text-white sm:flex-row sm:items-center sm:px-12">
          <div className="max-w-xl">
            <h2 className="text-2xl font-semibold sm:text-3xl">Ready to place your first order?</h2>
            <p className="mt-2 text-brand-100/80">
              Create a business account and order by the kilogram. You pay when it arrives.
            </p>
            {(SITE.email || SITE.phone) && (
              <p className="mt-3 text-sm text-brand-100/80">
                Questions about larger volumes?{" "}
                {SITE.email && <a href={`mailto:${SITE.email}`} className="font-semibold text-white underline underline-offset-4">{SITE.email}</a>}
                {SITE.email && SITE.phone && " · "}
                {SITE.phone && <a href={`tel:${SITE.phone}`} className="font-semibold text-white underline underline-offset-4">{SITE.phone}</a>}
              </p>
            )}
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/register" className="btn-lg inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 text-base font-semibold text-brand-800 transition hover:bg-brand-50">
              Create business account
            </Link>
            <Link href="/products" className="btn-lg inline-flex items-center justify-center rounded-lg border border-white/30 px-6 py-3 text-base font-semibold text-white transition hover:bg-white/10">
              Browse products
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
