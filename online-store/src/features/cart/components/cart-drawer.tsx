"use client";

import Image from "next/image";
import { Badge, Button, Drawer, EmptyState } from "@tanishraj/ui-kit";
import { centsToDollar, CURRENCY_SYMBOL } from "@/lib/money";
import { useAppSelector } from "@/store/hooks";
import {
  totalCartAmountSelector,
  totalCartQuantitySelector,
} from "../store/cartSlice";
import AddToCartButton from "./add-to-cart-button";
import { redirect } from "next/navigation";

type CartDrawerProps = {
  open: boolean;
  onClose: () => void;
};

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const cartItems = useAppSelector((state) => state.cart.items);
  const totalQuantity = useAppSelector(totalCartQuantitySelector);
  const totalAmount = useAppSelector(totalCartAmountSelector);
  const hasItems = cartItems.length > 0;

  return (
    <Drawer
      id="cart-drawer"
      open={open}
      onClose={onClose}
      placement="right"
      size="lg"
      closeLabel="Close cart"
      title={
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-semibold tracking-tight">Your cart</h2>
          <Badge variant="default" size="sm">
            {totalQuantity}
          </Badge>
        </div>
      }
      footer={
        hasItems ?
          <div className="w-full space-y-4">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-neutral-600">
                  Total amount
                </p>
                <p className="mt-1 text-sm text-neutral-600">
                  {totalQuantity} {totalQuantity === 1 ? "item" : "items"}
                </p>
              </div>
              <p className="text-2xl font-semibold tracking-tight tabular-nums">
                {CURRENCY_SYMBOL.USD}
                {centsToDollar(totalAmount)}
              </p>
            </div>
            <div className="space-y-2">
              <Button
                variant="primary"
                appearance="filled"
                fullWidth
                title="Checkout is not available yet"
                onClick={() => redirect("/checkout")}
              >
                Checkout ({totalQuantity}) · {CURRENCY_SYMBOL.USD}
                {centsToDollar(totalAmount)}
              </Button>
              <p className="text-center text-xs text-neutral-600">
                Checkout is not available yet.
              </p>
              <Button
                variant="info"
                appearance="outline"
                fullWidth
                onClick={onClose}
              >
                Continue shopping
              </Button>
            </div>
          </div>
        : undefined
      }
    >
      {hasItems ?
        <ul className="divide-y divide-neutral-200">
          {cartItems.map(({ product, quantity }) => (
            <li
              key={product.id}
              className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-4 py-5 first:pt-0 last:pb-0"
            >
              <div className="flex h-22 w-18 items-center justify-center overflow-hidden rounded-md bg-neutral-50">
                {product.image ?
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={72}
                    height={88}
                    sizes="72px"
                    className="h-full w-full object-contain"
                  />
                : <span className="px-2 text-center text-xs text-neutral-600">
                    No image
                  </span>
                }
              </div>
              <div className="min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <p className="font-medium leading-snug">{product.name}</p>
                  <p className="shrink-0 text-sm font-semibold tabular-nums">
                    {CURRENCY_SYMBOL[product.currency]}
                    {centsToDollar(product.price * quantity)}
                  </p>
                </div>
                <p className="mt-1 text-sm text-neutral-600">{product.color}</p>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <AddToCartButton product={product} />
                  <p className="text-xs text-neutral-600 tabular-nums">
                    {CURRENCY_SYMBOL[product.currency]}
                    {centsToDollar(product.price)} each
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      : <EmptyState
          title="Your cart is empty"
          description="Find something you love and add it here."
          actions={[
            {
              children: "Continue shopping",
              variant: "default",
              appearance: "outline",
              onClick: onClose,
            },
          ]}
        />
      }
    </Drawer>
  );
}
