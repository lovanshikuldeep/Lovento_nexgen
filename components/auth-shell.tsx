import { redirect } from "next/navigation";
import { getCurrentUser, safeNext } from "@/lib/auth";
import { ApiError } from "@/lib/api";

export function AuthCard({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div className="container-page flex justify-center py-12 sm:py-20">
      <div className="card w-full max-w-md p-8 shadow-sm">
        <h1 className="text-2xl font-semibold text-ink-900">{title}</h1>
        <p className="mb-6 mt-1.5 text-sm text-ink-600">{subtitle}</p>
        {children}
      </div>
    </div>
  );
}

/** Sends already signed-in visitors on their way instead of showing the form again. */
export async function RedirectIfSignedIn({
  searchParams,
  children,
}: {
  searchParams: Promise<{ next?: string }>;
  children: (next: string | undefined) => React.ReactNode;
}) {
  const { next } = await searchParams;
  // If the API is down we can't tell whether they're signed in; show the form (submitting it will
  // report the outage in a toast) rather than breaking the page.
  const user = await getCurrentUser().catch((e) => {
    if (e instanceof ApiError) return null;
    throw e;
  });
  if (user) redirect(safeNext(next, user.role === "admin" ? "/admin" : "/"));
  return <>{children(next ? safeNext(next) : undefined)}</>;
}
