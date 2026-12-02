import { useSyncExternalStore } from "react";
import { byId, priceBreakdown, type Burger } from "./data";

/** A tiny cart kept in the browser, so it survives a reload. */

export type CartItem = {
  uid: string;
  name: string;
  burger: Burger;
  quantity: number;
};

const KEY = "piled-cart";
const MAX_QUANTITY = 20;
const empty: CartItem[] = [];
const listeners = new Set<() => void>();
let cache: CartItem[] | null = null;

/** Stored data may be stale or hand-edited, so keep only what still exists. */
function isValid(entry: CartItem) {
  return (
    typeof entry?.uid === "string" &&
    typeof entry.name === "string" &&
    Number.isInteger(entry.quantity) &&
    entry.quantity > 0 &&
    byId.get(entry.burger?.bun)?.category === "bun" &&
    Object.entries(entry.burger.portions ?? {}).every(([id, count]) => {
      const item = byId.get(id);
      return item && Number.isInteger(count) && count > 0 && count <= item.max;
    })
  );
}

function read(): CartItem[] {
  if (cache) return cache;
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    cache = Array.isArray(stored) ? stored.filter(isValid) : [];
  } catch {
    cache = [];
  }
  return cache;
}

function write(items: CartItem[]) {
  cache = items;
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    // Private browsing or full storage: the cart still works until reload.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Another tab changed the cart.
  const sync = (event: StorageEvent) => {
    if (event.key !== KEY) return;
    cache = null;
    listener();
  };
  window.addEventListener("storage", sync);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", sync);
  };
}

export function useCart() {
  return useSyncExternalStore(subscribe, read, () => empty);
}

export function addToCart(name: string, burger: Burger) {
  const uid = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  write([...read(), { uid, name, burger, quantity: 1 }]);
}

export function setQuantity(uid: string, quantity: number) {
  write(
    read().flatMap((entry) => {
      if (entry.uid !== uid) return [entry];
      if (quantity < 1) return [];
      return [{ ...entry, quantity: Math.min(quantity, MAX_QUANTITY) }];
    }),
  );
}

export function cartTotals(items: CartItem[]) {
  return items.reduce(
    (totals, entry) => ({
      count: totals.count + entry.quantity,
      price: totals.price + priceBreakdown(entry.burger).total * entry.quantity,
    }),
    { count: 0, price: 0 },
  );
}
