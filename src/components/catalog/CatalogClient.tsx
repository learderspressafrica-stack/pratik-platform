'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, ShoppingCart, FileText } from 'lucide-react';
import { CategoryItem, ProductItem } from '@/types/pratik';
import { addDirectProductToCart } from '@/lib/cart';

interface Props {
  products: ProductItem[];
  categories: CategoryItem[];
  initialCategory?: string;
  initialQuery?: string;
  mode?: 'catalog' | 'boutique';
}

export default function CatalogClient({
  products,
  categories,
  initialCategory = 'all',
  initialQuery = '',
  mode = 'catalog',
}: Props) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory || 'all');
  const [typeFilter, setTypeFilter] = useState<'all' | 'pratik_direct' | 'partner_supplier'>(
    mode === 'boutique' ? 'pratik_direct' : 'all'
  );
  const [feedback, setFeedback] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (!p.published) return false;
      if (typeFilter !== 'all' && p.type !== typeFilter) return false;
      if (category !== 'all' && p.categorySlug !== category) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        const hay = `${p.name} ${p.sku} ${p.shortDescription} ${p.supplierName} ${p.origin}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [products, typeFilter, category, query]);

  const handleAdd = (product: ProductItem) => {
    const res = addDirectProductToCart(product, 1);
    setFeedback(res.message);
  };

  return (
    <div className="space-y-8">
      <div className="grid gap-4 rounded-2xl border border-slate-200 bg-[#F4F6FA] p-4 md:grid-cols-4">
        <div className="relative md:col-span-2">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Nom, référence, origine, fournisseur..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none focus:border-[#0B2D6B]"
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0B2D6B]"
        >
          <option value="all">Toutes les catégories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.slug}>{c.name}</option>
          ))}
        </select>

        {mode === 'catalog' ? (
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as 'all' | 'pratik_direct' | 'partner_supplier')}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0B2D6B]"
          >
            <option value="all">Tous les vendeurs</option>
            <option value="pratik_direct">Produits PRATIK</option>
            <option value="partner_supplier">Produits partenaires</option>
          </select>
        ) : (
          <div className="flex items-center rounded-xl bg-[#0B2D6B]/10 px-3 py-2.5 text-xs font-semibold text-[#0B2D6B]">
            Boutique directe PRATIK
          </div>
        )}
      </div>

      {feedback && (
        <div className="flex items-center justify-between rounded-xl border border-[#0B2D6B]/20 bg-[#0B2D6B]/5 px-4 py-3 text-sm text-[#0B2D6B]">
          <span>{feedback}</span>
          <Link href="/panier" className="font-bold underline">Voir le panier</Link>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((product) => {
          const isPartner = product.type === 'partner_supplier';
          return (
            <article key={product.id} className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      isPartner ? 'bg-[#F5B400]/20 text-[#061A3E]' : 'bg-[#0B2D6B]/10 text-[#0B2D6B]'
                    }`}
                  >
                    {isPartner ? 'Produit partenaire' : 'Produit PRATIK'}
                  </span>
                  <span className="text-xs text-slate-500">Réf. {product.sku} • {product.origin}</span>
                </div>

                <h2 className="text-xl font-bold text-slate-900">{product.name}</h2>
                <p className="text-sm text-slate-600">{product.description}</p>

                <dl className="grid grid-cols-2 gap-2 rounded-xl bg-[#F4F6FA] p-3 text-xs">
                  <div>
                    <dt className="text-slate-500">Fournisseur</dt>
                    <dd className="font-semibold text-slate-900">{product.supplierName}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Disponibilité</dt>
                    <dd className="font-semibold text-slate-900">
                      {isPartner
                        ? `MOQ ${product.minOrderQty ?? 1} (pas de stock PRATIK)`
                        : `${product.stockQuantity ?? 0} en stock (démo)`}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <div className="text-lg font-bold text-[#0B2D6B]">
                  {product.price !== null
                    ? `${product.price.toLocaleString('fr-FR')} ${product.currency}`
                    : product.priceNote || 'Sur devis'}
                </div>

                <div className="flex gap-2">
                  {isPartner ? (
                    <Link
                      href={`/devis?produit=${encodeURIComponent(product.name)}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#F5B400] px-4 py-2 text-sm font-bold text-[#061A3E] hover:bg-[#E0A200]"
                    >
                      <FileText className="h-4 w-4" />
                      Demander un devis
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleAdd(product)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#0B2D6B] px-4 py-2 text-sm font-semibold text-white hover:bg-[#061A3E]"
                    >
                      <ShoppingCart className="h-4 w-4" />
                      Ajouter au panier
                    </button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-600">
          Aucun produit ne correspond à vos filtres. Vous pouvez{' '}
          <Link href="/devis" className="font-semibold text-[#0B2D6B] underline">
            soumettre une demande d&apos;approvisionnement sur demande
          </Link>
          .
        </div>
      )}
    </div>
  );
}
