import { DEMO_CATEGORIES, DEMO_PARTNERS, DEMO_PRODUCTS } from '@/data/demoData';

export default function AdminPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#0B2D6B]">Tableau de bord Administrateur PRATIK</h1>
          <p className="mt-1 text-sm text-slate-600">
            Vue de pilotage initiale (à protéger par rôle <code className="rounded bg-slate-100 px-1.5 py-0.5">admin</code> via Supabase RLS).
          </p>
        </div>
        <span className="rounded-full bg-[#F5B400]/20 px-4 py-1.5 text-xs font-bold text-[#061A3E]">
          Mode démonstration
        </span>
      </div>

      <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs text-slate-500">Produits (démo)</p>
          <p className="mt-1 text-3xl font-bold text-[#0B2D6B]">{DEMO_PRODUCTS.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs text-slate-500">Catégories actives</p>
          <p className="mt-1 text-3xl font-bold text-[#0B2D6B]">{DEMO_CATEGORIES.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs text-slate-500">Partenaires (démo)</p>
          <p className="mt-1 text-3xl font-bold text-[#0B2D6B]">{DEMO_PARTNERS.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs text-slate-500">Devis en attente</p>
          <p className="mt-1 text-3xl font-bold text-[#0B2D6B]">0</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {[
          { title: 'Produits & Stocks', desc: 'Ajouter, modifier, publier/dépublier, prix fixes et MOQ partenaires.' },
          { title: 'Commandes & Suivi', desc: 'Consulter les commandes PRATIK Direct, statuts et codes de suivi.' },
          { title: 'Devis & Fournisseurs', desc: 'Assigner les demandes, enregistrer propositions et réponses clients.' },
        ].map((box) => (
          <div key={box.title} className="rounded-2xl border border-slate-200 bg-[#F4F6FA] p-6">
            <h2 className="text-lg font-bold text-slate-900">{box.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{box.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
