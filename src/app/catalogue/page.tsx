import { Suspense } from 'react';
import { DEMO_CATEGORIES, DEMO_PRODUCTS } from '@/data/demoData';
import CatalogClient from '@/components/catalog/CatalogClient';

interface PageProps {
  searchParams: Promise<{ categorie?: string; q?: string }>;
}

async function CatalogueContent({ searchParams }: PageProps) {
  const params = await searchParams;
  return (
    <CatalogClient
      products={DEMO_PRODUCTS}
      categories={DEMO_CATEGORIES}
      initialCategory={params.categorie || 'all'}
      initialQuery={params.q || ''}
      mode="catalog"
    />
  );
}

export default function CataloguePage({ searchParams }: PageProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#0B2D6B]">Catalogue PRATIK</h1>
        <p className="mt-2 text-sm text-slate-600">
          Produits directs PRATIK et offres de nos entreprises partenaires (données de démonstration).
        </p>
      </div>
      <Suspense fallback={<div className="rounded-2xl border border-slate-200 p-8 text-sm text-slate-500">Chargement du catalogue...</div>}>
        <CatalogueContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
