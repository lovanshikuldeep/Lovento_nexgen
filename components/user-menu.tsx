import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { logout } from "@/app/actions/auth";
import type { User } from "@/lib/types";
import { ApiBoundary } from "./api-boundary";

export function UserMenuSkeleton() {
  return <div className="h-9 w-24 animate-pulse rounded-lg bg-ink-100" aria-hidden="true" />;
}

export function UserMenu() {
  return (
    <ApiBoundary load={getCurrentUser} fallback={<UserMenuSkeleton />}>
      {(user) => <UserMenuContent user={user} />}
    </ApiBoundary>
  );
}

function UserMenuContent({ user }: { user: User | null }) {
  if (!user) {
    return (
      <div className="flex items-center gap-2">
        <Link href="/login" className="hidden rounded-md px-3 py-2 text-sm font-medium text-ink-700 hover:bg-ink-100 sm:inline-flex">
          Sign in
        </Link>
        <Link href="/register" className="btn-primary btn-sm">
          Create account
        </Link>
      </div>
    );
  }

  return (
    <details className="group relative">
      <summary className="flex cursor-pointer list-none items-center gap-2 rounded-lg border border-ink-200 bg-white py-1 pl-1 pr-3 text-sm font-medium hover:border-ink-300 [&::-webkit-details-marker]:hidden">
        <span className="flex h-7 w-7 items-center justify-center rounded-md bg-brand-600 text-xs font-semibold text-white">
          {user.name.charAt(0).toUpperCase()}
        </span>
        <span className="hidden max-w-28 truncate sm:block">{user.name.split(" ")[0]}</span>
      </summary>
      <div className="absolute right-0 z-50 mt-2 w-60 overflow-hidden rounded-xl border border-ink-200 bg-white p-1.5 shadow-lg">
        <div className="px-3 py-2">
          <p className="truncate text-sm font-semibold">{user.name}</p>
          <p className="truncate text-xs text-ink-500">{user.email}</p>
          {user.role === "admin" && (
            <span className="mt-1.5 inline-block rounded-md bg-clay-100 px-2 py-0.5 text-[11px] font-semibold text-clay-600">
              Admin
            </span>
          )}
        </div>
        <hr className="my-1 border-ink-100" />
        {user.role === "admin" && (
          <Link href="/admin" className="block rounded-lg px-3 py-2 text-sm hover:bg-ink-100">
            Admin dashboard
          </Link>
        )}
        <Link href="/orders" className="block rounded-lg px-3 py-2 text-sm hover:bg-ink-100">
          Orders
        </Link>
        <form action={logout}>
          <button type="submit" className="block w-full rounded-lg px-3 py-2 text-left text-sm text-red-700 hover:bg-red-50">
            Sign out
          </button>
        </form>
      </div>
    </details>
  );
}
