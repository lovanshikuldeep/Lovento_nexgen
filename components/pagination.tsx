import Link from "next/link";
import type { PageMeta } from "@/lib/types";

export function Pagination({ meta, basePath, params = {} }: { meta: PageMeta; basePath: string; params?: Record<string, string> }) {
  if (meta.total_pages <= 1) return null;
  const href = (page: number) => {
    const q = new URLSearchParams({ ...params, page: String(page) });
    return `${basePath}?${q}`;
  };
  return (
    <nav aria-label="Pagination" className="mt-6 flex items-center justify-between text-sm">
      {meta.page > 1 ? <Link className="btn-secondary btn-sm" href={href(meta.page - 1)}>← Previous</Link> : <span />}
      <span className="text-ink-500">Page {meta.page} of {meta.total_pages}</span>
      {meta.page < meta.total_pages ? <Link className="btn-secondary btn-sm" href={href(meta.page + 1)}>Next →</Link> : <span />}
    </nav>
  );
}
