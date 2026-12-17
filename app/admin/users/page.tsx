import type { Metadata } from "next";
import { authedApi, requireAdmin } from "@/lib/auth";
import type { PageMeta, User } from "@/lib/types";
import { formatDate } from "@/lib/format";
import { Pagination } from "@/components/pagination";
import { RoleForm } from "@/components/admin/role-form";
import { ApiBoundary } from "@/components/api-boundary";
import { BlockSkeleton } from "@/components/skeletons";

export const metadata: Metadata = { title: "Users" };

export default function AdminUsers({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  return (
    <ApiBoundary
      load={async () => {
        const { page } = await searchParams;
        const [me, { users, meta }] = await Promise.all([
          requireAdmin(),
          authedApi<{ users: User[]; meta: PageMeta }>(`/admin/users?page=${Number(page) || 1}`),
        ]);
        return { me, users, meta };
      }}
      fallback={<BlockSkeleton className="h-80 rounded-xl" />}
    >
      {({ me, users, meta }) => <UserList me={me} users={users} meta={meta} />}
    </ApiBoundary>
  );
}

function UserList({ me, users, meta }: { me: User; users: User[]; meta: PageMeta }) {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold text-ink-900">Users</h1>
      <ul className="space-y-3">
        {users.map((u) => (
          <li key={u.id} className="card flex flex-wrap items-center justify-between gap-4 p-5">
            <div className="min-w-0">
              <p className="truncate font-semibold">{u.name}</p>
              <p className="truncate text-sm text-ink-500">{u.email}{u.phone ? ` · ${u.phone}` : ""}</p>
              <p className="text-xs text-ink-500">Joined {formatDate(u.created_at)}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${u.role === "admin" ? "bg-clay-100 text-clay-600" : "bg-ink-100 text-ink-700"}`}>
                {u.role === "admin" ? "Admin" : "Customer"}
              </span>
              {u.id !== me.id && (
                <RoleForm userId={u.id} makeAdmin={u.role !== "admin"} />
              )}
            </div>
          </li>
        ))}
      </ul>
      <Pagination meta={meta} basePath="/admin/users" />
    </div>
  );
}
