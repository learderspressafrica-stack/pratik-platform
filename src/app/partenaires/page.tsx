import Link from 'next/link';
import { DEMO_PARTNERS } from '@/data/demoData';

export default function PartenairesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#0B2D6B]">Entreprises partenaires</h1>
          <p className="mt-2 text-sm text-slate-600">
            Réseau international d’approvisionnement (données de démonstration — gestion centralisée dans l’espace admin).
          </p>
        </div>
        <Link
          href="/devis"
          className="rounded-full bg-[#F5B400] px-5 py-2.5 text-sm font-bold text-[#061A3E]"
        >
          Demander une mise en relation
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {DEMO_PARTNERS.filter((p) => p.visible).map((partner) => (
          <div key={partner.id} className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">{partner.name}</h2>
              <span className="rounded-full bg-[#0B2D6B]/10 px-3 py-1 text-xs font-semibold text-[#0B2D6B]">
                {partner.country}
              </span>
            </div>
            <p className="mt-2 text-sm font-medium text-slate-700">{partner.sector}</p>
            <p className="mt-3 text-sm text-slate-600">{partner.description}</p>
            <p className="mt-4 text-xs text-slate-500">{partner.verifiedDocsNote}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
