import { STATUS_LABELS } from "@/lib/format";

const STYLES: Record<string, { badge: string; dot: string }> = {
  pending: { badge: "bg-amber-50 text-amber-800 ring-amber-200", dot: "bg-amber-500" },
  confirmed: { badge: "bg-sky-50 text-sky-800 ring-sky-200", dot: "bg-sky-500" },
  out_for_delivery: { badge: "bg-indigo-50 text-indigo-800 ring-indigo-200", dot: "bg-indigo-500" },
  delivered: { badge: "bg-brand-50 text-brand-800 ring-brand-200", dot: "bg-brand-500" },
  cancelled: { badge: "bg-ink-100 text-ink-700 ring-ink-200", dot: "bg-ink-400" },
};
const FALLBACK = { badge: "bg-ink-100 text-ink-700 ring-ink-200", dot: "bg-ink-400" };

export function StatusBadge({ status }: { status: string }) {
  const s = STYLES[status] ?? FALLBACK;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${s.badge}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} aria-hidden="true" />
      {STATUS_LABELS[status] ?? status}
    </span>
  );
}
