"use client";

import { useActionState, useState } from "react";
import { saveProduct } from "@/app/actions/admin";
import type { Product } from "@/lib/types";
import { Field, FormAlert, SubmitButton } from "../form-bits";
import { useActionToast } from "../toast";
import { ProductArt } from "../product-art";

export function ProductForm({ product, created }: { product?: Product; created?: boolean }) {
  const [state, action] = useActionState(saveProduct.bind(null, product?.id ?? null), {});
  useActionToast(state);
  const [preview, setPreview] = useState<string | null>(null);

  const v = state.values;
  const fe = state.fieldErrors ?? {};
  const current = preview ?? product?.image_url ?? null;
  const rupees = product ? String(product.price_per_kg_paise / 100) : "";

  return (
    <form action={action} className="grid gap-8 xl:grid-cols-[1fr_20rem]">
      <div className="card space-y-5 p-6">
        {created && !state.ok && <FormAlert ok message="Product created. Add a photo below if you haven't yet." />}

        <Field label="Name" name="name" error={fe.name}>
          {(p) => <input {...p} name="name" required maxLength={120} defaultValue={v?.name ?? product?.name} className="input" />}
        </Field>
        <Field label="Short tagline" name="tagline" error={fe.tagline}>
          {(p) => <input {...p} name="tagline" maxLength={160} defaultValue={v?.tagline ?? product?.tagline ?? ""} className="input" />}
        </Field>
        <Field label="Description" name="description" error={fe.description}>
          {(p) => <textarea {...p} name="description" rows={6} defaultValue={v?.description ?? product?.description ?? ""} className="input" />}
        </Field>

        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Rate per kg (₹)" name="price" error={fe.price} hint="e.g. 320 or 320.50">
            {(p) => <input {...p} name="price" required inputMode="decimal" defaultValue={v?.price ?? rupees} className="input" />}
          </Field>
          <Field label="Minimum order (g)" name="min_order_grams" error={fe.min_order_grams}>
            {(p) => <input {...p} name="min_order_grams" type="number" required min={1} step={1} defaultValue={v?.min_order_grams ?? product?.min_order_grams ?? 200} className="input" />}
          </Field>
          <Field label="Step (g)" name="step_grams" error={fe.step_grams} hint="Quantity increment">
            {(p) => <input {...p} name="step_grams" type="number" required min={1} step={1} defaultValue={v?.step_grams ?? product?.step_grams ?? 50} className="input" />}
          </Field>
        </div>

        <Field label="Display order" name="position" error={fe.position} hint="Lower numbers appear first">
          {(p) => <input {...p} name="position" type="number" defaultValue={v?.position ?? product?.position ?? 0} className="input max-w-32" />}
        </Field>

        <div className="flex flex-wrap gap-6">
          <label className="flex items-center gap-2 text-sm font-medium">
            <input type="checkbox" name="active" defaultChecked={v ? Boolean(v.active) : (product?.active ?? true)} className="h-4 w-4 rounded accent-brand-600" />
            Listed on the shop
          </label>
          <label className="flex items-center gap-2 text-sm font-medium">
            <input type="checkbox" name="in_stock" defaultChecked={v ? Boolean(v.in_stock) : (product?.in_stock ?? true)} className="h-4 w-4 rounded accent-brand-600" />
            In stock
          </label>
        </div>

        <div className="flex gap-3 pt-2">
          <SubmitButton pendingText="Saving…">{product ? "Save changes" : "Create product"}</SubmitButton>
        </div>
      </div>

      <div className="card h-fit space-y-4 p-6">
        <h2 className="text-lg font-semibold">Product image</h2>
        <div className="relative aspect-square overflow-hidden rounded-xl border border-ink-200 bg-ink-100">
          {current ? (
            // eslint-disable-next-line @next/next/no-img-element -- local blob preview / API image
            <img src={current} alt="" className="h-full w-full object-cover" />
          ) : (
            <ProductArt name={product?.name ?? "Product"} className="h-full w-full" />
          )}
        </div>
        <Field label="Upload new photo" name="image" error={fe.image} hint="JPG, PNG or WebP, up to 5 MB">
          {(p) => (
            <input
              {...p}
              name="image"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="block w-full text-sm file:mr-3 file:rounded-md file:border-0 file:bg-brand-100 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-brand-700 hover:file:bg-brand-200"
              onChange={(e) => {
                const f = e.target.files?.[0];
                setPreview((old) => {
                  if (old) URL.revokeObjectURL(old);
                  return f ? URL.createObjectURL(f) : null;
                });
              }}
            />
          )}
        </Field>
        {product && (
          <a href={`/products/${product.slug}`} target="_blank" rel="noreferrer" className="block text-center text-sm font-semibold text-brand-700 underline underline-offset-4">
            View on storefront ↗
          </a>
        )}
      </div>
    </form>
  );
}
