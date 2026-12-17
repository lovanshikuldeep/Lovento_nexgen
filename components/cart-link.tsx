"use client";

import Link from "next/link";
import { useCart, useHydrated } from "@/lib/cart";

export function CartLink() {
  const { count } = useCart();
  const hydrated = useHydrated();
  const n = hydrated ? count : 0;
  return (
    <Link
      href="/cart"
      className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg text-ink-700 transition hover:bg-ink-100"
      aria-label={n ? `Cart, ${n} item${n === 1 ? "" : "s"}` : "Cart"}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.5L20 8H6.2" />
        <circle cx="9.5" cy="20" r="1.2" />
        <circle cx="17" cy="20" r="1.2" />
      </svg>
      {n > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-600 px-1 text-[11px] font-bold text-white">
          {n}
        </span>
      )}
    </Link>
  );
}
