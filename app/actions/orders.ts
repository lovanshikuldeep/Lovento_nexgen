"use server";

import { redirect } from "next/navigation";
import { ApiError } from "@/lib/api";
import { authedApi } from "@/lib/auth";
import type { Order } from "@/lib/types";
import { formValues, type FormState } from "./state";

const SHIPPING_FIELDS = ["shipping_name", "phone", "address_line", "city", "state", "pincode", "notes"];

export async function placeOrder(_prev: FormState, fd: FormData): Promise<FormState> {
  const values = formValues(fd, SHIPPING_FIELDS);

  let items: { product_id: number; grams: number }[];
  try {
    items = JSON.parse(String(fd.get("items") ?? "[]"));
  } catch {
    return { error: "Your cart could not be read. Please refresh and try again.", values };
  }
  if (!Array.isArray(items) || items.length === 0) {
    return { error: "Your cart is empty.", values };
  }

  let order: Order;
  try {
    ({ order } = await authedApi<{ order: Order }>("/orders", {
      method: "POST",
      json: { order: { ...values, payment_method: "cod", items } },
    }));
  } catch (e) {
    if (e instanceof ApiError) {
      const itemErrors = Object.values((e.details?.items as Record<string, string>) ?? {});
      return {
        error: itemErrors.length ? itemErrors.join(" ") : e.message,
        fieldErrors: e.fieldErrors,
        values,
      };
    }
    throw e;
  }
  // The confirmation page clears the (browser-side) cart.
  redirect(`/orders/${order.number}?placed=1`);
}

export async function cancelOrder(number: string): Promise<FormState> {
  try {
    await authedApi(`/orders/${encodeURIComponent(number)}/cancel`, { method: "POST" });
  } catch (e) {
    if (e instanceof ApiError) return { error: e.message };
    throw e;
  }
  redirect(`/orders/${number}`);
}
