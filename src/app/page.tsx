import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Globe2,
  Layers,
  Package,
  SearchCheck,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { DEMO_CATEGORIES, DEMO_PARTNERS, DEMO_PRODUCTS } from '@/data/demoData';

function formatPrice(amount: number | null, currency: string, note?: string) {
  if (amount === null) return note || 'Sur devis';
  return amount.toLocaleString('fr-FR') + ' ' + currency;
}

export default function HomePage() {
  const popularProducts = DEMO_PRODUCTS.filter((p) => p.published);
  const partners = DEMO_PARTNERS.filter((p) => p.visible);

  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#061A3E] via-[#0B2D6B] to-[#123E8C] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-28">
          <div className="space-y-6 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F5B400]/40 bg-[#F5B400]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#F5B400]">
              Commerce B2B & Approvisionnement international
            </span>
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Découvrez un monde de possibilités commerciales avec PRATIK.
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Votre passerelle vers des produits de qualité, des fournisseurs internationaux et de nouvelles opportunités commerciales.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/catalogue"
                className="inline-flex items-center gap-2 rounded-full bg-[#F5B400] px-6 py-3.5 text-sm font-bold text-[#061A3E] transition hover:bg-[#E0A200]"
              >
                Explorer nos produits
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/partenaires"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                Trouver un fournisseur
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur">
              <div className="mb-4 flex items-center justify-between border-b border-white/15 pb-3">
                <span className="text-sm font-semibold text-[#F5B400]">Modèle double PRATIK</span>
                <Globe2 className="h-5 w-5 text-[#F5B400]" />
              </div>
              <div className="space-y-4 text-sm text-slate-100">
                <div className="rounded-xl bg-[#061A3E]/70 p-4">
                  <p className="font-semibold text-white">Boutique directe PRATIK</p>
                  <p className="mt-1 text-slate-300">
                    Produits sélectionnés, prix fixes, gestion de stock et panier d’achat.
                  </p>
                </div>
                <div className="rounded-xl bg-[#061A3E]/70 p-4">
                  <p className="font-semibold text-white">Marketplace & Devis partenaires</p>
                  <p className="mt-1 text-slate-300">
                    Mise en relation avec des entreprises partenaires (notamment en Chine) sur devis.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <h2 className="text-2xl font-bold text-[#0B2D6B] sm:text-3xl">Nos trois activités principales</h2>
          <p className="mt-2 text-sm text-slate-600">
            Une architecture conçue pour les particuliers, commerçants, distributeurs et entreprises.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-[#F4F6FA] p-6">
            <Package className="mb-4 h-8 w-8 text-[#0B2D6B]" />
            <h3 className="text-lg font-bold text-slate-900">1. Vente directe PRATIK</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Achat direct de produits commercialisés par PRATIK avec suivi de commande.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-[#F4F6FA] p-6">
            <Building2 className="mb-4 h-8 w-8 text-[#0B2D6B]" />
            <h3 className="text-lg font-bold text-slate-900">2. Distribution partenaires</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Présentation et représentation de catalogues issus d’entreprises partenaires vérifiées.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-[#F4F6FA] p-6">
            <SearchCheck className="mb-4 h-8 w-8 text-[#0B2D6B]" />
            <h3 className="text-lg font-bold text-slate-900">3. Approvisionnement sur demande</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Recherche ciblée de fournisseurs et de produits adaptés à votre cahier des charges.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F4F6FA] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-[#0B2D6B] sm:text-3xl">Catégories populaires</h2>
              <p className="mt-1 text-sm text-slate-600">
                Catégories configurables depuis le tableau de bord administrateur.
              </p>
            </div>
            <Link href="/catalogue" className="text-sm font-semibold text-[#0B2D6B] hover:underline">
              Tout voir
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DEMO_CATEGORIES.filter((c) => c.active).map((cat) => (
              <Link
                key={cat.id}
                href={'/catalogue?categorie=' + cat.slug}
                className="group rounded-xl border border-slate-200 bg-white p-5 transition hover:border-[#0B2D6B] hover:shadow-sm"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B2D6B]/10 text-[#0B2D6B]">
                  <Layers className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-slate-900 group-hover:text-[#0B2D6B]">{cat.name}</h3>
                <p className="mt-1 text-xs leading-5 text-slate-600">{cat.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#0B2D6B] sm:text-3xl">Produits populaires</h2>
            <p className="mt-1 text-xs font-medium text-amber-700">
              Données de démonstration — à remplacer par vos fiches officielles.
            </p>
          </div>
          <Link
            href="/catalogue"
            className="rounded-full border border-[#0B2D6B] px-4 py-2 text-sm font-semibold text-[#0B2D6B] hover:bg-[#0B2D6B] hover:text-white"
          >
            Accéder au catalogue
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {popularProducts.map((product) => {
            const isPartner = product.type === 'partner_supplier';
            return (
              <article
                key={product.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        isPartner
                          ? 'bg-[#F5B400]/20 text-[#061A3E]'
                          : 'bg-[#0B2D6B]/10 text-[#0B2D6B]'
                      }`}
                    >
                      {isPartner ? 'Produit partenaire' : 'Produit PRATIK'}
                    </span>
                    <span className="text-xs text-slate-500">Réf. {product.sku}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">{product.name}</h3>
                  <p className="mt-2 text-sm text-slate-600">{product.shortDescription}</p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <div>
                    <p className="text-base font-bold text-[#0B2D6B]">
                      {formatPrice(product.price, product.currency, product.priceNote)}
                    </p>
                    <p className="text-xs text-slate-500">
                      {isPartner
                        ? `MOQ : ${product.minOrderQty ?? 1} • Stock PRATIK non présumé`
                        : `Stock démo : ${product.stockQuantity ?? 0}`}
                    </p>
                  </div>
                  <Link
                    href={isPartner ? '/devis' : '/boutique'}
                    className="rounded-full bg-[#0B2D6B] px-4 py-2 text-sm font-semibold text-white hover:bg-[#061A3E]"
                  >
                    {isPartner ? 'Demander un devis' : 'Consulter'}
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-[#F4F6FA] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#0B2D6B] sm:text-3xl">Entreprises partenaires</h2>
            <p className="mt-1 text-sm text-slate-600">
              Fiches de démonstration — remplacez-les par vos partenaires vérifiés dans l’administration.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {partners.map((partner) => (
              <div key={partner.id} className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-900">{partner.name}</h3>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                    {partner.country}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-[#0B2D6B]">{partner.sector}</p>
                <p className="mt-3 text-sm text-slate-600">{partner.description}</p>
                <p className="mt-4 text-xs text-slate-500">{partner.verifiedDocsNote}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#0B2D6B] px-6 py-12 text-white sm:px-12">
          <div className="max-w-2xl space-y-4">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Vous recherchez un produit que vous ne trouvez pas sur notre catalogue ?
            </h2>
            <p className="text-sm leading-7 text-slate-200 sm:text-base">
              PRATIK vous accompagne dans la recherche de fournisseurs et de produits adaptés à vos besoins. Envoyez-nous votre demande et notre équipe étudiera les possibilités d’approvisionnement.
            </p>
            <Link
              href="/devis"
              className="inline-flex items-center gap-2 rounded-full bg-[#F5B400] px-6 py-3 text-sm font-bold text-[#061A3E] hover:bg-[#E0A200]"
            >
              Soumettre une demande
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-100 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center text-2xl font-bold text-[#0B2D6B]">Nos engagements PRATIK</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { label: 'Accompagnement commercial', icon: CheckCircle2 },
              { label: 'Mise en relation fournisseurs', icon: Globe2 },
              { label: 'Informations transparentes', icon: ShieldCheck },
              { label: 'Suivi des demandes', icon: Truck },
              { label: 'Assistance client', icon: CheckCircle2 },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="rounded-xl border border-slate-200 bg-[#F4F6FA] p-5 text-center">
                  <Icon className="mx-auto mb-3 h-6 w-6 text-[#0B2D6B]" />
                  <p className="text-sm font-semibold text-slate-800">{item.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
