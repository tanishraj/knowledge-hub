"use client";

import { store as reduxStore } from "@/store/store";
import { ReactNode, useState } from "react";
import { Provider } from "react-redux";

export interface StoreProviderProps {
  children: ReactNode;
}

export default function StoreProvider({ children }: StoreProviderProps) {
  const [store] = useState(reduxStore);

  return <Provider store={store}>{children}</Provider>;
}
