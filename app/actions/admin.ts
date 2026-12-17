"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { ApiError } from "@/lib/api";
import { authedApi, requireAdmin } from "@/lib/auth";
import { ORDER_STATUSES, type OrderStatus, type Product, type Role } from "@/lib/types";
import { rupeesToPaise } from "@/lib/format";
import { formValues, type FormState } from "./state";

const FIELDS = ["name", "tagline", "description", "price", "min_order_grams", "step_grams", "position"];

/** Turns an API outage while checking the admin session into a form error instead of a crash. */
async function adminGuard(): Promise<FormState | null> {
  try {
    await requireAdmin();
    return null;
  } catch (e) {
    if (e instanceof ApiError) return { error: e.message };
    throw e;
  }
}

/** Create (id = null) or update a product, including its rate and image. */
export async function saveProduct(id: number | null, _prev: FormState, fd: FormData): Promise<FormState> {
  const denied = await adminGuard();
  if (denied) return denied;
  const values: Record<string, string> = { ...formValues(fd, FIELDS), active: fd.get("active") ? "on" : "", in_stock: fd.get("in_stock") ? "on" : "" };

  const paise = rupeesToPaise(values.price);
  if (paise === null) {
    return { fieldErrors: { price: "Enter a valid rate, e.g. 320 or 320.50" }, values };
  }

  const body = new FormData();
  body.set("product[name]", values.name);
  body.set("product[tagline]", values.tagline);
  body.set("product[description]", values.description);
  body.set("product[price_per_kg_paise]", String(paise));
  body.set("product[min_order_grams]", values.min_order_grams);
  body.set("product[step_grams]", values.step_grams);
  body.set("product[position]", values.position || "0");
  body.set("product[active]", String(Boolean(values.active)));
  body.set("product[in_stock]", String(Boolean(values.in_stock)));
  const image = fd.get("image");
  if (image instanceof File && image.size > 0) {
    if (image.size > 5 * 1024 * 1024) return { fieldErrors: { image: "Image must be smaller than 5 MB" }, values };
    body.set("product[image]", image);
  }

  let product: Product;
  try {
    ({ product } = await authedApi<{ product: Product }>(id ? `/admin/products/${id}` : "/admin/products", {
      method: id ? "PATCH" : "POST",
      form: body,
    }));
  } catch (e) {
    if (e instanceof ApiError) {
      // Rails reports the rate as price_per_kg_paise; show it under our "price" input.
      const fe = e.fieldErrors;
      if (fe.price_per_kg_paise) fe.price = fe.price_per_kg_paise;
      return { error: e.message, fieldErrors: fe, values };
    }
    throw e;
  }

  // The storefront is rendered per request, so only the admin views need refreshing.
  revalidatePath("/admin/products");

  if (!id) redirect(`/admin/products/${product.id}?created=1`);
  return { ok: true, message: "Product saved. Changes are live on the storefront.", values };
}

export async function updateOrderStatus(number: string, _prev: FormState, formData: FormData): Promise<FormState> {
  const denied = await adminGuard();
  if (denied) return denied;
  const status = String(formData.get("status"));
  if (!ORDER_STATUSES.includes(status as OrderStatus)) return { error: "Choose a valid status." };
  try {
    await authedApi(`/admin/orders/${encodeURIComponent(number)}`, {
      method: "PATCH",
      json: { order: { status } },
    });
  } catch (e) {
    if (e instanceof ApiError) return { error: e.message };
    throw e;
  }
  revalidatePath("/admin/orders");
  revalidatePath(`/admin/orders/${number}`);
  revalidatePath("/admin");
  return { ok: true, message: `Order ${number} updated.` };
}

export async function updateUserRole(userId: number, role: Role): Promise<FormState> {
  const denied = await adminGuard();
  if (denied) return denied;
  try {
    await authedApi(`/admin/users/${userId}`, { method: "PATCH", json: { user: { role } } });
  } catch (e) {
    if (e instanceof ApiError) return { error: e.message }; // e.g. cannot change own role
    throw e;
  }
  revalidatePath("/admin/users");
  return { ok: true, message: "User role updated." };
}
