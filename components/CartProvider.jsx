"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProduct } from "@/lib/products";
import { SHIPPING } from "@/lib/config";

const STORAGE_KEY = "gorras-cart-v1";
const CartContext = createContext(null);

const keyOf = (i) => `${i.slug}|${i.color}|${i.size}`;
const clampQty = (n) => Math.max(1, Math.min(99, Math.trunc(Number(n)) || 1));

function sanitize(list) {
  const map = new Map();
  for (const i of list) {
    if (!i || typeof i.slug !== "string" || typeof i.color !== "string" || typeof i.size !== "string") continue;
    const p = getProduct(i.slug);
    if (!p || !p.colores.some((c) => c.nombre === i.color) || !p.tallas.includes(i.size)) continue;
    const qty = Math.trunc(Number(i.qty));
    if (!Number.isFinite(qty)) continue;
    const item = { slug: i.slug, color: i.color, size: i.size, qty: clampQty(qty) };
    const k = keyOf(item);
    const prev = map.get(k);
    map.set(k, prev ? { ...prev, qty: clampQty(prev.qty + item.qty) } : item);
  }
  return [...map.values()];
}

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);

  // Leer localStorage solo en el cliente, tras la hidratación.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setItems(sanitize(parsed));
        }
      }
    } catch {
      /* ignorar datos corruptos */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* almacenamiento no disponible */
    }
  }, [items, ready]);

  const addItem = useCallback((item) => {
    setItems((prev) => {
      const k = keyOf(item);
      const found = prev.find((i) => keyOf(i) === k);
      if (found) return prev.map((i) => (keyOf(i) === k ? { ...i, qty: clampQty(i.qty + clampQty(item.qty)) } : i));
      return [...prev, { ...item, qty: clampQty(item.qty) }];
    });
  }, []);

  const setQty = useCallback((k, qty) => {
    setItems((prev) =>
      Math.trunc(qty) <= 0 ? prev.filter((i) => keyOf(i) !== k) : prev.map((i) => (keyOf(i) === k ? { ...i, qty: clampQty(qty) } : i))
    );
  }, []);

  const removeItem = useCallback((k) => setItems((prev) => prev.filter((i) => keyOf(i) !== k)), []);
  const clear = useCallback(() => setItems([]), []);

  const value = useMemo(() => {
    const lines = items.map((i) => {
      const product = getProduct(i.slug);
      return { ...i, key: keyOf(i), product, total: product.precio * i.qty };
    });
    const count = lines.reduce((s, l) => s + l.qty, 0);
    const subtotal = lines.reduce((s, l) => s + l.total, 0);
    const shipping = subtotal === 0 || subtotal >= SHIPPING.freeFrom ? 0 : SHIPPING.cost;
    return { lines, count, subtotal, shipping, total: subtotal + shipping, ready, addItem, setQty, removeItem, clear };
  }, [items, ready, addItem, setQty, removeItem, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart debe usarse dentro de CartProvider");
  return ctx;
}
