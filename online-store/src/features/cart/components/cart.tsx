"use client";

import { useAppSelector } from "@/store/hooks";
import CartDrawer from "./cart-drawer";

export default function CartStatus() {
  const totalQuantity = useAppSelector((state) =>
    state.cart.items.reduce((total, item) => total + item.quantity, 0),
  );

  return (
    <div
      className="flex items-center gap-2"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <span aria-hidden="true">🛒</span>
      <span className="sr-only">Cart items:</span>
      <span className="rounded-full bg-gray-800 px-2 text-sm text-white">
        {totalQuantity}
      </span>

      <CartDrawer />
    </div>
  );
}
