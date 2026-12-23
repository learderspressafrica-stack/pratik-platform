'use client';

import { ProductItem } from '@/types/pratik';

export interface CartLine {
  product: ProductItem;
  quantity: number;
}

const CART_KEY = 'pratik_cart_v1';

export function readCart(): CartLine[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function writeCart(lines: CartLine[]) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(CART_KEY, JSON.stringify(lines));
  window.dispatchEvent(new Event('pratik-cart-updated'));
}

export function addDirectProductToCart(product: ProductItem, quantity = 1): { ok: boolean; message: string } {
  if (product.type !== 'pratik_direct' || product.price === null) {
    return { ok: false, message: 'Ce produit partenaire passe par une demande de devis.' };
  }
  const current = readCart();
  const idx = current.findIndex((l) => l.product.id === product.id);
  if (idx >= 0) {
    current[idx] = { ...current[idx], quantity: current[idx].quantity + quantity };
  } else {
    current.push({ product, quantity });
  }
  writeCart(current);
  return { ok: true, message: 'Ajouté au panier PRATIK.' };
}
