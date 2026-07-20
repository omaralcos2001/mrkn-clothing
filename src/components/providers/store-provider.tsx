"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { Product } from "@/data/types";

export interface CartItem {
  product: Product;
  size: string;
  color: string;
  qty: number;
}

interface Toast {
  id: number;
  message: string;
}

interface StoreContextValue {
  cart: CartItem[];
  addToCart: (product: Product, size: string, color: string, qty?: number) => void;
  removeFromCart: (slug: string, size: string, color: string) => void;
  updateQty: (slug: string, size: string, color: string, qty: number) => void;
  clearCart: () => void;
  cartCount: number;
  subtotal: number;
  wishlist: string[]; // product slugs
  toggleWishlist: (slug: string) => void;
  isWishlisted: (slug: string) => boolean;
  toasts: Toast[];
  toast: (message: string) => void;
  dismissToast: (id: number) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

let toastId = 0;

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);

  const toast = useCallback((message: string) => {
    const id = ++toastId;
    setToasts((t) => [...t, { id, message }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3500);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((t) => t.filter((x) => x.id !== id));
  }, []);

  const addToCart = useCallback(
    (product: Product, size: string, color: string, qty = 1) => {
      setCart((prev) => {
        const existing = prev.find(
          (i) => i.product.slug === product.slug && i.size === size && i.color === color
        );
        if (existing) {
          return prev.map((i) =>
            i === existing ? { ...i, qty: i.qty + qty } : i
          );
        }
        return [...prev, { product, size, color, qty }];
      });
      toast(`${product.name} added to cart`);
    },
    [toast]
  );

  const removeFromCart = useCallback((slug: string, size: string, color: string) => {
    setCart((prev) =>
      prev.filter((i) => !(i.product.slug === slug && i.size === size && i.color === color))
    );
  }, []);

  const updateQty = useCallback((slug: string, size: string, color: string, qty: number) => {
    setCart((prev) =>
      qty <= 0
        ? prev.filter((i) => !(i.product.slug === slug && i.size === size && i.color === color))
        : prev.map((i) =>
            i.product.slug === slug && i.size === size && i.color === color ? { ...i, qty } : i
          )
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (slug: string) => {
      setWishlist((prev) => {
        const has = prev.includes(slug);
        toast(has ? "Removed from wishlist" : "Added to wishlist");
        return has ? prev.filter((s) => s !== slug) : [...prev, slug];
      });
    },
    [toast]
  );

  const isWishlisted = useCallback((slug: string) => wishlist.includes(slug), [wishlist]);

  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.qty, 0), [cart]);
  const subtotal = useMemo(() => cart.reduce((s, i) => s + i.qty * i.product.price, 0), [cart]);

  const value = useMemo(
    () => ({
      cart, addToCart, removeFromCart, updateQty, clearCart, cartCount, subtotal,
      wishlist, toggleWishlist, isWishlisted,
      toasts, toast, dismissToast,
      searchOpen, setSearchOpen,
    }),
    [cart, addToCart, removeFromCart, updateQty, clearCart, cartCount, subtotal, wishlist, toggleWishlist, isWishlisted, toasts, toast, dismissToast, searchOpen]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
