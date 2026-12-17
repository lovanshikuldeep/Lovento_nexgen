"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { bulkStep } from "@/lib/cart-helpers";
import { formatPrice, formatWeight, priceForGrams } from "@/lib/format";
import type { Product } from "@/lib/types";

const PRESETS = [1000, 5000, 10000, 25000, 50000];

export function AddToCart({ product }: { product: Product }) {
  const { add } = useCart();
  const { min_order_grams: min, step_grams: step } = product;
  const inc = bulkStep(step);

  const isValid = (g: number) => Number.isFinite(g) && g >= min && (g - min) % step === 0;
  const snap = (g: number) => (Number.isFinite(g) ? min + Math.ceil((Math.max(min, g) - min) / step) * step : min);

  const initial = isValid(5000) ? 5000 : min;
  const [text, setText] = useState(String(initial / 1000));
  const [added, setAdded] = useState(false);

  const grams = Math.round(parseFloat(text) * 1000);
  const valid = isValid(grams);
  const presets = [min, ...PRESETS].filter((g, i, a) => isValid(g) && a.indexOf(g) === i);
  const unavailable = !product.in_stock;

  function setGrams(next: number) {
    setAdded(false);
    setText(String(snap(next) / 1000));
  }

  return (
    <div className="space-y-5">
      <div>
        <label htmlFor="qty-kg" className="label">Quantity (kg)</label>
        <div className="flex items-stretch gap-2">
          <button
            type="button"
            onClick={() => setGrams((valid ? grams : min) - inc)}
            disabled={!valid || grams <= min}
            className="btn-secondary w-11 px-0 text-lg"
            aria-label={`Decrease by ${formatWeight(inc)}`}
          >
            −
          </button>
          <input
            id="qty-kg"
            type="number"
            inputMode="decimal"
            min={min / 1000}
            step={step / 1000}
            value={text}
            onChange={(e) => {
              setAdded(false);
              setText(e.target.value);
            }}
            onBlur={() => setGrams(grams)}
            aria-invalid={!valid}
            className="input text-center text-base font-semibold tabular-nums"
          />
          <button
            type="button"
            onClick={() => setGrams((valid ? grams : min) + inc)}
            className="btn-secondary w-11 px-0 text-lg"
            aria-label={`Increase by ${formatWeight(inc)}`}
          >
            +
          </button>
        </div>
        <p className="mt-1.5 text-xs text-ink-500">
          Minimum {formatWeight(min)}, in steps of {formatWeight(step)}.
        </p>
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Quick quantity">
        {presets.map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => setGrams(g)}
            aria-pressed={valid && grams === g}
            className={`rounded-md border px-3 py-1.5 text-sm font-medium transition ${
              valid && grams === g
                ? "border-brand-600 bg-brand-50 text-brand-800"
                : "border-ink-200 bg-white text-ink-700 hover:border-ink-300"
            }`}
          >
            {formatWeight(g)}
          </button>
        ))}
      </div>

      <div className="flex items-baseline justify-between border-t border-ink-100 pt-4">
        <span className="text-sm text-ink-500">Estimated total</span>
        <output className="text-2xl font-semibold tabular-nums text-ink-900" aria-live="polite">
          {valid ? formatPrice(priceForGrams(product.price_per_kg_paise, grams)) : "-"}
        </output>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={unavailable || !valid}
          onClick={() => {
            add(product.id, grams);
            setAdded(true);
          }}
          className="btn-primary btn-lg flex-1 sm:flex-none"
        >
          {unavailable ? "Currently out of stock" : "Add to cart"}
        </button>
        {added && (
          <Link href="/cart" className="text-sm font-semibold text-brand-700 underline underline-offset-4" role="status">
            ✓ Added. View cart
          </Link>
        )}
      </div>
    </div>
  );
}
