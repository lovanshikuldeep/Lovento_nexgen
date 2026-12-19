"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const STORAGE_KEY = "lv_under_process_dismissed";
const WHATSAPP_NUMBER = "8931666264";
const WHATSAPP_URL = `https://wa.me/91${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi Lovento, I would like to place an order.",
)}`;

const emptySubscribe = () => () => {};

function getInitialOpen() {
  try {
    return !window.sessionStorage.getItem(STORAGE_KEY);
  } catch {
    return true;
  }
}

/**
 * Temporary notice shown to visitors while the website is still under process.
 * To remove later: delete this file and remove <UnderProcessModal /> from app/layout.tsx.
 */
export function UnderProcessModal() {
  const shouldShow = useSyncExternalStore(emptySubscribe, getInitialOpen, () => false);
  const [dismissed, setDismissed] = useState(false);
  const open = shouldShow && !dismissed;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function dismiss() {
    setDismissed(true);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore storage errors */
    }
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="under-process-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) dismiss();
      }}
    >
      <div className="relative w-full max-w-md rounded-2xl border border-ink-200 bg-white p-6 shadow-xl sm:p-8">
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close notice"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg text-xl leading-none text-ink-500 transition hover:bg-ink-100 hover:text-ink-900"
        >
          ×
        </button>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-500" aria-hidden="true" />
          Website under process
        </span>

        <h2 id="under-process-title" className="mt-4 text-2xl font-semibold text-ink-900">
          We&apos;re completing the site soon
        </h2>

        <p className="mt-2.5 text-sm leading-relaxed text-ink-600">
          This website is currently under process and will be complete soon. If you want to order something, please
          order directly on WhatsApp.
        </p>

        <div className="mt-5 rounded-xl border border-brand-200 bg-brand-50/70 px-4 py-3">
          <p className="text-xs font-medium uppercase tracking-wider text-brand-700">Order on WhatsApp</p>
          <p className="mt-0.5 text-lg font-semibold tabular-nums text-brand-900">{WHATSAPP_NUMBER}</p>
        </div>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary flex-1"
          >
            Order on WhatsApp
          </a>
          <button type="button" onClick={dismiss} className="btn-secondary">
            Continue browsing
          </button>
        </div>
      </div>
    </div>
  );
}
