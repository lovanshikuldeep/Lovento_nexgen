import type { Metadata } from "next";
import { ProductForm } from "@/components/admin/product-form";

export const metadata: Metadata = { title: "New product" };

export default function NewProductPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold text-ink-900">New product</h1>
      <ProductForm />
    </div>
  );
}
