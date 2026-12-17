"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { FormState } from "@/app/actions/state";

type ToastKind = "error" | "success" | "info";

export type ToastInput = {
  message: string;
  kind?: ToastKind;
  /** Optional button, e.g. "Retry". */
  action?: { label: string; onClick: () => void };
  /** Milliseconds before it disappears (default 6000). */
  duration?: number;
};

type ToastItem = ToastInput & { id: number; kind: ToastKind };

const ToastContext = createContext<{ toast: (t: ToastInput) => void } | null>(null);

const STYLES: Record<ToastKind, string> = {
  error: "border-red-200 bg-red-50 text-red-800",
  success: "border-brand-200 bg-brand-50 text-brand-800",
  info: "border-ink-200 bg-white text-ink-800",
};

const ICONS: Record<ToastKind, string> = { error: "!", success: "✓", info: "i" };

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const nextId = useRef(1);
  // Mirrors `items` so identical messages (e.g. several widgets failing for the same reason)
  // collapse into a single toast.
  const visible = useRef(new Set<string>());
  const timers = useRef(new Map<number, ReturnType<typeof setTimeout>>());

  const dismiss = useCallback((id: number, message?: string) => {
    clearTimeout(timers.current.get(id));
    timers.current.delete(id);
    if (message !== undefined) visible.current.delete(message);
    setItems((cur) => cur.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback(
    (input: ToastInput) => {
      if (!input.message || visible.current.has(input.message)) return;
      const id = nextId.current++;
      visible.current.add(input.message);
      setItems((cur) => [...cur.slice(-3), { ...input, id, kind: input.kind ?? "info" }]);
      timers.current.set(
        id,
        setTimeout(() => dismiss(id, input.message), input.duration ?? 6000),
      );
    },
    [dismiss],
  );

  useEffect(() => {
    const t = timers.current;
    return () => t.forEach(clearTimeout);
  }, []);

  const value = useMemo(() => ({ toast }), [toast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        className="pointer-events-none fixed inset-x-0 bottom-0 z-[100] flex flex-col items-center gap-2 p-4 sm:items-end sm:p-6"
        aria-live="polite"
        aria-atomic="false"
      >
        {items.map((t) => (
          <div
            key={t.id}
            role={t.kind === "error" ? "alert" : "status"}
            className={`pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-xl border px-4 py-3 text-sm shadow-lg ${STYLES[t.kind]}`}
          >
            <span
              aria-hidden="true"
              className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-current/15 text-xs font-bold"
            >
              {ICONS[t.kind]}
            </span>
            <p className="min-w-0 flex-1 break-words">{t.message}</p>
            {t.action && (
              <button
                type="button"
                onClick={() => {
                  t.action?.onClick();
                  dismiss(t.id, t.message);
                }}
                className="shrink-0 font-semibold underline underline-offset-4"
              >
                {t.action.label}
              </button>
            )}
            <button
              type="button"
              onClick={() => dismiss(t.id, t.message)}
              aria-label="Dismiss notification"
              className="-mr-1 shrink-0 rounded-full px-1.5 text-lg leading-none opacity-60 hover:opacity-100"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
}

/**
 * Shows a server action's result as a toast: `error` as a red toast, `ok` + `message` as a green one.
 * Pass `inlineFieldErrors` to keep the message inline (and skip the toast) when field errors explain it.
 */
export function useActionToast(state: FormState, { inlineFieldErrors = false }: { inlineFieldErrors?: boolean } = {}) {
  const { toast } = useToast();
  useEffect(() => {
    if (state.error) {
      if (inlineFieldErrors && Object.keys(state.fieldErrors ?? {}).length > 0) return;
      toast({ kind: "error", message: state.error });
    } else if (state.ok && state.message) {
      toast({ kind: "success", message: state.message });
    }
  }, [state, toast, inlineFieldErrors]);
}
