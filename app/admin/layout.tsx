import type { Metadata } from "next";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth";
import { AdminNav } from "@/components/admin/admin-nav";
import { ApiBoundary } from "@/components/api-boundary";
import { BlockSkeleton } from "@/components/skeletons";

export const metadata: Metadata = { title: { default: "Admin", template: "%s | Admin" }, robots: { index: false, follow: false } };

function AdminGate({ children }: { children: React.ReactNode }) {
  return (
    <ApiBoundary load={requireAdmin} fallback={<BlockSkeleton className="h-96 rounded-xl" />}>
      {(admin) => (
        <div className="grid gap-8 lg:grid-cols-[13rem_1fr]">
          <aside className="space-y-3 lg:sticky lg:top-24 lg:self-start">
            <p className="px-4 text-xs font-semibold uppercase tracking-wider text-ink-500">Signed in as {admin.name.split(" ")[0]}</p>
            <AdminNav />
          </aside>
          <div className="min-w-0">{children}</div>
        </div>
      )}
    </ApiBoundary>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container-page py-8">
      <Suspense fallback={<BlockSkeleton className="h-96 rounded-xl" />}>
        <AdminGate>{children}</AdminGate>
      </Suspense>
    </div>
  );
}
