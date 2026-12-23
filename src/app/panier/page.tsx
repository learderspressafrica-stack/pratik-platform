'use client';

import { useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { Trash2, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { CartLine, readCart, writeCart } from '@/lib/cart';

const EMPTY_LINES: CartLine[] = [];
let cachedKey = '';
let cachedLines: CartLine[] = EMPTY_LINES;

function subscribeCart(onStoreChange: () => void) {
  if (typeof window === 'undefined') return () => {};
  const handler = () => onStoreChange();
  window.addEventListener('storage', handler);
  window.addEventListener('pratik:cart-updated', handler);
  return () => {
    window.removeEventListener('storage', handler);
    window.removeEventListener('pratik:cart-updated', handler);
  };
}

function getCartSnapshot(): CartLine[] {
  if (typeof window === 'undefined') return EMPTY_LINES;
  const lines = readCart();
  const key = JSON.stringify(lines);
  if (key === cachedKey) return cachedLines;
  cachedKey = key;
  cachedLines = lines;
  return cachedLines;
}

function notifyCartUpdated() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('pratik:cart-updated'));
  }
}

export default function PanierPage() {
  const lines = useSyncExternalStore(subscribeCart, getCartSnapshot, () => EMPTY_LINES);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const updateQty = (id: string, delta: number) => {
    const next = lines
      .map((l) => (l.product.id === id ? { ...l, quantity: Math.max(0, l.quantity + delta) } : l))
      .filter((l) => l.quantity > 0);
    writeCart(next);
    notifyCartUpdated();
  };

  const removeLine = (id: string) => {
    const next = lines.filter((l) => l.product.id !== id);
    writeCart(next);
    notifyCartUpdated();
  };

  const total = useMemo(
    () => lines.reduce((sum, l) => sum + (l.product.price ?? 0) * l.quantity, 0),
    [lines]
  );

  const currency = lines[0]?.product.currency ?? 'XOF';

  const handleCheckoutDemo = () => {
    setOrderPlaced(true);
    writeCart([]);
    notifyCartUpdated();
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-3xl font-bold text-[#0B2D6B]">Panier PRATIK Direct</h1>

      {orderPlaced && (
        <div className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-950">
          <div className="flex items-center gap-2 font-bold">
            <CheckCircle2 className="h-5 w-5 text-emerald-700" />
            Commande enregistr?e en mode d?monstration
          </div>
          <p className="mt-1 text-sm text-emerald-900">
            Votre panier a ?t? vid?. Pour un chiffrage officiel, passez par la page devis.
          </p>
        </div>
      )}

      {lines.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <ShoppingBag className="mx-auto h-10 w-10 text-slate-400" />
          <p className="mt-3 text-slate-600">Votre panier est vide.</p>
          <div className="mt-5 flex justify-center gap-3">
            <Link
              href="/catalogue"
              className="rounded-xl bg-[#0B2D6B] px-5 py-2.5 text-sm font-semibold text-white"
            >
              Voir le catalogue
            </Link>
            <Link
              href="/devis"
              className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800"
            >
              Demander un devis
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {lines.map((line) => (
            <div
              key={line.product.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4"
            >
              <div>
                <p className="font-semibold text-slate-900">{line.product.name}</p>
                <p className="text-sm text-slate-500">
                  {(line.product.price ?? 0).toLocaleString('fr-FR')} {line.product.currency ?? 'XOF'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => updateQty(line.product.id, -1)}
                  className="h-8 w-8 rounded-lg border border-slate-300 font-bold"
                >
                  -
                </button>
                <span className="w-8 text-center text-sm font-semibold">{line.quantity}</span>
                <button
                  type="button"
                  onClick={() => updateQty(line.product.id, 1)}
                  className="h-8 w-8 rounded-lg border border-slate-300 font-bold"
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={() => removeLine(line.product.id)}
                  aria-label="Supprimer"
                  className="ml-2 rounded-lg p-2 text-rose-600 hover:bg-rose-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <div className="text-lg font-bold text-slate-900">
              Total : {total.toLocaleString('fr-FR')} {currency}
            </div>
            <button
              type="button"
              onClick={handleCheckoutDemo}
              className="rounded-xl bg-[#0B2D6B] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95"
            >
              Confirmer la commande (D?mo)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
