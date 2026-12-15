"use client";

import { createContext, type ReactNode, useContext, useEffect, useMemo, useReducer, useState } from "react";
import { type Cart, type CartAction, cartReducer, emptyCart, parseSaved } from "./cart";

const KEY = "curlew-cart";

interface Value { cart: Cart; ready: boolean; dispatch: (action: CartAction) => void }
const CartContext = createContext<Value | null>(null);

/**
 * One source of truth for the cart. It is read from localStorage only after the first render,
 * so the prerendered HTML and the browser always agree and React has nothing to repair.
 */
export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, dispatch] = useReducer(cartReducer, emptyCart);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const load = () => dispatch({ type: "load", lines: parseSaved(localStorage.getItem(KEY)) });
    load();
    setReady(true);
    // Keeps two open tabs in step.
    const onStorage = (e: StorageEvent) => { if (e.key === KEY) load(); };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const next = JSON.stringify(cart.lines);
    if (next !== localStorage.getItem(KEY)) localStorage.setItem(KEY, next);
  }, [cart, ready]);

  const value = useMemo(() => ({ cart, ready, dispatch }), [cart, ready]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart needs CartProvider");
  return value;
}
