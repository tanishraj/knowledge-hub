"use client";

import { useState } from "react";
import { Badge, Button } from "@tanishraj/ui-kit";
import { useAppSelector } from "@/store/hooks";
import { totalCartQuantitySelector } from "../store/cartSlice";
import CartDrawer from "./cart-drawer";

export default function CartStatus() {
  const [isOpen, setIsOpen] = useState(false);
  const totalQuantity = useAppSelector(totalCartQuantitySelector);
  const closeCart = () => setIsOpen(false);

  return (
    <>
      <Button
        variant="default"
        appearance="ghost"
        aria-label={`Open cart, ${totalQuantity} ${totalQuantity === 1 ? "item" : "items"}`}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls="cart-drawer"
        onClick={() => setIsOpen(true)}
      >
        <span className="flex items-center gap-2">
          <span>Cart</span>
          <Badge variant="default" size="sm">
            {totalQuantity}
          </Badge>
        </span>
      </Button>
      <span className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {totalQuantity} {totalQuantity === 1 ? "item" : "items"} in your cart
      </span>
      <CartDrawer open={isOpen} onClose={closeCart} />
    </>
  );
}
