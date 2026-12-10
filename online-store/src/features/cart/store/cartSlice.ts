import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "@/features/products/types/product";

type CartItem = {
  product: Product;
  quantity: number;
};

type CartState = {
  items: CartItem[];
};

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<Product>) {
      const item = state.items.find(
        (item) => item.product.id === action.payload.id,
      );

      if (item) {
        item.quantity += 1;
      } else {
        state.items.push({
          product: action.payload,
          quantity: 1,
        });
      }
    },
    removeItem(state, action: PayloadAction<Product["id"]>) {
      const itemIndex = state.items.findIndex(
        (item) => item.product.id === action.payload,
      );

      if (itemIndex === -1) {
        return;
      }
      if (state.items[itemIndex].quantity > 1) {
        state.items[itemIndex].quantity -= 1;
      } else {
        state.items.splice(itemIndex, 1);
      }
    },
  },
  selectors: {
    cartItemQuantity: (state, productId: Product["id"]) => {
      return (
        state.items.find((item) => item.product.id === productId)?.quantity ?? 0
      );
    },
    totalCartQuantitySelector: (state) => {
      return state.items.reduce((total, item) => total + item.quantity, 0);
    },
    totalCartAmountSelector: (state) => {
      return state.items.reduce(
        (total, { product, quantity }) => total + product.price * quantity,
        0,
      );
    },
  },
});

export const { addItem, removeItem } = cartSlice.actions;
export const {
  cartItemQuantity,
  totalCartQuantitySelector,
  totalCartAmountSelector,
} = cartSlice.selectors;
export default cartSlice.reducer;
