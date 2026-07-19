import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { CartItem } from '../types';

type CartContextValue = {
  items: CartItem[];
  isOpen: boolean;
  count: number;
  total: number;
  add: (item: CartItem) => void;
  remove: (product_id: string, color_name: string) => void;
  setQty: (product_id: string, color_name: string, qty: number) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
  toggle: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setOpen] = useState(false);

  const add: CartContextValue['add'] = (item) => {
    setItems((prev) => {
      const idx = prev.findIndex(
        (p) => p.product_id === item.product_id && p.color_name === item.color_name,
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + item.qty };
        return next;
      }
      return [...prev, item];
    });
    setOpen(true);
  };

  const remove: CartContextValue['remove'] = (product_id, color_name) =>
    setItems((prev) =>
      prev.filter((p) => !(p.product_id === product_id && p.color_name === color_name)),
    );

  const setQty: CartContextValue['setQty'] = (product_id, color_name, qty) =>
    setItems((prev) =>
      prev.map((p) =>
        p.product_id === product_id && p.color_name === color_name
          ? { ...p, qty: Math.max(1, qty) }
          : p,
      ),
    );

  const clear = () => setItems([]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      isOpen,
      count: items.reduce((s, i) => s + i.qty, 0),
      total: items.reduce((s, i) => s + i.qty * i.unit_price, 0),
      add,
      remove,
      setQty,
      clear,
      open: () => setOpen(true),
      close: () => setOpen(false),
      toggle: () => setOpen((v) => !v),
    }),
    [items, isOpen],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
