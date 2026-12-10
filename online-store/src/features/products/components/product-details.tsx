"use client";

import { useSearchParams } from "next/navigation";
import { CURRENCY_SYMBOL, centsToDollar } from "@/lib/money";
import type { Product, ProductVariant } from "@/features/products/types/product";
import AddToCartButton from "@/features/cart/components/add-to-cart-button";

export default function ProductDetails({ product }: { product: Product }) {
  const searchParams = useSearchParams();
  const requestedColor = searchParams.get("Color");
  const color =
    product.variants.some((variant) => variant.color === requestedColor) ?
      requestedColor
    : product.color;
  const variants = product.variants.filter(
    (variant) => variant.color === color,
  );
  const selectedVariant =
    variants.find((variant) => variant.size === searchParams.get("Size")) ??
    variants.find((variant) => variant.stock > 0) ??
    variants[0];
  const sizes = variants.filter((variant) => variant.size !== null);

  function selectVariant(variant: ProductVariant) {
    const url = new URL(window.location.href);
    url.searchParams.set("Color", variant.color);
    if (variant.size !== null) url.searchParams.set("Size", variant.size);
    else url.searchParams.delete("Size");
    window.history.pushState(null, "", url.href);
  }

  return (
    <section className="flex flex-col gap-5" aria-labelledby="product-name">
      <h1 id="product-name" className="text-4xl font-medium leading-tight">
        {product.name}aaaa
      </h1>
      <div className="flex flex-wrap items-baseline gap-4">
        <p className="text-3xl tabular-nums">
          {CURRENCY_SYMBOL[product.currency]}
          {centsToDollar(product.price)}
        </p>
        {(
          product.originalPrice !== null &&
          product.originalPrice > product.price
        ) ?
          <del className="text-xl text-gray-500">
            <span className="sr-only">Original price: </span>
            {CURRENCY_SYMBOL[product.currency]}
            {centsToDollar(product.originalPrice)}
          </del>
        : null}
      </div>

      <p className="text-gray-600">
        Color: <span className="font-medium text-gray-950">{color}</span>
      </p>

      {sizes.length > 0 ?
        <fieldset>
          <legend className="mb-3 text-gray-600">Size</legend>
          <div className="flex flex-wrap gap-3">
            {sizes.map((variant) => (
              <button
                key={variant.id}
                type="button"
                aria-pressed={selectedVariant?.id === variant.id}
                disabled={variant.stock === 0}
                onClick={() => selectVariant(variant)}
                className={`min-h-14 min-w-16 rounded-xl border px-5 py-3 focus-visible:outline-2 focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:text-gray-400 ${selectedVariant?.id === variant.id ? "border-gray-950 bg-gray-50" : "border-gray-300 hover:border-gray-950"} ${variant.stock === 0 ? "line-through" : ""}`}
              >
                {variant.size}
                {variant.stock === 0 ?
                  <span className="sr-only"> — out of stock</span>
                : null}
              </button>
            ))}
          </div>
        </fieldset>
      : null}

      <p role="status" className="text-sm text-gray-600">
        {selectedVariant && selectedVariant.stock > 0 ?
          `${selectedVariant.stock} in stock`
        : "Out of stock"}
      </p>

      <div className="flex flex-start">
        <AddToCartButton product={product} />
      </div>
    </section>
  );
}
