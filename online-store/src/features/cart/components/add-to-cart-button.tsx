"use client";

import { Button } from "@tanishraj/ui-kit";
import {
  addItem,
  cartItemQuantity,
  removeItem,
} from "@/features/cart/store/cartSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import type { Product } from "@/features/products/types/product";

export default function AddToCartButton({ product }: { product: Product }) {
  const dispatch = useAppDispatch();
  const quantity = useAppSelector((state) =>
    cartItemQuantity(state, product.id),
  );

  return (
    <div
      className="flex items-center gap-2"
      role="group"
      aria-label={`Quantity of ${product.name}`}
    >
      <Button
        variant="default"
        appearance="outline"
        size="sm"
        aria-label={`Decrease quantity of ${product.name}`}
        disabled={quantity === 0}
        onClick={() => dispatch(removeItem(product.id))}
      >
        −
      </Button>
      <span
        className="min-w-6 text-center tabular-nums"
        aria-label={`Quantity of ${product.name}`}
      >
        {quantity}
      </span>
      <Button
        variant="default"
        appearance="outline"
        size="sm"
        aria-label={`Add ${product.name} to cart`}
        onClick={() => dispatch(addItem(product))}
      >
        +
      </Button>
    </div>
  );
}
