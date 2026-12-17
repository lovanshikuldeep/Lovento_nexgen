import { ApiError } from "@/lib/api";
import { ApiFailure } from "./api-failure";

/**
 * Loads data on the server and renders `children(data)`. If the API is down or returns an error,
 * the `fallback` skeleton is shown and the error appears as a toast, so the page layout never
 * breaks. Redirects and `notFound()` thrown by `load` pass through untouched.
 */
export async function ApiBoundary<T>({
  load,
  fallback,
  children,
}: {
  load: () => Promise<T>;
  fallback: React.ReactNode;
  children: (data: T) => React.ReactNode;
}) {
  let data: T;
  try {
    data = await load();
  } catch (e) {
    if (e instanceof ApiError) return <ApiFailure message={e.message}>{fallback}</ApiFailure>;
    throw e;
  }
  return <>{children(data)}</>;
}
