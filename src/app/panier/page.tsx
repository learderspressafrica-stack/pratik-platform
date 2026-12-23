'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Trash2, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { CartLine, readCart, writeCart } from '@/lib/cart';

export default function PanierPage() {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    setLines(readCart());
  }, []);

  const updateQty = (id: string, delta: number) => {
    const next = lines
      .map((l) => (l.product.id === id ? { ...l, quantity: Math.max(0, l.quantity + delta) } : l))
      .filter((l) => l.quantity > 0);
    setLines(next);
    writeCart(next);
  };

  const total = useMemo(
    () => lines.reduce((sum, l) => sum + (l.product.price ?? 0) * l.quantity, 0),
    [lines]
  );

  const currency = lines[0]?.product.currency ?? 'XOF';

  const handleCheckoutDemo = () => {
    setOrderPlaced(true);
    setLines([]);
    writeCart([]);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-3xl font-bold text-[#0B2D6B]">Panier PRATIK Direct</h1>

      {orderPlaced && (
        <div className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-950">
          <div className="flex items-center gap-2 font-bold">
            <CheckCircle2 className="h-5 w-5 text-emerald-700" />
            Commande enregistrée en mode démonstration
          </div>
          <p className="mt-1 text-sm">
            Aucun paiement réel n’a été débité. Connectez Supabase et vos prestataires (Mobile Money / carte) avant la mise en production.
          </p>
        </div>
      )}

      {lines.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center">
          <ShoppingBag className="mx-auto mb-3 h-10 w-10 text-slate-400" />
          <p className="text-sm text-slate-600">Votre panier est vide.</p>
          <Link
            href="/boutique"
            className="mt-4 inline-block rounded-full bg-[#0B2D6B] px-5 py-2.5 text-sm font-semibold text-white"
          >
            Découvrir la boutique PRATIK
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {lines.map((line) => (
              <div key={line.product.id} className="flex flex-wrap items-center justify-between gap-4 p-5">
                <div>
                  <h2 className="font-bold text-slate-900">{line.product.name}</h2>
                  <p className="text-xs text-slate-500">
                    {(line.product.price ?? 0).toLocaleString('fr-FR')} {line.product.currency} / unité
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => updateQty(line.product.id, -1)}
                    className="h-8 w-8 rounded-full border border-slate-300 font-bold"
                  >
                    -
                  </button>
                  <span className="w-6 text-center text-sm font-semibold">{line.quantity}</span>
                  <button
                    type="button"
                    onClick={() => updateQty(line.product.id, 1)}
                    className="h-8 w-8 rounded-full border border-slate-300 font-bold"
                  >
                    +
                  </button>
                  <button
                    type="button"
                    onClick={() => updateQty(line.product.id, -line.quantity)}
                    aria-label="Supprimer"
                    className="ml-2 text-rose-600 hover:text-rose-800"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#F4F6FA] p-6">
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-500">Total estimé</p>
              <p className="text-2xl font-bold text-[#0B2D6B]">
                {total.toLocaleString('fr-FR')} {currency}
              </p>
            </div>
            <button
              type="button"
              onClick={handleCheckoutDemo}
              className="rounded-full bg-[#F5B400] px-6 py-3 text-sm font-bold text-[#061A3E] hover:bg-[#E0A200]"
            >
              Confirmer la commande (Démo)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
