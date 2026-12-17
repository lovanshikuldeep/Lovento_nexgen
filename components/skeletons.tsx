/** Pulsing placeholder block, shown while loading or when the API is unreachable. */
export function BlockSkeleton({ className = "h-64 card" }: { className?: string }) {
  return <div className={`animate-pulse bg-ink-100 ${className}`} aria-hidden="true" />;
}

export function ProductDetailSkeleton() {
  return (
    <div className="container-page py-10" aria-hidden="true">
      <div className="mb-6 h-4 w-40 animate-pulse rounded bg-ink-100" />
      <div className="grid gap-10 md:grid-cols-2 lg:gap-16">
        <div className="aspect-square animate-pulse rounded-xl bg-ink-100" />
        <div className="space-y-5">
          <div className="h-10 w-2/3 animate-pulse rounded bg-ink-100" />
          <div className="h-6 w-1/2 animate-pulse rounded bg-ink-100" />
          <div className="h-12 w-1/3 animate-pulse rounded bg-ink-100" />
          <div className="h-40 animate-pulse rounded-xl bg-ink-100" />
        </div>
      </div>
    </div>
  );
}
