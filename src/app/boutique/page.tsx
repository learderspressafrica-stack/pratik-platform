import { DEMO_CATEGORIES, DEMO_PRODUCTS } from '@/data/demoData';
import CatalogClient from '@/components/catalog/CatalogClient';

export default function BoutiquePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#0B2D6B]">Boutique directe PRATIK</h1>
        <p className="mt-2 text-sm text-slate-600">
          Commandez directement les produits commercialisés par PRATIK (données de démonstration).
        </p>
      </div>
      <CatalogClient products={DEMO_PRODUCTS} categories={DEMO_CATEGORIES} mode="boutique" />
    </div>
  );
}
