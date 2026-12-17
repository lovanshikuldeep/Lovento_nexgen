import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { api, ApiError } from "./api";
import { getToken } from "./session";
import type { User } from "./types";

/** The signed-in user, or null. De-duplicated within a single request. */
export const getCurrentUser = cache(async (): Promise<User | null> => {
  const token = await getToken();
  if (!token) return null;
  try {
    const { user } = await api<{ user: User }>("/auth/me", { token });
    return user;
  } catch (e) {
    if (e instanceof ApiError && e.status === 401) return null; // expired / revoked token
    throw e;
  }
});

export async function requireUser(returnTo?: string): Promise<User> {
  const user = await getCurrentUser();
  if (!user) redirect(returnTo ? `/login?next=${encodeURIComponent(returnTo)}` : "/login");
  return user;
}

/** Authorisation is enforced here (and again by the API), never just by hiding links. */
export async function requireAdmin(): Promise<User> {
  const user = await requireUser("/admin");
  if (user.role !== "admin") redirect("/");
  return user;
}

/** Only allow same-site relative redirects. */
export function safeNext(next: unknown, fallback = "/"): string {
  return typeof next === "string" && next.startsWith("/") && !next.startsWith("//") ? next : fallback;
}

/** Authenticated API call helper for server components and actions. */
export async function authedApi<T>(path: string, opts: Parameters<typeof api>[1] = {}): Promise<T> {
  const token = await getToken();
  if (!token) redirect("/login");
  try {
    return await api<T>(path, { ...opts, token });
  } catch (e) {
    if (e instanceof ApiError && e.status === 401) redirect("/login");
    // Segments render in parallel with their layout's admin guard, so a non-admin can reach
    // this call before the guard's redirect lands. Treat it the same way.
    if (e instanceof ApiError && e.status === 403) redirect("/");
    throw e;
  }
}
