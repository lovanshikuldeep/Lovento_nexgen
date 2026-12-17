"use client";

import { useEffect } from "react";
import { useCart } from "@/lib/cart";

/** Empties the browser cart once an order has been placed. */
export function ClearCart() {
  const { clear } = useCart();
  useEffect(() => {
    clear();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}
