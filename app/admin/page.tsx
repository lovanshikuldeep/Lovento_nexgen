import Link from "next/link";
import { authedApi } from "@/lib/auth";
import type { AdminStats, Order, PageMeta } from "@/lib/types";
import { formatDate, formatPrice } from "@/lib/format";
import { StatusBadge } from "@/components/status-badge";
import { ApiBoundary } from "@/components/api-boundary";
import { BlockSkeleton } from "@/components/skeletons";

export default function AdminDashboard() {
  return (
    <ApiBoundary
      load={async () => {
        const [{ stats }, { orders }] = await Promise.all([
          authedApi<{ stats: AdminStats }>("/admin/stats"),
          authedApi<{ orders: Order[]; meta: PageMeta }>("/admin/orders?status=pending&per=5"),
        ]);
        return { stats, orders };
      }}
      fallback={<BlockSkeleton className="h-80 rounded-xl" />}
    >
      {({ stats, orders }) => <Dashboard stats={stats} orders={orders} />}
    </ApiBoundary>
  );
}

function Dashboard({ stats, orders }: { stats: AdminStats; orders: Order[] }) {
  const cards = [
    { label: "Pending orders", value: stats.orders_pending, href: "/admin/orders?status=pending", accent: stats.orders_pending > 0 },
    { label: "Total orders", value: stats.orders_total, href: "/admin/orders" },
    { label: "Revenue (excl. cancelled)", value: formatPrice(stats.revenue_paise), href: "/admin/orders" },
    { label: "Customers", value: stats.users_total, href: "/admin/users" },
    { label: "Active products", value: stats.products_active, href: "/admin/products" },
  ];

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-semibold text-ink-900">Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((c) => (
          <Link key={c.label} href={c.href} className={`card p-5 transition hover:shadow-md ${c.accent ? "border-amber-300 bg-amber-50" : ""}`}>
            <p className="text-sm text-ink-600">{c.label}</p>
            <p className="mt-1 font-display text-3xl font-semibold tabular-nums">{c.value}</p>
          </Link>
        ))}
      </div>

      <section className="card overflow-hidden" aria-labelledby="pending-heading">
        <div className="flex items-center justify-between border-b border-ink-200 px-6 py-4">
          <h2 id="pending-heading" className="text-lg font-semibold">Orders waiting for you</h2>
          <Link href="/admin/orders?status=pending" className="text-sm font-semibold text-brand-700">View all</Link>
        </div>
        {orders.length === 0 ? (
          <p className="px-6 py-10 text-center text-ink-500">All caught up. No pending orders.</p>
        ) : (
          <ul className="divide-y divide-ink-100">
            {orders.map((o) => (
              <li key={o.id}>
                <Link href={`/admin/orders/${o.number}`} className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 hover:bg-ink-50">
                  <div>
                    <p className="font-mono text-sm font-semibold">{o.number}</p>
                    <p className="text-xs text-ink-500">{o.user?.name} · {formatDate(o.created_at)}</p>
                  </div>
                  <div className="flex items-center gap-4"><StatusBadge status={o.status} /><span className="font-semibold tabular-nums">{formatPrice(o.total_paise)}</span></div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
