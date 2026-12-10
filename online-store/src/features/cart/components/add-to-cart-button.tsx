"use client";

import { addItem, removeItem } from "@/features/cart/store/cartSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import type { Product } from "@/features/products/types/product";

export default function AddToCartButton({ product }: { product: Product }) {
  const dispatch = useAppDispatch();

  const quantity = useAppSelector(
    (state) =>
      state.cart.items.find(
        (item) => String(item.product.id) === String(product.id),
      )?.quantity ?? 0,
  );

  const buttonClass =
    "h-10 w-10 rounded-full cursor-pointer hover:bg-gray-700 " +
    "focus-visible:outline-2 focus-visible:outline-offset-2 " +
    "disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div className="flex items-center rounded-full bg-gray-800 text-white">
      <button
        type="button"
        aria-label={`Decrease quantity of ${product.name}`}
        disabled={quantity === 0}
        onClick={() => dispatch(removeItem(product.id))}
        className={buttonClass}
      >
        −
      </button>

      <span
        className="min-w-6 text-center tabular-nums"
        aria-label={`Quantity of ${product.name}`}
      >
        {quantity}
      </span>

      <button
        type="button"
        aria-label={`Add ${product.name} to cart`}
        onClick={() => dispatch(addItem(product))}
        className={buttonClass}
      >
        +
      </button>
    </div>
  );
}
