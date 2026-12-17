"use client";

import { useSyncExternalStore } from "react";

/**
 * Browser-side cart. Only product ids + grams are stored; names and prices are always
 * joined from fresh catalogue data, and the API re-prices everything at checkout.
 */
export type CartLine = { productId: number; grams: number };

const KEY = "lv_cart_v1";
const EMPTY: CartLine[] = [];

let cached: { raw: string | null; lines: CartLine[] } = { raw: null, lines: EMPTY };
const listeners = new Set<() => void>();

function read(): CartLine[] {
  if (typeof window === "undefined") return EMPTY;
  const raw = window.localStorage.getItem(KEY);
  if (raw === cached.raw) return cached.lines; // keep a stable reference between renders
  let lines: CartLine[] = EMPTY;
  try {
    const parsed = JSON.parse(raw ?? "[]");
    if (Array.isArray(parsed)) {
      lines = parsed.filter(
        (l): l is CartLine => Number.isInteger(l?.productId) && Number.isInteger(l?.grams) && l.grams > 0,
      );
    }
  } catch {
    /* corrupted storage: start with an empty cart */
  }
  cached = { raw, lines };
  return lines;
}

function write(lines: CartLine[]) {
  window.localStorage.setItem(KEY, JSON.stringify(lines));
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => e.key === KEY && cb(); // other tabs
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function useCart() {
  const lines = useSyncExternalStore(subscribe, read, () => EMPTY);
  return {
    lines,
    count: lines.length,
    add(productId: number, grams: number) {
      const cur = read();
      const existing = cur.find((l) => l.productId === productId);
      write(
        existing
          ? cur.map((l) => (l.productId === productId ? { ...l, grams: l.grams + grams } : l))
          : [...cur, { productId, grams }],
      );
    },
    set(productId: number, grams: number) {
      write(read().map((l) => (l.productId === productId ? { ...l, grams } : l)));
    },
    remove(productId: number) {
      write(read().filter((l) => l.productId !== productId));
    },
    clear() {
      write([]);
    },
  };
}

/** Whether the first client render has happened (avoids hydration mismatches for cart-dependent UI). */
export function useHydrated() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}
